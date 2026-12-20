import zlib from 'node:zlib'

// Retain undecodable/unsupported images. Only discard proven white/transparent pages.
export function isNearBlankPng(bytes) {
  try {
    if (!Buffer.isBuffer(bytes) || bytes.length < 33 || !bytes.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) return false
    let width, height, depth, type, interlace, palette, alpha
    const idat = []
    let ended = false
    for (let offset = 8; offset + 12 <= bytes.length;) {
      const length = bytes.readUInt32BE(offset)
      const name = bytes.toString('ascii', offset + 4, offset + 8)
      const start = offset + 8, end = start + length
      if (end + 4 > bytes.length) return false
      const data = bytes.subarray(start, end)
      if (name === 'IHDR' && length === 13) {
        width = data.readUInt32BE(0); height = data.readUInt32BE(4)
        depth = data[8]; type = data[9]; interlace = data[12]
        if (data[10] || data[11]) return false
      } else if (name === 'PLTE') palette = data
      else if (name === 'tRNS') alpha = data
      else if (name === 'IDAT') idat.push(data)
      else if (name === 'IEND') { ended = true; break }
      offset = end + 4
    }
    const channels = ({ 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 })[type]
    const depths = type === 3 ? [1,2,4,8] : type === 0 ? [1,2,4,8,16] : [8,16]
    if (!ended || !width || !height || interlace !== 0 || !channels || !depths.includes(depth) || !idat.length) return false
    const rowBytes = Math.ceil(width * channels * depth / 8)
    const size = (rowBytes + 1) * height
    if (!Number.isSafeInteger(size) || size > 64 * 1024 * 1024) return false
    const raw = zlib.inflateSync(Buffer.concat(idat), { maxOutputLength: size })
    if (raw.length !== size) return false
    const bpp = Math.max(1, Math.ceil(channels * depth / 8))
    let previous = Buffer.alloc(rowBytes)
    const max = (2 ** depth) - 1
    const paeth = (a, b, c) => {
      const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c)
      return pa <= pb && pa <= pc ? a : pb <= pc ? b : c
    }
    for (let y = 0; y < height; y++) {
      const start = y * (rowBytes + 1), filter = raw[start]
      if (filter > 4) return false
      const row = Buffer.from(raw.subarray(start + 1, start + 1 + rowBytes))
      for (let i = 0; i < rowBytes; i++) {
        const left = i >= bpp ? row[i - bpp] : 0, up = previous[i], corner = i >= bpp ? previous[i - bpp] : 0
        const predictor = filter === 0 ? 0 : filter === 1 ? left : filter === 2 ? up : filter === 3 ? Math.floor((left + up) / 2) : paeth(left, up, corner)
        row[i] = (row[i] + predictor) & 255
      }
      const sample = i => depth === 16 ? row.readUInt16BE(i * 2) : depth === 8 ? row[i] : (row[Math.floor(i * depth / 8)] >> (8 - depth - (i * depth % 8))) & max
      for (let x = 0; x < width; x++) {
        const i = x * channels
        let r, g, b, opacity = max
        if (type === 3) {
          const index = sample(i)
          if (!palette || index * 3 + 2 >= palette.length) return false
          r = palette[index * 3]; g = palette[index * 3 + 1]; b = palette[index * 3 + 2]
          opacity = alpha && index < alpha.length ? alpha[index] : 255
          if (opacity && (r !== 255 || g !== 255 || b !== 255)) return false
          continue
        }
        if (type === 0 || type === 4) r = g = b = sample(i)
        else { r = sample(i); g = sample(i + 1); b = sample(i + 2) }
        if (type === 4 || type === 6) opacity = sample(i + channels - 1)
        if (type === 0 && alpha?.length === 2 && r === alpha.readUInt16BE(0)) opacity = 0
        if (type === 2 && alpha?.length === 6 && r === alpha.readUInt16BE(0) && g === alpha.readUInt16BE(2) && b === alpha.readUInt16BE(4)) opacity = 0
        if (opacity && (r !== max || g !== max || b !== max)) return false
      }
      previous = row
    }
    return true
  } catch { return false }
}

export function selectRenderablePlots(plots) {
  const list = Array.isArray(plots) ? plots : []
  const seen = new Set()
  const kept = list.filter(plot => {
    const dataUrl = String(plot?.dataUrl || '')
    if (seen.has(dataUrl)) return false
    seen.add(dataUrl)
    const match = dataUrl.match(/^data:image\/png;base64,(.+)$/s)
    return !match || !isNearBlankPng(Buffer.from(match[1], 'base64'))
  })
  return kept
}

function rasterSize(bytes) {
  try {
    if (bytes.length >= 24 && bytes.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) }
    if (bytes.length >= 10 && /^GIF8[79]a$/.test(bytes.toString('ascii', 0, 6))) return { width: bytes.readUInt16LE(6), height: bytes.readUInt16LE(8) }
    if (bytes.length >= 30 && bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP') {
      const kind = bytes.toString('ascii', 12, 16)
      if (kind === 'VP8X') return { width: bytes.readUIntLE(24, 3) + 1, height: bytes.readUIntLE(27, 3) + 1 }
      if (kind === 'VP8 ') return { width: bytes.readUInt16LE(26) & 16383, height: bytes.readUInt16LE(28) & 16383 }
      if (kind === 'VP8L') { const bits = bytes.readUInt32LE(21); return { width: (bits & 16383) + 1, height: ((bits >>> 14) & 16383) + 1 } }
    }
    if (bytes[0] === 255 && bytes[1] === 216) {
      let offset = 2
      while (offset + 4 <= bytes.length) {
        if (bytes[offset++] !== 255) break
        while (bytes[offset] === 255) offset++
        const marker = bytes[offset++]
        if (marker === 217 || marker === 218) break
        if (marker === 1 || (marker >= 208 && marker <= 215)) continue
        const length = bytes.readUInt16BE(offset)
        if (length < 2 || offset + length > bytes.length) break
        if ([192,193,194,195,197,198,199,201,202,203,205,206,207].includes(marker) && length >= 7) return { width: bytes.readUInt16BE(offset + 5), height: bytes.readUInt16BE(offset + 3) }
        offset += length
      }
    }
  } catch {}
  return undefined
}

export function normalizeCanvas(value) {
  const width = Number(value?.width), height = Number(value?.height)
  return Number.isFinite(width) && Number.isFinite(height) && width >= 400 && height >= 400 && width <= 2400 && height <= 2400
    ? { width: Math.round(width), height: Math.round(height) } : { width: 1600, height: 1200 }
}

export function referenceCanvas(images, fallback) {
  for (const image of images || []) {
    const match = String(image?.dataUrl || '').match(/^data:image\/(?:png|jpeg|webp|gif);base64,(.+)$/s)
    const size = match && rasterSize(Buffer.from(match[1], 'base64'))
    if (!size || !(size.width > 0 && size.height > 0)) continue
    const ratio = Math.min(4, Math.max(0.25, size.width / size.height))
    return ratio >= 1 ? { width: 1600, height: Math.round(1600 / ratio) } : { width: Math.round(1600 * ratio), height: 1600 }
  }
  return normalizeCanvas(fallback)
}
