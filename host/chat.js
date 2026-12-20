import { createRefinement } from './refinement.js'
import { MAX_IMAGES } from './config.js'
import { referenceCanvas } from './plots.js'
import { saveDataFile, inspectDataFile } from './data.js'
import { pickModel, effortFor, streamModel, modelMetrics } from './model.js'
import { extractTitle, titleFromCode, extractChartMetadata, extractCode, normaliseHistory } from './response.js'
import { SYSTEM_PROMPT, CODE_ONLY_PROMPT } from './prompts.js'
import { uuid } from './conversations.js'
import { systemLanguage } from './i18n.js'
import { readJson, sendJson, openStream } from './http.js'

export async function handleChat(req, res, services) {
  res.rcoderLanguage = systemLanguage(req)
  const { ctx, settingsStore, detector, installer, runner, conversations, activeChats } = services
  const body = await readJson(req)
  const images = Array.isArray(body.images) ? body.images.slice(0, MAX_IMAGES) : []
  const incomingData = Array.isArray(body.dataFiles) ? body.dataFiles.slice(0, 3) : []
  const rawPrompt = typeof body.prompt === 'string' ? body.prompt.trim() : ''
  const prompt = rawPrompt || (images.length ? '请复刻这张图。' : incomingData.length ? '请分析这份数据。' : '')
  if (!prompt) {
    sendJson(res, 400, { error: { code: 'EMPTY_PROMPT', message: '请输入要复刻的图表说明。' } })
    return
  }
  const conversationId = typeof body.conversationId === 'string' && body.conversationId ? body.conversationId : uuid()
  if (activeChats.has(conversationId)) {
    sendJson(res, 409, { error: { code: 'CHAT_BUSY', message: '该对话正在生成，请先停止或等待完成。' } })
    return
  }
  const controller = new AbortController()
  const stream = openStream(res)
  res.once('close', () => { if (!res.writableEnded) controller.abort() })
  activeChats.set(conversationId, controller)
  const metrics = modelMetrics()
  let selectedModel
  // Progress reports observable output only; no fabricated model thoughts.
  const generate = async (options, signal) => {
    if (signal?.aborted) throw new Error('已停止生成')
    let chars = 0
    let lastSent = 0
    stream.send({ type: 'progress', chars: 0 })
    const controls = { ...options }
    if (selectedModel?.explicit) delete controls.reasoningEffort
    if (selectedModel?.reasoningEffort !== undefined) controls.reasoningEffort = selectedModel.reasoningEffort
    const result = await streamModel(ctx, { ...controls, onDelta(text) {
      options.onDelta?.(text)
      chars += text.length
      if (Date.now() - lastSent >= 250) {
        stream.send({ type: 'progress', chars })
        lastSent = Date.now()
      }
    } }, signal, metrics).finally(() => stream.send({ type: 'progress', chars }))
    if (signal?.aborted) throw new Error('已停止生成')
    return result
  }
  try {
    const settings = await settingsStore.load()
    const history = normaliseHistory(body.history)

    stream.send({ type: 'conversation', id: conversationId })
    const userImages = images
      .map((image) => (typeof image?.dataUrl === 'string' ? image.dataUrl : ''))
      .filter((dataUrl) => dataUrl.startsWith('data:image/'))
    const dataProfiles = []
    for (const file of incomingData) {
      controller.signal.throwIfAborted()
      try {
        const saved = await saveDataFile(conversationId, file)
        const inspected = await inspectDataFile(saved, detector, installer, settings, controller.signal)
        dataProfiles.push(inspected)
        if (inspected.error) stream.send({ type: 'warning', message: `${saved.name} 读取失败：${inspected.error}` })
      } catch (error) {
        stream.send({ type: 'warning', message: `数据文件保存失败：${String(error?.message ?? error)}` })
      }
    }
    controller.signal.throwIfAborted()
    const publicData = dataProfiles.map(({ preview, ...file }) => file)
    if (publicData.length) stream.send({ type: 'data', files: publicData })
    conversations.append(conversationId, {
      role: 'user',
      text: prompt,
      images: userImages.map((dataUrl) => ({ dataUrl })),
      dataFiles: publicData,
    })

    const model = await pickModel(ctx, body.modelSelection, images.length > 0)
    selectedModel = model
    stream.send({ type: 'model', provider: model.provider, model: model.model, displayName: model.displayName || model.model, vision: model.vision, reasoningEffort: model.reasoningEffort, fallbackFrom: model.fallbackFrom })
    if (model.fallbackFrom) stream.send({ type: 'warning', message: `默认模型 ${model.fallbackFrom} 不支持图片，本轮使用 ${model.provider}/${model.model}。` })
    if (images.length && model.vision === false) {
      stream.send({ type: 'warning', message: '当前默认模型未声明图片输入能力，图表的视觉细节可能无法识别。可在设置中选择支持视觉的模型。' })
    }

    const refs = []
    for (const image of images) {
      if (typeof image?.dataUrl !== 'string') continue
      const match = image.dataUrl.match(/^data:(image\/(?:png|jpeg|webp|gif));base64,(.+)$/s)
      if (!match) continue
      try {
        refs.push(
          await ctx.attachments.saveImage({
            data: Buffer.from(match[2], 'base64'),
            mediaType: match[1],
            name: typeof image.name === 'string' ? image.name.slice(0, 120) : undefined,
          }),
        )
      } catch (error) {
        stream.send({ type: 'warning', message: `有一张图片未能读取：${String(error?.message ?? error)}` })
      }
    }

    const dataContext = dataProfiles
      .map((file) => {
        const head = `文件：${file.name}\n路径：${file.path}\n格式：${file.extension}`
        if (file.error) return `${head}\n读取失败：${file.error}`
        if (file.kind === 'text') {
          return `${head}\n类型：纯文本\n字符数：${file.chars}；行数：${file.lines}\n内容预览：\n${file.preview}`
        }
        return `${head}\n维度：${file.rows} 行 × ${file.cols} 列\n列（类型）：${(file.columns || [])
          .map((column, index) => `${column} [${(file.classes || [])[index] || '?'}]`)
          .join(', ')}\n预览：\n${file.preview}`
      })
      .join('\n\n')
    const canvas = referenceCanvas(images, body.canvas)
    const promptParts = [`[Render canvas] ${canvas.width} x ${canvas.height} pixels, 150 dpi. The host owns the graphics device.`]
    if (history) promptParts.push(`[此前对话]\n${history}`)
    if (dataContext) {
      promptParts.push(
        `[上传的数据文件]\n${dataContext}\n\n请在 R 代码中直接读取上面的绝对路径，不要把手写数据内联进代码（除非用户要求模拟数据）。`,
      )
    }
    promptParts.push(`[本轮请求]\n${prompt}`)
    const content = [{ type: 'text', text: promptParts.join('\n\n') }]
    for (const ref of refs) content.push({ type: 'image', attachment: ref })

    stream.send({ type: 'status', phase: 'thinking' })
    let liveText = ''
    let codeStarted = false
    const options = {
      provider: model.provider,
      model: model.model,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content }],
      maxTokens: 32768,
      ...(effortFor(model, 'low') === undefined ? {} : { reasoningEffort: effortFor(model, 'low') }),
      onDelta: (text) => {
        if (!codeStarted) liveText = liveText.slice(-16) + text
        if (!codeStarted && /```(?:r|R)?\s*\n/.test(liveText)) {
          codeStarted = true
          stream.send({ type: 'status', phase: 'coding' })
        }
        stream.send({ type: 'delta', text })
      },
      onMaxTokens: () => stream.send({ type: 'warning', message: '模型输出达到长度上限，结果可能不完整。' }),
    }
    let raw
    try {
      raw = await generate(options, controller.signal)
    } catch (error) {
      const message = String(error?.message ?? error)
      const retryable = error?.code === 'EMPTY_MODEL' || (!controller.signal.aborted && /abort/i.test(message))
      if (!retryable) throw error
      codeStarted = false
      liveText = ''
      stream.send({ type: 'reset' })
      stream.send({
        type: 'warning',
        message: error?.code === 'EMPTY_MODEL' ? '模型本次没有返回内容，正在自动重试…' : '请求被中断，正在自动重试…',
      })
      raw = await generate(
        {
          ...options,
          reasoningEffort: effortFor(model, 'off'),
          maxTokens: 32768,
          system: `${SYSTEM_PROMPT}\n\nIMPORTANT: The previous attempt returned no usable text. Return TITLE, CATEGORY and TAGS lines, one complete R code block, then brief analysis.`,
        },
        controller.signal,
      )
    }
    let metadata = extractChartMetadata(raw)
    let { code, prose } = extractCode(metadata.text)
    let title = metadata.title || extractTitle(raw)
    if (!code) {
      stream.send({ type: 'status', phase: 'coding' })
      try {
        const codeContent = [
          { type: 'text', text: `${promptParts.join('\n\n')}\n\n请直接给出完整 R 代码。` },
        ]
        for (const ref of refs) codeContent.push({ type: 'image', attachment: ref })
        const codeText = await generate(
          {
            provider: model.provider,
            model: model.model,
            system: CODE_ONLY_PROMPT,
            messages: [{ role: 'user', content: codeContent }],
            maxTokens: 32768,
            ...(effortFor(model, 'off') === undefined ? {} : { reasoningEffort: effortFor(model, 'off') }),
          },
          controller.signal,
        )
        const extraMetadata = extractChartMetadata(codeText)
        const codeOnly = extractCode(extraMetadata.text)
        if (codeOnly.code) code = codeOnly.code
        if (extraMetadata.title) { title = extraMetadata.title; metadata.title = title }
        if (extraMetadata.category) metadata.category = extraMetadata.category
        if (extraMetadata.tags.length) metadata.tags = extraMetadata.tags
      } catch (error) {
        stream.send({ type: 'warning', message: `补全 R 代码失败：${String(error?.message ?? error)}` })
      }
    }
    if (!code) {
      stream.send({ type: 'warning', message: '模型这次没有给出 R 代码，请补充“请给出完整 R 代码”后重试。' })
    }
    if (code) stream.send({ type: 'code', code })
    if (controller.signal.aborted) throw new Error('已停止生成')

    const { renderPlot, repairPlot, refine } = createRefinement({
      runner, timeoutSeconds: body.timeoutSeconds, canvas, controller, stream, generate, model, promptParts, refs, prompt, ctx,
    })
    let run
    if (code && settings.autoRun && body.autoRun !== false) {
      stream.send({ type: 'status', phase: 'running' })
      run = await renderPlot(code)
      if (controller.signal.aborted) throw new Error('已停止生成')
      const repaired = await repairPlot(code, run)
      const changed = repaired.code !== code
      code = repaired.code
      run = repaired.run
      if (changed) stream.send({ type: 'code', code, repaired: true })
      stream.send({ type: 'run', run, ...(changed ? { repaired: true } : {}) })
    } else if (code && !settings.autoRun) {
      stream.send({ type: 'status', phase: 'ready' })
    }

    let visualReview
    if (settings.visualRefinement !== false && run?.ok && run.plots?.length && refs.length && model.vision !== false) {
      const result = await refine({ code, run, title, metadata })
      code = result.code
      run = result.run
      title = result.title
      metadata = result.metadata
      visualReview = result.visualReview
    }

    if (controller.signal.aborted) throw new Error('已停止生成')
    if (!title) title = titleFromCode(code)
    const assistant = {
      role: 'assistant',
      modelSelection: { provider: model.provider, model: model.model, displayName: model.displayName || model.model, reasoningEffort: model.reasoningEffort, vision: model.vision },
      text: prose || (code ? '已生成 R 复刻代码。' : raw.trim()),
      title,
      category: metadata.category || '未分类',
      tags: metadata.tags,
      code,
      canvas,
      run,
      modelUsage: metrics,
      visualReview,
    }
    // Status is supplementary. A failed probe must not discard a completed chart.
    let r
    try { r = await detector.status(settings) } catch (error) {
      console.warn('[rcoder] R status unavailable:', error?.message)
    }
    controller.signal.throwIfAborted()
    conversations.append(conversationId, assistant)
    stream.send({
      type: 'done',
      message: assistant,
      conversationId,
      dataFiles: publicData,
      r,
    })
    stream.end()
  } catch (error) {
    const message = String(error?.message ?? error)
    if (controller.signal.aborted) {
      stream.send({ type: 'stopped' })
      conversations.append(conversationId, { role: 'assistant', text: '已停止生成。', stopped: true })
    } else {
      stream.send({ type: 'error', message })
      conversations.append(conversationId, { role: 'assistant', text: `请求失败：${message}`, error: true })
    }
    stream.end()
  } finally {
    if (activeChats.get(conversationId) === controller) activeChats.delete(conversationId)
  }
}
