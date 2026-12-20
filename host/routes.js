import { promises as fs } from 'node:fs'
import path from 'node:path'
import { PLUGIN_DIR, ROUTE, DEFAULT_TIMEOUT_SECONDS } from './config.js'
import { resolveRscript } from './r-runtime.js'
import { safeSegment } from './data.js'
import { pickModel } from './model.js'
import { systemLanguage } from './i18n.js'
import { readJson, sendJson } from './http.js'
import { handleChat } from './chat.js'

const REQUEST_REJECTIONS = {
  401: { code: 'UNAUTHORIZED', message: 'DSH 会话未通过验证，请重新连接后重试。' },
  403: { code: 'FORBIDDEN', message: 'DSH 拒绝了该请求。' },
  503: { code: 'AUTH_UNAVAILABLE', message: 'DSH 请求验证暂不可用。' },
}

function requestRejection(ctx, req, peer) {
  // The modern webserver supplies a verified peer to authenticated routes.
  if (peer) {
    if (peer.signal?.aborted) return 401
    return peer.principal?.kind === 'owner' ? undefined : 403
  }

  // Older carriers dispatch the route directly, so share DSH's browser gate.
  try {
    const connection = ctx.connection
    if (typeof connection?.requestRejection === 'function') {
      const rejection = connection.requestRejection(req)
      if (rejection === undefined || rejection === 401 || rejection === 403) return rejection
    }
  } catch {
    // Treat a failed check as unavailable before processing any request.
  }
  return 503
}

export function createHandler(ctx, services) {
  const { settingsStore, detector, installer, runner, conversations, activeChats } = services
  return async function handle(req, res, peer) {
    res.rcoderLanguage = systemLanguage(req)
    const rejection = requestRejection(ctx, req, peer)
    if (rejection !== undefined) {
      sendJson(res, rejection, { error: REQUEST_REJECTIONS[rejection] })
      return
    }
    const url = new URL(req.url ?? '/', 'http://rcoder.local')
    const sub = url.pathname.slice(ROUTE.length) || '/'

    try {
      if (req.method === 'GET' && sub === '/state') {
        const settings = await settingsStore.load()
        const status = await detector.status(settings)
        const model = await pickModel(ctx)
        sendJson(res, 200, {
          settings: {
            rPath: settings.rPath,
            autoRun: settings.autoRun,
            visualRefinement: settings.visualRefinement !== false,
            timeoutSeconds: settings.timeoutSeconds,
            autoInstall: settings.autoInstall !== false,
            cranMirror: settings.cranMirror,
          },
          settingsFile: settingsStore.location(),
          r: status,
          model: { provider: model.provider, model: model.model, vision: model.vision, fallbackFrom: model.fallbackFrom },
        })
        return
      }

      if (req.method === 'GET' && sub === '/conversations') {
        sendJson(res, 200, { conversations: conversations.list() })
        return
      }

      if (req.method === 'GET' && sub === '/conversation') {
        const id = url.searchParams.get('id') || ''
        const conversation = id ? conversations.get(id) : undefined
        sendJson(res, 200, conversation ?? { id, messages: [] })
        return
      }

      if (req.method === 'POST' && sub === '/conversation/forget') {
        const body = await readJson(req, 64 * 1024)
        if (body.id) conversations.reset(String(body.id))
        sendJson(res, 200, { ok: true })
        return
      }

      if (req.method === 'POST' && sub === '/conversation/reset') {
        const body = await readJson(req, 64 * 1024)
        if (body.id) {
          conversations.reset(String(body.id))
          await fs
            .rm(path.join(PLUGIN_DIR, '.rcoder', 'data', safeSegment(String(body.id))), { recursive: true, force: true })
            .catch(() => {})
        }
        sendJson(res, 200, { ok: true })
        return
      }

      if (req.method === 'GET' && sub === '/packages') {
        const settings = await settingsStore.load()
        const data = await installer.listPackages(url.searchParams.get('refresh') === '1')
        sendJson(res, 200, { ...data, autoInstall: settings.autoInstall !== false, cranMirror: settings.cranMirror })
        return
      }

      if (req.method === 'POST' && sub === '/packages/install') {
        const body = await readJson(req, 128 * 1024)
        const settings = await settingsStore.load()
        const names = Array.isArray(body.packages) ? body.packages : [body.package]
        const install = await installer.install(names, settings)
        sendJson(res, 200, install)
        return
      }

      if (req.method === 'POST' && sub === '/settings') {
        const body = await readJson(req, 64 * 1024)
        const patch = {}
        if (typeof body.rPath === 'string') patch.rPath = body.rPath.trim()
        if (typeof body.autoRun === 'boolean') patch.autoRun = body.autoRun
        if (typeof body.visualRefinement === 'boolean') patch.visualRefinement = body.visualRefinement
        if (typeof body.autoInstall === 'boolean') patch.autoInstall = body.autoInstall
        if (typeof body.cranMirror === 'string') {
          patch.cranMirror = /^https?:\/\//i.test(body.cranMirror.trim())
            ? body.cranMirror.trim()
            : 'https://cloud.r-project.org'
        }
        if (body.timeoutSeconds !== undefined) {
          const seconds = Number(body.timeoutSeconds)
          patch.timeoutSeconds = Number.isFinite(seconds) ? Math.min(300, Math.max(10, Math.round(seconds))) : DEFAULT_TIMEOUT_SECONDS
        }
        const settings = await settingsStore.save(patch)
        const status = await detector.status(settings)
        sendJson(res, 200, {
          settings: {
            rPath: settings.rPath,
            autoRun: settings.autoRun,
            visualRefinement: settings.visualRefinement !== false,
            timeoutSeconds: settings.timeoutSeconds,
            autoInstall: settings.autoInstall !== false,
            cranMirror: settings.cranMirror,
          },
          r: status,
        })
        return
      }

      if (req.method === 'GET' && sub === '/models') {
        const selection = ctx.agentDefaultModel.currentSelection()
        const providers = []
        for (const provider of ctx.llm.listProviders()) {
          let models = []
          try {
            models = await ctx.llm.listModels(provider.id)
            models = await Promise.all(models.map(async (model) => {
              try {
                const info = await ctx.llm.resolveModelInfo(provider.id, model.id)
                return { ...model, inputModalities: info.inputModalities, reasoning: info.reasoning }
              } catch (error) {
                return { ...model, error: String(error?.message ?? error) }
              }
            }))
          } catch (error) {
            models = [{ error: String(error?.message ?? error) }]
          }
          providers.push({ id: provider.id, name: provider.name, models })
        }
        let info
        try {
          info = await ctx.llm.resolveModelInfo(selection.provider, selection.model)
        } catch (error) {
          info = { error: String(error?.message ?? error) }
        }
        sendJson(res, 200, { selection, info, providers })
        return
      }

      if (req.method === 'POST' && sub === '/detect') {
        const items = await detector.detect(true)
        sendJson(res, 200, { candidates: items })
        return
      }

      if (req.method === 'GET' && sub === '/community-qr') {
        try {
          const bytes = await fs.readFile(path.join(PLUGIN_DIR, 'image', 'wechat-group.png'))
          res.writeHead(200, { 'Content-Type': 'image/png', 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' })
          res.end(bytes)
        } catch {
          sendJson(res, 404, { error: { code: 'NO_COMMUNITY_QR', message: 'Community QR image is unavailable.' } })
        }
        return
      }

      if (req.method === 'GET' && sub === '/sample') {
        try {
          const bytes = await fs.readFile(path.join(PLUGIN_DIR, 'samples', 'reference-bar.png'))
          sendJson(res, 200, {
            name: 'reference-bar.png',
            dataUrl: `data:image/png;base64,${bytes.toString('base64')}`,
          })
        } catch {
          sendJson(res, 404, { error: { code: 'NO_SAMPLE', message: '示例图不存在。' } })
        }
        return
      }

      if (req.method === 'POST' && sub === '/test') {
        const body = await readJson(req, 64 * 1024)
        const script = await resolveRscript(String(body.rPath ?? ''))
        if (!script) {
          sendJson(res, 200, { ok: false, error: '这个路径下没有找到 Rscript。' })
          return
        }
        const version = await detector.versionOf(script, true)
        sendJson(res, 200, { ok: Boolean(version), script, version, error: version ? undefined : 'Rscript 无法运行。' })
        return
      }

      if (req.method === 'POST' && sub === '/run') {
        const body = await readJson(req, 8 * 1024 * 1024)
        const code = typeof body.code === 'string' ? body.code : ''
        if (!code.trim()) {
          sendJson(res, 400, { error: { code: 'EMPTY_CODE', message: '没有可运行的 R 代码。' } })
          return
        }
        const run = await runner.run(code, { timeoutSeconds: body.timeoutSeconds, canvas: body.canvas })
        sendJson(res, 200, { run })
        return
      }

      if (req.method === 'POST' && sub === '/chat/cancel') {
        const body = await readJson(req, 64 * 1024)
        const id = typeof body.conversationId === 'string' ? body.conversationId : ''
        const controller = id ? activeChats.get(id) : undefined
        controller?.abort()
        sendJson(res, 200, { ok: true, cancelled: Boolean(controller) })
        return
      }

      if (req.method === 'POST' && sub === '/chat') {
        await handleChat(req, res, services)
        return
      }

      sendJson(res, 404, { error: { code: 'NOT_FOUND', message: '未知的 Rcoder 接口。' } })
    } catch (error) {
      const status = Number(error?.statusCode) || 500
      if (!res.headersSent) {
        sendJson(res, status, { error: { code: error?.code ?? 'INTERNAL', message: String(error?.message ?? error) } })
      } else {
        try {
          res.end()
        } catch {}
      }
    }
  }
}
