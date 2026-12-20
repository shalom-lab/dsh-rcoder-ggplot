export async function pickModel(ctx, requested, needsVision = true) {
  if (requested != null) {
    if (typeof requested !== 'object' || typeof requested.provider !== 'string' || typeof requested.model !== 'string') {
      throw new Error('模型选择格式无效，请重新选择模型。')
    }
    if (!ctx.llm.listProviders().some((provider) => provider.id === requested.provider)) {
      throw new Error('所选模型服务商不可用，请重新选择。')
    }
    const catalog = await ctx.llm.listModels(requested.provider)
    const catalogModel = catalog.find((model) => model.id === requested.model)
    if (!catalogModel) throw new Error('所选模型已不在可用列表中，请重新选择。')
    const info = await ctx.llm.resolveModelInfo(requested.provider, requested.model)
    const efforts = info?.reasoning?.efforts?.map((effort) => effort.id) || []
    if (requested.reasoningEffort !== undefined && !efforts.includes(requested.reasoningEffort)) {
      throw new Error('所选模型不支持这个推理档位，请重新选择。')
    }
    const vision = info?.inputModalities ? info.inputModalities.includes('image') : undefined
    if (needsVision && vision === false) throw new Error('所选模型不支持图片，请选择支持视觉的模型。')
    return { provider: requested.provider, model: requested.model, displayName: catalogModel.name || requested.model, reasoningEffort: requested.reasoningEffort, efforts, vision, explicit: true }
  }
  const selection = ctx.agentDefaultModel.currentSelection()
  const fallback = { provider: selection.provider, model: selection.model, reasoningEffort: selection.reasoningEffort, vision: undefined, efforts: undefined }
  try {
    const info = await ctx.llm.resolveModelInfo(selection.provider, selection.model)
    const modalities = info?.inputModalities
    const efforts = info?.reasoning?.efforts?.map((effort) => effort.id)
    if (!needsVision || !modalities || modalities.includes('image')) return { ...fallback, vision: modalities ? modalities.includes('image') : undefined, efforts }
  } catch {
    return fallback
  }
  // The configured default is text-only. Try to find a vision model on any
  // registered provider so image replication still works.
  try {
    for (const provider of ctx.llm.listProviders()) {
      let models = []
      try {
        models = await ctx.llm.listModels(provider.id)
      } catch {
        continue
      }
      for (const model of models) {
        if (Array.isArray(model.inputModalities) && model.inputModalities.includes('image')) {
          return { provider: provider.id, model: model.id, vision: true, fallbackFrom: `${selection.provider}/${selection.model}` }
        }
      }
    }
  } catch {}
  return { ...fallback, vision: false }
}

export function effortFor(model, preferred) {
  const efforts = Array.isArray(model.efforts) ? model.efforts : []
  if (efforts.length) return efforts.includes(preferred) ? preferred : efforts[0]
  return model.reasoningEffort
}

async function readStream(ctx, options, signal, onDelta, metrics) {
  signal?.throwIfAborted()
  const started = Date.now()
  metrics.calls++
  let text = ''
  let finish
  let usage
  for await (const chunk of ctx.llm.stream({ ...options, signal })) {
    signal?.throwIfAborted()
    if (chunk.type === 'text-delta') {
      text += chunk.text
      onDelta?.(chunk.text)
    } else if (chunk.type === 'usage') {
      usage = chunk.usage
    } else if (chunk.type === 'finish') {
      finish = chunk
    }
  }
  metrics.durationMs += Date.now() - started
  for (const key of ['inputTokens', 'outputTokens']) {
    if (Number.isFinite(usage?.[key])) metrics[key] = (metrics[key] ?? 0) + usage[key]
  }
  if (finish?.reason?.kind === 'error' || finish?.reason?.kind === 'aborted') {
    const failure = finish.reason.failure
    throw new Error(failure?.message || `模型调用失败（${failure?.code ?? finish.reason.kind}）`)
  }
  if (!text.trim()) {
    const kind = finish?.reason?.kind ?? 'unknown'
    const detail =
      kind === 'max-tokens'
        ? `模型把输出预算全部用在了推理上（finish=max-tokens，outputTokens=${usage?.outputTokens ?? '?'}）`
        : `模型返回了空内容（finish=${kind}）`
    throw Object.assign(new Error(`${detail}。`), { code: 'EMPTY_MODEL' })
  }
  return { text, limited: finish?.reason?.kind === 'max-tokens' }
}

const LIMIT_MESSAGE = '模型输出达到长度上限，结果可能不完整。'
const MAX_CONTINUATIONS = 3

// Some providers cannot replay assistant reasoning state. Keep one user message.
function resumeRequest(request, prefix) {
  const tail = prefix.slice(-12000)
  const instruction = 'Continue the interrupted answer from the exact next character. Return only the missing suffix, preserving whitespace. Do not repeat the prefix or reopen an existing code fence. The following JSON string is the end of your previous output: '
  const content = [...request.messages[0].content, { type: 'text', text: instruction + JSON.stringify(tail) }]
  return { ...request, messages: [{ role: 'user', content }] }
}

function newSuffix(prefix, next) {
  if (prefix === next || (next.length >= 24 && prefix.endsWith(next))) return ''
  if (next.startsWith(prefix)) return next.slice(prefix.length)
  // Short repeated syntax like closing parentheses must survive the join.
  const tail = prefix.slice(-12000)
  if (next.length >= 24) {
    const anchor = next.slice(0, 24)
    for (let i = tail.indexOf(anchor); i >= 0; i = tail.indexOf(anchor, i + 1)) {
      if (next.startsWith(tail.slice(i))) return next.slice(tail.length - i)
    }
  }
  if (/^```r[ \t]*\r?\n/i.test(next) && /^```r[ \t]*\r?\n/im.test(prefix)) throw new Error(LIMIT_MESSAGE)
  return next
}

export function modelMetrics() {
  return { calls: 0, continuations: 0, durationMs: 0 }
}

export async function streamModel(ctx, { onDelta, onMaxTokens, ...request }, signal, metrics = modelMetrics()) {
  let { text, limited } = await readStream(ctx, request, signal, onDelta, metrics)
  for (let i = 0; limited; i++) {
    signal?.throwIfAborted()
    if (/^```r[ \t]*\r?\n[\s\S]*?^```[ \t]*\r?$/im.test(text)) {
      onMaxTokens?.()
      break
    }
    if (i === MAX_CONTINUATIONS) throw new Error(LIMIT_MESSAGE)
    metrics.continuations++
    let part
    try {
      part = await readStream(ctx, resumeRequest(request, text), signal, undefined, metrics)
    } catch (error) {
      if (error?.code === 'EMPTY_MODEL') throw new Error(LIMIT_MESSAGE)
      throw error
    }
    signal?.throwIfAborted()
    const suffix = newSuffix(text, part.text)
    if (!suffix.trim()) throw new Error(LIMIT_MESSAGE)
    text += suffix
    onDelta?.(suffix)
    limited = part.limited
  }
  return text
}
