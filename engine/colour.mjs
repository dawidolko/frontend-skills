/*
 * Colour maths for the contrast rule, the `contrast` command and the design review, with no dependency and nothing
 * from Node.js. It reads the colours people write by hand (hex, names, rgb, hsl, hwb, oklab and oklch) and works out
 * the WCAG 2 contrast ratio from relative luminance. A colour outside sRGB is clamped per channel, as an ordinary
 * display would show it, so its ratio is an approximation.
 * parseColour: { r, g, b, a } with channels from 0 to 1, or null when the text is not one fixed colour.
 * over: A colour with alpha painted on an opaque one.
 * contrast: The WCAG 2 ratio of a text colour on an opaque background, from 1 to 21.
 * toOklch, fromOklch: The same colour as lightness (0-1), chroma and hue, and back.
 * nearestPassing: The closest colour of the same hue that reaches a ratio on a background, as hex, or null. reach is
 * how far its lightness may move, from 0 to 1.
 */
const NAMED =
  'aliceblue:f0f8ff antiquewhite:faebd7 aqua:00ffff aquamarine:7fffd4 azure:f0ffff beige:f5f5dc bisque:ffe4c4 black:000000 blanchedalmond:ffebcd blue:0000ff blueviolet:8a2be2 brown:a52a2a burlywood:deb887 cadetblue:5f9ea0 chartreuse:7fff00 chocolate:d2691e coral:ff7f50 cornflowerblue:6495ed cornsilk:fff8dc crimson:dc143c cyan:00ffff darkblue:00008b darkcyan:008b8b darkgoldenrod:b8860b darkgray:a9a9a9 darkgreen:006400 darkgrey:a9a9a9 darkkhaki:bdb76b darkmagenta:8b008b darkolivegreen:556b2f darkorange:ff8c00 darkorchid:9932cc darkred:8b0000 darksalmon:e9967a darkseagreen:8fbc8f darkslateblue:483d8b darkslategray:2f4f4f darkslategrey:2f4f4f darkturquoise:00ced1 darkviolet:9400d3 deeppink:ff1493 deepskyblue:00bfff dimgray:696969 dimgrey:696969 dodgerblue:1e90ff firebrick:b22222 floralwhite:fffaf0 forestgreen:228b22 fuchsia:ff00ff gainsboro:dcdcdc ghostwhite:f8f8ff gold:ffd700 goldenrod:daa520 gray:808080 green:008000 greenyellow:adff2f grey:808080 honeydew:f0fff0 hotpink:ff69b4 indianred:cd5c5c indigo:4b0082 ivory:fffff0 khaki:f0e68c lavender:e6e6fa lavenderblush:fff0f5 lawngreen:7cfc00 lemonchiffon:fffacd lightblue:add8e6 lightcoral:f08080 lightcyan:e0ffff lightgoldenrodyellow:fafad2 lightgray:d3d3d3 lightgreen:90ee90 lightgrey:d3d3d3 lightpink:ffb6c1 lightsalmon:ffa07a lightseagreen:20b2aa lightskyblue:87cefa lightslategray:778899 lightslategrey:778899 lightsteelblue:b0c4de lightyellow:ffffe0 lime:00ff00 limegreen:32cd32 linen:faf0e6 magenta:ff00ff maroon:800000 mediumaquamarine:66cdaa mediumblue:0000cd mediumorchid:ba55d3 mediumpurple:9370db mediumseagreen:3cb371 mediumslateblue:7b68ee mediumspringgreen:00fa9a mediumturquoise:48d1cc mediumvioletred:c71585 midnightblue:191970 mintcream:f5fffa mistyrose:ffe4e1 moccasin:ffe4b5 navajowhite:ffdead navy:000080 oldlace:fdf5e6 olive:808000 olivedrab:6b8e23 orange:ffa500 orangered:ff4500 orchid:da70d6 palegoldenrod:eee8aa palegreen:98fb98 paleturquoise:afeeee palevioletred:db7093 papayawhip:ffefd5 peachpuff:ffdab9 peru:cd853f pink:ffc0cb plum:dda0dd powderblue:b0e0e6 purple:800080 rebeccapurple:663399 red:ff0000 rosybrown:bc8f8f royalblue:4169e1 saddlebrown:8b4513 salmon:fa8072 sandybrown:f4a460 seagreen:2e8b57 seashell:fff5ee sienna:a0522d silver:c0c0c0 skyblue:87ceeb slateblue:6a5acd slategray:708090 slategrey:708090 snow:fffafa springgreen:00ff7f steelblue:4682b4 tan:d2b48c teal:008080 thistle:d8bfd8 tomato:ff6347 turquoise:40e0d0 violet:ee82ee wheat:f5deb3 white:ffffff whitesmoke:f5f5f5 yellow:ffff00 yellowgreen:9acd32'
const NAMES = new Map(NAMED.split(' ').map((pair) => pair.split(':')))

const clamp = (n) => Math.min(1, Math.max(0, n))
const linear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
const encoded = (c) => (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055)

function fromHex(hex) {
  const h = hex.length < 6 ? [...hex].map((c) => c + c).join('') : hex
  const at = (i) => Number.parseInt(h.slice(i, i + 2), 16) / 255
  return { r: at(0), g: at(2), b: at(4), a: h.length === 8 ? at(6) : 1 }
}

function fromHue(h, w, black, a) {
  const channel = (n) => {
    const k = (n + h / 60) % 6
    return 1 - Math.max(0, Math.min(k, 4 - k, 1))
  }
  const scale = 1 - w - black
  return { r: channel(5) * scale + w, g: channel(3) * scale + w, b: channel(1) * scale + w, a }
}

function fromOklab(l, x, y, a = 1) {
  const L = (l + 0.3963377774 * x + 0.2158037573 * y) ** 3
  const M = (l - 0.1055613458 * x - 0.0638541728 * y) ** 3
  const S = (l - 0.0894841775 * x - 1.291485548 * y) ** 3
  const r = 4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S
  const g = -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S
  const b = -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S
  return { r: clamp(encoded(clamp(r))), g: clamp(encoded(clamp(g))), b: clamp(encoded(clamp(b))), a }
}

const number = (token, percentOf = 1) => {
  const m = /^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)(%|deg|turn|rad|grad)?$/i.exec(token || '')
  if (!m) return token === 'none' ? 0 : Number.NaN
  const n = Number(m[1])
  if (m[2] === '%') return (n / 100) * percentOf
  if (m[2] === 'turn') return n * 360
  if (m[2] === 'rad') return (n * 180) / Math.PI
  return m[2] === 'grad' ? n * 0.9 : n
}

export function fromOklch(l, c, h, a = 1) {
  const angle = (h * Math.PI) / 180
  return fromOklab(l, c * Math.cos(angle), c * Math.sin(angle), a)
}

export function parseColour(text) {
  const s = String(text).trim().toLowerCase()
  if (NAMES.has(s)) return fromHex(NAMES.get(s))
  if (/^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.test(s)) return fromHex(s.slice(1))
  const m = /^(rgba?|hsla?|hwb|oklab|oklch)\(([^()]*)\)$/.exec(s)
  if (!m) return null
  const [x, y, z, alpha = '1', ...rest] = m[2].split(/[\s,/]+/).filter(Boolean)
  const a = clamp(number(alpha))
  const colour = {
    rgb: () => ({ r: clamp(number(x, 255) / 255), g: clamp(number(y, 255) / 255), b: clamp(number(z, 255) / 255), a }),
    hsl: () => {
      const sat = clamp(/%$/.test(y) ? number(y) : number(y) / 100)
      const light = clamp(/%$/.test(z) ? number(z) : number(z) / 100)
      const v = light + sat * Math.min(light, 1 - light)
      return fromHue(((number(x) % 360) + 360) % 360, 2 * light - v, 1 - v, a)
    },
    hwb: () => {
      const [w, k] = [clamp(number(y)), clamp(number(z))]
      const sum = Math.max(1, w + k)
      return fromHue(((number(x) % 360) + 360) % 360, w / sum, k / sum, a)
    },
    oklab: () => fromOklab(clamp(number(x)), number(y, 0.4), number(z, 0.4), a),
    oklch: () => fromOklch(clamp(number(x)), number(y, 0.4), number(z), a)
  }[m[1].replace(/^(rgb|hsl)a$/, '$1')]()
  return rest.length || [colour.r, colour.g, colour.b, a].some(Number.isNaN) ? null : colour
}

export const toHex = ({ r, g, b }) =>
  `#${[r, g, b]
    .map((c) =>
      Math.round(clamp(c) * 255)
        .toString(16)
        .padStart(2, '0')
    )
    .join('')}`

export const over = (top, base) => ({
  r: top.r * top.a + base.r * (1 - top.a),
  g: top.g * top.a + base.g * (1 - top.a),
  b: top.b * top.a + base.b * (1 - top.a),
  a: 1
})

const luminance = ({ r, g, b }) => 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b)

export function contrast(text, background) {
  const [a, b] = [luminance(over(text, background)), luminance(background)]
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}

export function toOklch({ r, g, b }) {
  const [R, G, B] = [linear(r), linear(g), linear(b)]
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B)
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B)
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B)
  const x = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const y = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  return { l: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, c: Math.hypot(x, y), h: ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360 }
}

export function nearestPassing(text, background, ratio, reach = 1) {
  const { l, c, h } = toOklch(over(text, background))
  for (let step = 0; step <= 200 * reach; step++)
    for (const way of [-1, 1]) {
      const light = l + (way * step) / 200
      if (light < 0 || light > 1) continue
      const candidate = parseColour(toHex(fromOklch(light, c, h)))
      if (contrast(candidate, background) >= ratio) return toHex(candidate)
    }
  return null
}
