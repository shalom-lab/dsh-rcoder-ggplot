import { spawn } from 'node:child_process'
import { promises as fs } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { MAX_OUTPUT_CHARS, DEFAULT_TIMEOUT_SECONDS, truncate } from './config.js'
import { selectRenderablePlots, normalizeCanvas } from './plots.js'

const R_WRAPPER = String.raw`
args <- commandArgs(trailingOnly = TRUE)
outdir <- args[[1]]
codefile <- args[[2]]
dir.create(outdir, showWarnings = FALSE, recursive = TRUE)
options(warn = 1)
ok <- TRUE
tryCatch({
  grDevices::png(
    filename = file.path(outdir, "plot-%03d.png"),
    width = as.integer(args[[3]]), height = as.integer(args[[4]]), res = 150, bg = "white"
  )
  source(
    codefile,
    encoding = "UTF-8",
    echo = FALSE,
    print.eval = TRUE,
    local = new.env(parent = globalenv())
  )
}, error = function(e) {
  ok <<- FALSE
  cat("Error: ", conditionMessage(e), "\n", sep = "", file = stderr())
}, finally = {
  while (grDevices::dev.cur() > 1) {
    try(grDevices::dev.off(), silent = TRUE)
  }
})
if (!ok) quit(save = "no", status = 1)
`

function expandHome(value) {
  if (!value) return value
  if (value === '~') return os.homedir()
  if (value.startsWith('~/') || value.startsWith('~\\')) return path.join(os.homedir(), value.slice(2))
  return value
}

async function isDirectory(p) {
  try {
    return (await fs.stat(p)).isDirectory()
  } catch {
    return false
  }
}

async function isFile(p) {
  try {
    return (await fs.stat(p)).isFile()
  } catch {
    return false
  }
}

/** Turn a user choice (install root, bin dir, or executable) into an Rscript path. */
export async function resolveRscript(input) {
  if (!input || typeof input !== 'string') return undefined
  const target = path.resolve(expandHome(input.trim().replace(/^"|"$/g, '')))
  if (!(await isFile(target)) && !(await isDirectory(target))) return undefined
  if (await isDirectory(target)) {
    const candidates = [
      path.join(target, 'bin', 'Rscript.exe'),
      path.join(target, 'bin', 'x64', 'Rscript.exe'),
      path.join(target, 'bin', 'Rscript'),
      path.join(target, 'Rscript.exe'),
      path.join(target, 'Rscript'),
    ]
    for (const candidate of candidates) if (await isFile(candidate)) return candidate
    return undefined
  }
  const base = path.basename(target).toLowerCase()
  if (base === 'rscript.exe' || base === 'rscript') return target
  if (base === 'r.exe' || base === 'r') {
    const sibling = path.join(path.dirname(target), process.platform === 'win32' ? 'Rscript.exe' : 'Rscript')
    if (await isFile(sibling)) return sibling
  }
  return undefined
}

export function runProcess(command, args, options = {}) {
  const timeout = options.timeout ?? 120000
  const cwd = options.cwd
  const env = options.env ?? process.env
  return new Promise((resolve) => {
    if (options.signal?.aborted) {
      resolve({ code: -1, stdout: '', stderr: '执行已取消。', timedOut: false, cancelled: true })
      return
    }
    let child
    try {
      child = spawn(command, args, { cwd, env, windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] })
    } catch (error) {
      resolve({ code: -1, stdout: '', stderr: String(error?.message ?? error), timedOut: false })
      return
    }
    const stdout = []
    const stderr = []
    let outBytes = 0
    let errBytes = 0
    let finished = false
    let timedOut = false
    const cap = 2 * 1024 * 1024
    child.stdout?.on('data', (chunk) => {
      if (outBytes < cap) {
        stdout.push(chunk)
        outBytes += chunk.length
      }
    })
    child.stderr?.on('data', (chunk) => {
      if (errBytes < cap) {
        stderr.push(chunk)
        errBytes += chunk.length
      }
    })
    const timer = setTimeout(() => {
      timedOut = true
      void killTree(child.pid)
    }, timeout)
    const abort = () => { void killTree(child.pid) }
    options.signal?.addEventListener('abort', abort, { once: true })
    if (options.signal?.aborted) abort()
    const finish = (code) => {
      if (finished) return
      finished = true
      clearTimeout(timer)
      options.signal?.removeEventListener('abort', abort)
      resolve({
        code,
        stdout: Buffer.concat(stdout).toString('utf8'),
        stderr: Buffer.concat(stderr).toString('utf8'),
        timedOut,
        cancelled: Boolean(options.signal?.aborted),
      })
    }
    child.on('error', (error) => {
      stderr.push(Buffer.from(String(error?.message ?? error)))
      finish(-1)
    })
    child.on('close', (code) => finish(code ?? -1))
  })
}

async function killTree(pid) {
  if (!pid) return
  if (process.platform === 'win32') {
    const killed = await new Promise((resolve) => {
      const task = spawn('taskkill', ['/pid', String(pid), '/T', '/F'], { windowsHide: true, stdio: 'ignore' })
      const timer = setTimeout(() => { task.kill(); resolve(false) }, 2000)
      task.on('error', () => { clearTimeout(timer); resolve(false) })
      task.on('close', (code) => { clearTimeout(timer); resolve(code === 0) })
    })
    if (killed) return
  }
  try { process.kill(pid, 'SIGKILL') } catch {}
}

export function createDetector() {
  let detectCache
  const versionCache = new Map()
  const knownRoots = () => {
    const roots = new Set()
    for (const key of ['ProgramFiles', 'ProgramFiles(x86)']) {
      if (process.env[key]) roots.add(process.env[key])
    }
    roots.add('C:\\Program Files')
    roots.add('D:\\Program Files')
    roots.add('C:\\R')
    roots.add('/usr/local/lib/R')
    roots.add('/usr/lib/R')
    if (process.env.LOCALAPPDATA) {
      roots.add(path.join(process.env.LOCALAPPDATA, 'Programs'))
      roots.add(path.join(process.env.LOCALAPPDATA, 'R'))
    }
    if (process.env.USERPROFILE) {
      roots.add(path.join(process.env.USERPROFILE, 'AppData', 'Local', 'Programs'))
      roots.add(path.join(process.env.USERPROFILE, 'AppData', 'Local', 'R'))
    }
    return [...roots]
  }

  const registryPaths = async () => {
    if (process.platform !== 'win32') return []
    const keys = [
      ['HKLM\\SOFTWARE\\R-core\\R', '/reg:64'],
      ['HKLM\\SOFTWARE\\WOW6432Node\\R-core\\R', '/reg:32'],
      ['HKCU\\SOFTWARE\\R-core\\R', '/reg:64'],
    ]
    const found = []
    for (const [key, view] of keys) {
      const result = await runProcess('reg', ['query', key, '/v', 'InstallPath', ...(view ? [view] : [])], {
        timeout: 8000,
      })
      const text = `${result.stdout}\n${result.stderr}`
      const match = text.match(/InstallPath\s+REG_(?:EXPAND_)?SZ\s+(.+)/i)
      if (match) found.push(match[1].trim())
    }
    return found
  }

  const pathLookups = async () => {
    const command = process.platform === 'win32' ? 'where.exe' : 'which'
    const result = await runProcess(command, ['Rscript'], { timeout: 6000 })
    return `${result.stdout}\n${result.stderr}`
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => /Rscript(\.exe)?$/i.test(line))
  }

  const scanRoots = async () => {
    const found = []
    for (const root of knownRoots()) {
      if (!(await isDirectory(root))) continue
      const direct = path.join(root, process.platform === 'win32' ? 'Rscript.exe' : 'Rscript')
      if (await isFile(direct)) found.push(direct)
      let entries = []
      try {
        entries = await fs.readdir(root, { withFileTypes: true })
      } catch {
        continue
      }
      const versions = entries
        .filter((entry) => entry.isDirectory() && /^R-\d/i.test(entry.name))
        .map((entry) => entry.name)
        .sort((a, b) => b.localeCompare(a, undefined, { numeric: true }))
      for (const name of versions) {
        const candidate = path.join(root, name, 'bin', process.platform === 'win32' ? 'Rscript.exe' : 'Rscript')
        if (await isFile(candidate)) found.push(candidate)
      }
      if (path.basename(root).toLowerCase() === 'r' && (await isFile(path.join(root, 'bin', 'Rscript.exe')))) {
        found.push(path.join(root, 'bin', 'Rscript.exe'))
      }
    }
    return found
  }

  const versionOf = async (script, force = false) => {
    const cached = versionCache.get(script)
    if (!force && cached && Date.now() - cached.at < 60000) return cached.version
    const result = await runProcess(
      script,
      ['-e', 'cat(paste0(R.version$major, ".", R.version$minor))'],
      { timeout: 15000 },
    )
    const version = result.code === 0 ? result.stdout.trim() : ''
    versionCache.set(script, { at: Date.now(), version })
    return version
  }

  return {
    async detect(force = false) {
      if (!force && detectCache && Date.now() - detectCache.at < 30000) return detectCache.items
      const raw = [
        process.env.RSCRIPT,
        process.env.R_HOME && path.join(process.env.R_HOME, 'bin', process.platform === 'win32' ? 'Rscript.exe' : 'Rscript'),
        ...(await pathLookups()),
        ...(await registryPaths()),
        ...(await scanRoots()),
      ].filter(Boolean)
      const seen = new Set()
      const items = []
      for (const value of raw) {
        const script = await resolveRscript(value)
        if (!script) continue
        const key = script.toLowerCase()
        if (seen.has(key)) continue
        seen.add(key)
        const version = await versionOf(script)
        items.push({ script, version, source: version ? 'detected' : 'unverified' })
        if (items.length >= 8) break
      }
      detectCache = { at: Date.now(), items }
      return items
    },
    async status(settings) {
      let script
      let source = 'auto'
      let error
      if (settings.rPath) {
        script = await resolveRscript(settings.rPath)
        source = 'settings'
        if (!script) error = `路径无效：${settings.rPath}`
      }
      if (!script) {
        const items = await this.detect()
        const first = items.find((item) => item.version) ?? items[0]
        if (first) {
          script = first.script
          source = source === 'settings' ? 'settings-fallback' : 'auto'
        }
      }
      if (!script) {
        return { found: false, source, error: error ?? '未找到 Rscript，请在设置中选择 R 安装目录。' }
      }
      const version = await versionOf(script)
      return {
        found: Boolean(version),
        script,
        version,
        source,
        error: version ? undefined : error ?? '找到了 Rscript，但执行版本检查失败。',
      }
    },
    versionOf,
  }
}

export function createInstaller(detector, settingsStore) {
  let cache = { at: 0, value: undefined }
  const packageName = /^[A-Za-z][A-Za-z0-9.]*$/

  const normalise = (names) => {
    const list = Array.isArray(names) ? names : [names]
    return [...new Set(list.map((name) => String(name ?? '').trim()).filter((name) => packageName.test(name)))].slice(0, 10)
  }

  const missingPackages = (text) => {
    const found = new Set()
    const source = String(text ?? '')
    const patterns = [
      /there is no package called [‘'"]([^’'"]+)[’'"]/gi,
      /package [‘'"]([^’'"]+)[’'"] (?:is not available|could not be loaded)/gi,
      /there is no package called ([A-Za-z][A-Za-z0-9.]*)/gi,
    ]
    for (const pattern of patterns) {
      let match
      while ((match = pattern.exec(source)) !== null) {
        if (packageName.test(match[1])) found.add(match[1])
      }
    }
    return [...found]
  }

  return {
    missingPackages,
    async listPackages(force = false) {
      if (!force && cache.value && Date.now() - cache.at < 60000) return cache.value
      const settings = await settingsStore.load()
      const status = await detector.status(settings)
      if (!status.found) return { ok: false, count: 0, packages: [], error: status.error ?? '未找到 R。' }
      const code = 'ip <- installed.packages(); cat(nrow(ip), "\\n"); if (nrow(ip)) cat(paste(ip[, "Package"], ip[, "Version"], sep = "=", collapse = "\\n"))'
      const result = await runProcess(status.script, ['-e', code], { timeout: 60000 })
      if (result.code !== 0) {
        return { ok: false, count: 0, packages: [], error: truncate(result.stderr || result.stdout, 4000) }
      }
      const lines = result.stdout.split(/\r?\n/).filter(Boolean)
      const count = Number(lines.shift()) || 0
      const packages = lines
        .map((line) => {
          const index = line.indexOf('=')
          if (index < 0) return undefined
          return { name: line.slice(0, index), version: line.slice(index + 1) }
        })
        .filter(Boolean)
        .sort((a, b) => a.name.localeCompare(b.name))
      const value = { ok: true, count: count || packages.length, packages, rVersion: status.version }
      cache = { at: Date.now(), value }
      return value
    },
    async install(names, settings, signal) {
      const packages = normalise(names)
      if (!packages.length) return { ok: false, error: '没有有效的 R 包名。', packages: [] }
      const status = await detector.status(settings)
      if (!status.found) return { ok: false, error: status.error ?? '未找到 R。', packages }
      const mirror =
        typeof settings.cranMirror === 'string' && /^https?:\/\//i.test(settings.cranMirror)
          ? settings.cranMirror
          : 'https://cloud.r-project.org'
      const literals = packages.map((name) => JSON.stringify(name)).join(', ')
      const code = `install.packages(c(${literals}), repos = ${JSON.stringify(mirror)}, quiet = TRUE)`
      const started = Date.now()
      const result = await runProcess(status.script, ['-e', code], { timeout: 10 * 60 * 1000, signal })
      signal?.throwIfAborted()
      const check = await runProcess(
        status.script,
        ['-e', `cat(all(vapply(c(${literals}), function(p) p %in% rownames(installed.packages()), logical(1))))`],
        { timeout: 60000, signal },
      )
      const verified = check.code === 0 && check.stdout.trim().toUpperCase() === 'TRUE'
      cache = { at: 0, value: undefined }
      return {
        ok: result.code === 0 && !result.timedOut && verified,
        verified,
        packages,
        mirror,
        exitCode: result.code,
        durationMs: Date.now() - started,
        stdout: truncate(result.stdout, MAX_OUTPUT_CHARS),
        stderr: truncate(result.stderr, MAX_OUTPUT_CHARS),
        error: result.timedOut
          ? 'R 包安装超时（10 分钟）。'
          : result.code === 0 && verified
            ? undefined
            : result.code === 0
              ? '安装命令结束，但包没有出现在已安装列表中（可能不适用于当前 R 版本）。'
              : 'R 包安装失败。',
      }
    },
  }
}

export function createRunner(detector, settingsStore, installer) {
  async function execute(code, settings, options = {}) {
    const status = await detector.status(settings)
    if (!status.found) {
      return {
        ok: false,
        code: 'R_NOT_FOUND',
        error: status.error ?? '未找到本地 R。',
        stdout: '',
        stderr: '',
        durationMs: 0,
        plots: [],
      }
    }
    const requestedTimeout = Number(options.timeoutSeconds ?? settings.timeoutSeconds ?? DEFAULT_TIMEOUT_SECONDS)
    const timeoutSeconds = Number.isFinite(requestedTimeout) ? Math.min(300, Math.max(10, requestedTimeout)) : DEFAULT_TIMEOUT_SECONDS
    const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'rcoder-'))
    const codeFile = path.join(dir, 'code.R')
    const wrapperFile = path.join(dir, 'run.R')
    try {
      await fs.writeFile(codeFile, String(code ?? ''), 'utf8')
      await fs.writeFile(wrapperFile, R_WRAPPER, 'utf8')
      const started = Date.now()
      const canvas = normalizeCanvas(options.canvas)
      const result = await runProcess(status.script, [wrapperFile, dir, codeFile, String(canvas.width), String(canvas.height)], {
        cwd: dir,
        timeout: timeoutSeconds * 1000,
        env: { ...process.env, R_DEFAULT_INTERNET_TIMEOUT: '30' },
        signal: options.signal,
      })
      const durationMs = Date.now() - started
      let files = []
      try {
        files = await fs.readdir(dir)
      } catch {}
      const plots = []
      for (const name of files.filter((file) => /\.(png|jpe?g|webp)$/i.test(file)).sort()) {
        try {
          const file = path.join(dir, name)
          const info = await fs.lstat(file)
          if (!info.isFile() || info.size > 24 * 1024 * 1024) continue
          const bytes = await fs.readFile(file)
          if (bytes.length > 24 * 1024 * 1024) continue
          const ext = path.extname(name).slice(1).toLowerCase()
          const mediaType = ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' : `image/${ext}`
          plots.push({ name, dataUrl: `data:${mediaType};base64,${bytes.toString('base64')}` })
        } catch {}
      }
      const timedOut = result.timedOut
      return {
        ok: result.code === 0 && !timedOut && !result.cancelled,
        code: result.cancelled ? 'CANCELLED' : timedOut ? 'TIMEOUT' : result.code === 0 ? 'OK' : 'R_ERROR',
        error: result.cancelled ? 'R 执行已取消。' : timedOut
          ? `R 执行超时（${timeoutSeconds} 秒）。`
          : result.code === 0
            ? undefined
            : 'R 代码执行失败。',
        exitCode: result.code,
        stdout: truncate(result.stdout, MAX_OUTPUT_CHARS),
        stderr: truncate(result.stderr, MAX_OUTPUT_CHARS),
        durationMs,
        plots: selectRenderablePlots(plots),
        canvas,
        rVersion: status.version,
        rScript: status.script,
      }
    } finally {
      await fs.rm(dir, { recursive: true, force: true }).catch(() => {})
    }
  }

  return {
    async run(code, options = {}) {
      const settings = await settingsStore.load()
      let result = await execute(code, settings, options)
      if (!settings.autoInstall) return result
      const attempted = new Set()
      let attempts = 0
      while (!options.signal?.aborted && !result.ok && result.code === 'R_ERROR' && attempts < 2) {
        const missing = installer.missingPackages(result.stderr).filter(name => !attempted.has(name))
        if (!missing.length) break
        attempts += 1
        for (const name of missing) attempted.add(name)
        options.onInstall?.(missing)
        const install = await installer.install(missing, settings, options.signal)
        result = { ...result, install }
        if (!install.ok || options.signal?.aborted) break
        const rerun = await execute(code, settings, options)
        rerun.autoInstalled = install
        result = rerun
      }
      return result
    },
  }
}
