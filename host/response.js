const MAX_HISTORY_CHARS = 12000
function extractJsonObject(text) {
  const clean = String(text ?? '').trim().replace(/^\x60\x60\x60(?:json)?\s*/i, '').replace(/\s*\x60\x60\x60$/, '').trim()
  try {
    return JSON.parse(clean)
  } catch {}
  const start = clean.indexOf('{')
  if (start < 0) throw new Error('视觉比对返回格式无效')
  let depth = 0
  let inString = false
  let escape = false
  for (let i = start; i < clean.length; i += 1) {
    const ch = clean[i]
    if (inString) {
      if (escape) escape = false
      else if (ch === '\\') escape = true
      else if (ch === '"') inString = false
      continue
    }
    if (ch === '"') {
      inString = true
      continue
    }
    if (ch === '{') depth += 1
    else if (ch === '}') {
      depth -= 1
      if (depth === 0) {
        try {
          return JSON.parse(clean.slice(start, i + 1))
        } catch {
          throw new Error('视觉比对返回格式无效')
        }
      }
    }
  }
  throw new Error('视觉比对返回格式无效')
}

export class ReviewFormatError extends Error {
  constructor(issues) {
    super('视觉比对返回格式无效')
    this.code = 'INVALID_REVIEW_FORMAT'
    this.issues = issues
  }
}

export function parseVisualReview(text, finalRound = false) {
  if (typeof text !== 'string' || Buffer.byteLength(text, 'utf8') > 256 * 1024) {
    throw new ReviewFormatError(['response: expected text of at most 256 KiB'])
  }
  const jsonBlocks = [...text.matchAll(/```json\s*\n([\s\S]*?)```/gi)]
  const rBlocks = [...text.matchAll(/```r\s*\n([\s\S]*?)```/gi)]
  if (jsonBlocks.length > 1 || rBlocks.length > 1) throw new ReviewFormatError(['response: provide only one JSON block and at most one complete R block'])
  const jsonBlock = jsonBlocks[0]
  let value
  try { value = extractJsonObject(jsonBlock ? jsonBlock[1] : text) }
  catch { throw new ReviewFormatError(['JSON: expected one valid JSON object, with R code in a separate fenced r block']) }
  const object = input => input !== null && typeof input === 'object' && !Array.isArray(input)
  if (!object(value)) throw new ReviewFormatError(['response: expected an object, not null, an array or a scalar'])
  const rBlock = rBlocks[0]
  const code = rBlock ? rBlock[1].trim() : value.code
  const issues = []
  const shortText = (input, max) => typeof input === 'string' && input.trim().length > 0 && input.length <= max
  if (typeof value.pass !== 'boolean') issues.push('pass: required boolean, not a string or number')
  if (!['better', 'same', 'worse', 'unknown'].includes(value.comparison)) issues.push('comparison: required enum better, same, worse or unknown')
  if (!Array.isArray(value.differences) || value.differences.length > 12 || value.differences.some(item => !shortText(item, 1000))) {
    issues.push('differences: required array of at most 12 nonempty strings, each at most 1000 characters')
  } else {
    if (value.pass === true && value.differences.length) issues.push('differences: must be empty when pass=true')
    if (value.pass === false && !value.differences.length) issues.push('differences: describe at least one mismatch when pass=false')
  }
  if (code !== undefined && (typeof code !== 'string' || Buffer.byteLength(code, 'utf8') > 128 * 1024)) issues.push('code: expected a string of at most 128 KiB')
  if (!finalRound && value.pass === false && (typeof code !== 'string' || !code.trim())) issues.push('code: a complete nonempty fenced r script is required when pass=false')
  if (value.pass === true && typeof code === 'string' && code.trim()) issues.push('code: omit the R script when pass=true')
  if (value.metadata !== undefined) {
    if (!object(value.metadata)) issues.push('metadata: expected an object when provided')
    else {
      if (!shortText(value.metadata.title, 10)) issues.push('metadata.title: required complete short title of at most 10 characters; rewrite rather than truncate')
      if (!shortText(value.metadata.category, 40)) issues.push('metadata.category: required nonempty string of at most 40 characters')
      const tags = value.metadata.tags
      if (!Array.isArray(tags) || tags.length > 3 || tags.some(tag => !shortText(tag, 40)) || new Set(tags.map(tag => typeof tag === 'string' ? tag.trim() : tag)).size !== tags.length) {
        issues.push('metadata.tags: required array of at most 3 distinct nonempty strings, each at most 40 characters')
      }
    }
  }
  if (issues.length) throw new ReviewFormatError(issues)
  return { pass: value.pass, comparison: value.comparison, differences: value.differences.map(item => item.trim()), code: typeof code === 'string' ? code.trim() : '', metadata: value.metadata }
}

export function reviewRunSummary(run) {
  return { ...run, plots: (run.plots || []).map(({ name }) => ({ name })) }
}

export function extractTitle(text) {
  const match = String(text ?? '').match(/(?:^|\r?\n)\s*TITLE\s*:\s*(.+?)(?:\r?\n|$)/i)
  return match ? match[1].replace(/\s+/g, ' ').trim().slice(0, 120) : ''
}

export function titleFromCode(code) {
  const source = String(code ?? '')
  const patterns = [
    /labs\s*\([^)]*?title\s*=\s*["']([^"']+)["']/is,
    /ggtitle\s*\(\s*["']([^"']+)["']/is,
    /\bmain\s*=\s*["']([^"']+)["']/is,
  ]
  for (const pattern of patterns) {
    const match = source.match(pattern)
    if (match) return match[1].replace(/\s+/g, ' ').trim().slice(0, 120)
  }
  return ''
}

export function normalizeChartMetadata(value) {
  const clean = (text, max) => typeof text === 'string' ? text.replace(/\s+/g, ' ').trim().slice(0, max) : ''
  return {
    title: clean(value?.title, 120),
    category: clean(value?.category, 40),
    tags: [...new Set((Array.isArray(value?.tags) ? value.tags : []).map((tag) => clean(tag, 40)).filter(Boolean))].slice(0, 3),
  }
}

export function extractChartMetadata(text) {
  const source = String(text || '')
  const fence = source.indexOf('```')
  const header = fence < 0 ? source : source.slice(0, fence)
  const tail = fence < 0 ? '' : source.slice(fence)
  const line = (key) => header.match(new RegExp(`^\\s*${key}\\s*:[ \\t]*(.*)$`, 'im'))?.[1]?.trim() || ''
  let tags = []
  try { tags = JSON.parse(line('TAGS') || '[]') } catch {}
  return {
    ...normalizeChartMetadata({ title: line('TITLE'), category: line('CATEGORY'), tags }),
    text: header.replace(/^[ \t]*(?:TITLE|CATEGORY|TAGS)[ \t]*:.*\r?$/gim, '').trim() + (tail ? `\n${tail}` : ''),
  }
}

export function extractCode(text) {
  const blocks = [...String(text ?? '').matchAll(/```([a-zA-Z0-9+#-]*)[ \t]*\r?\n([\s\S]*?)^[ \t]*```[ \t]*\r?$/gm)]
  if (!blocks.length) return { code: '', prose: String(text ?? '').trim() }
  const chosen = blocks.find((block) => /^r$/i.test(block[1].trim())) ?? blocks.find(block => !block[1])
  if (!chosen) return { code: '', prose: String(text).trim() }
  const code = chosen[2].trim()
  const prose = String(text ?? '')
    .replace(chosen[0], '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
  return { code, prose }
}

export function normaliseHistory(history) {
  if (!Array.isArray(history)) return ''
  const rows = history
    .filter((item) => item && typeof item === 'object' && ((typeof item.text === 'string' && item.text.trim()) || (typeof item.code === 'string' && item.code.trim())))
    .slice(-10)
    .map((item) => {
      const prose = typeof item.text === 'string' ? item.text.trim().slice(0, 3000) : ''
      const code = typeof item.code === 'string' ? item.code.trim() : ''
      const codeBudget = Math.max(0, MAX_HISTORY_CHARS - prose.length - 100)
      const script = code ? `\n\`\`\`r\n${code.slice(0, codeBudget)}${code.length > codeBudget ? '\n# 历史代码过长，已截断' : ''}\n\`\`\`` : ''
      return `${item.role === 'assistant' ? '助手' : '用户'}：${prose}${script}`
    })
  const joined = rows.join('\n\n')
  if (!joined) return ''
  return joined.slice(-MAX_HISTORY_CHARS)
}

// Only apply a single unambiguous literal edit. Never interpret model text as a regex.
export function repairedScript(source, answer) {
  const patch = /^```json\s*\n([\s\S]*?)\n```$/i.exec(answer.trim())
  if (!patch) return extractCode(answer).code
  try {
    const { find, replace } = JSON.parse(patch[1])
    if (typeof find !== 'string' || !find.trim() || typeof replace !== 'string') return ''
    const start = source.indexOf(find)
    if (start < 0 || start !== source.lastIndexOf(find)) return ''
    return (source.slice(0, start) + replace + source.slice(start + find.length)).trim()
  } catch {
    return ''
  }
}
