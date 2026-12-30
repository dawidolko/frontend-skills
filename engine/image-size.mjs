/*
 * The pixel size of a picture from the first bytes of its file: PNG, GIF, JPEG, WebP and SVG. Used by `audit --fix` to write
 * width and height. Works on a Uint8Array and imports nothing from Node.js. Returns { width, height } or null; an SVG without a
 * size of its own gives the size of its viewBox, because only the ratio matters to the layout.
 */
const ascii = (b, from, to) => String.fromCharCode(...b.subarray(from, to))
const be16 = (b, i) => (b[i] << 8) | b[i + 1]
const le16 = (b, i) => b[i] | (b[i + 1] << 8)
const le24 = (b, i) => b[i] | (b[i + 1] << 8) | (b[i + 2] << 16)
const be32 = (b, i) => be16(b, i) * 65536 + be16(b, i + 2)

function jpeg(b) {
  let i = 2
  while (i + 9 < b.length) {
    if (b[i] !== 0xff) return null
    const marker = b[i + 1]
    if (marker === 0xff) i++
    else if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) return { width: be16(b, i + 7), height: be16(b, i + 5) }
    else i += 2 + be16(b, i + 2)
  }
  return null
}

function rotated(b) {
  const at = ascii(b, 0, Math.min(b.length, 65536)).indexOf('Exif\0\0')
  if (at < 0) return false
  const t = at + 6
  const little = ascii(b, t, t + 2) === 'II'
  const u16 = (i) => (little ? le16(b, i) : be16(b, i))
  const start = t + (little ? le16(b, t + 4) : be32(b, t + 4))
  for (let n = 0; n < u16(start) && start + 14 + n * 12 < b.length; n++) if (u16(start + 2 + n * 12) === 0x0112) return u16(start + 10 + n * 12) >= 5
  return false
}

function webp(b) {
  const kind = ascii(b, 12, 16)
  if (kind === 'VP8X') return { width: le24(b, 24) + 1, height: le24(b, 27) + 1 }
  if (kind === 'VP8 ') return { width: le16(b, 26) & 0x3fff, height: le16(b, 28) & 0x3fff }
  if (kind !== 'VP8L') return null
  return { width: (le16(b, 21) & 0x3fff) + 1, height: (((b[22] >> 6) | (b[23] << 2) | (b[24] << 10)) & 0x3fff) + 1 }
}

function svg(b) {
  const tag = /<svg\b[^>]*>/i.exec(new TextDecoder().decode(b.subarray(0, 65536)))?.[0]
  if (!tag) return null
  const px = (name) => Number(new RegExp(`\\s${name}\\s*=\\s*["'](\\d+(?:\\.\\d+)?)(?:px)?["']`, 'i').exec(tag)?.[1])
  const box = /\sviewBox\s*=\s*["']\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(tag)
  const [width, height] = [px('width'), px('height')]
  if (width && height) return { width, height }
  return box ? { width: Number(box[1]), height: Number(box[2]) } : null
}

export function imageSize(b) {
  if (b.length < 30) return null
  let size = null
  if (b[0] === 0x89 && ascii(b, 1, 4) === 'PNG') size = { width: be32(b, 16), height: be32(b, 20) }
  else if (ascii(b, 0, 3) === 'GIF') size = { width: le16(b, 6), height: le16(b, 8) }
  else if (b[0] === 0xff && b[1] === 0xd8) {
    size = jpeg(b)
    if (size && rotated(b)) size = { width: size.height, height: size.width }
  } else if (ascii(b, 0, 4) === 'RIFF' && ascii(b, 8, 12) === 'WEBP') size = webp(b)
  else size = svg(b)
  if (!size) return null
  const [width, height] = [Math.round(size.width), Math.round(size.height)]
  return width > 0 && height > 0 && width < 65536 && height < 65536 ? { width, height } : null
}
