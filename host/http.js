import { MAX_BODY_BYTES } from './config.js'
import { localizeSystemPayload } from './i18n.js'

export async function readJson(req, limit = MAX_BODY_BYTES) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > limit) throw Object.assign(new Error('请求体过大。'), { statusCode: 413 })
    chunks.push(chunk)
  }
  if (!chunks.length) return {}
  const text = Buffer.concat(chunks).toString('utf8')
  try {
    return JSON.parse(text)
  } catch {
    throw Object.assign(new Error('请求体不是合法 JSON。'), { statusCode: 400 })
  }
}

export function sendJson(res, status, value) {
  const body = JSON.stringify(localizeSystemPayload(value, res.rcoderLanguage))
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'content-length': Buffer.byteLength(body),
  })
  res.end(body)
}

export function openStream(res) {
  res.writeHead(200, {
    'content-type': 'application/x-ndjson; charset=utf-8',
    'cache-control': 'no-store, no-transform',
    connection: 'keep-alive',
    'x-accel-buffering': 'no',
  })
  if (typeof res.flushHeaders === 'function') res.flushHeaders()
  let closed = false
  res.on('close', () => {
    closed = true
  })
  return {
    send(event) {
      if (closed || res.writableEnded) return
      res.write(`${JSON.stringify(localizeSystemPayload(event, res.rcoderLanguage))}\n`)
    },
    end() {
      if (!res.writableEnded) res.end()
    },
    get closed() {
      return closed
    },
  }
}
