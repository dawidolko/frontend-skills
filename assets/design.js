/* frontend-skills 1.1.0, the design engine for the browser. MIT, https://github.com/dawidolko/frontend-skills */
(() => { 'use strict';
const m = [];
m[0] = (() => { const e = {};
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

function fromOklch(l, c, h, a = 1) {
  const angle = (h * Math.PI) / 180
  return fromOklab(l, c * Math.cos(angle), c * Math.sin(angle), a)
}

function parseColour(text) {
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

const toHex = ({ r, g, b }) =>
  `#${[r, g, b]
    .map((c) =>
      Math.round(clamp(c) * 255)
        .toString(16)
        .padStart(2, '0')
    )
    .join('')}`

const over = (top, base) => ({
  r: top.r * top.a + base.r * (1 - top.a),
  g: top.g * top.a + base.g * (1 - top.a),
  b: top.b * top.a + base.b * (1 - top.a),
  a: 1
})

const luminance = ({ r, g, b }) => 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b)

function contrast(text, background) {
  const [a, b] = [luminance(over(text, background)), luminance(background)]
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}

function toOklch({ r, g, b }) {
  const [R, G, B] = [linear(r), linear(g), linear(b)]
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B)
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B)
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B)
  const x = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const y = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  return { l: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, c: Math.hypot(x, y), h: ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360 }
}

function nearestPassing(text, background, ratio, reach = 1) {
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

return Object.assign(e, { fromOklch, parseColour, toHex, over, contrast, toOklch, nearestPassing }) })();
m[1] = (() => { const e = {};
const { contrast, fromOklch, parseColour, toHex, toOklch } = m[0];
const ROLES = {
  paper: 'The page.',
  surface: 'Cards, fields, menus and dialogs on the page.',
  sunken: 'Table heads, code, wells and skeletons.',
  ink: 'Text and headings.',
  muted: 'Secondary text, held to the same ratio as ink.',
  line: 'Decorative separators. Never the only sign of a control.',
  edge: 'Borders of fields and controls, 3:1.',
  accent: 'The main action, once per view.',
  'accent-hover': 'The main action under the pointer.',
  'on-accent': 'Text and icons on accent.',
  'accent-ink': 'Links and accent-coloured text on paper, surface and sunken.',
  soft: 'A quiet block in the accent hue: selected rows, tags, today.',
  'on-soft': 'Text on soft.',
  band: 'One large block per page: a header, a cover or a footer.',
  'on-band': 'Text on band.',
  'band-muted': 'Secondary text on band.',
  spark: 'The small second colour: one mark per view, never text.',
  'on-spark': 'Text on spark.',
  focus: 'The focus ring on paper and surface, 3:1.',
  'band-focus': 'The focus ring on band, 3:1.',
  success: 'Text and icons of success.',
  'success-soft': 'Background of a success message.',
  warning: 'Text and icons of a warning.',
  'warning-soft': 'Background of a warning.',
  danger: 'Text, icons and field borders of an error; the destructive action.',
  'danger-soft': 'Background of an error message.',
  'on-danger': 'Text on danger.',
  'data-1': 'Chart series 1.',
  'data-2': 'Chart series 2.',
  'data-3': 'Chart series 3.',
  'data-4': 'Chart series 4.',
  'data-5': 'Chart series 5.'
}

function pairs(level = 'AA') {
  const text = level === 'AAA' ? 7 : 4.5
  const on = (role, backs, min) => backs.map((back) => [role, back, min])
  return [
    ...on('ink', ['paper', 'surface', 'sunken'], 7),
    ...on('muted', ['paper', 'surface', 'sunken'], text),
    ...on('accent-ink', ['paper', 'surface', 'sunken'], text),
    ...on('edge', ['paper', 'surface'], 3),
    ...on('focus', ['paper', 'surface'], 3),
    ['on-accent', 'accent', text],
    ['on-accent', 'accent-hover', text],
    ['on-soft', 'soft', text],
    ['on-band', 'band', text],
    ['band-muted', 'band', 4.5],
    ['band-focus', 'band', 3],
    ['on-spark', 'spark', 4.5],
    ...['success', 'warning', 'danger'].flatMap((s) => on(s, ['paper', 'surface', `${s}-soft`], text)),
    ['on-danger', 'danger', text],
    ...[1, 2, 3, 4, 5].flatMap((n) => on(`data-${n}`, ['surface', 'paper'], 3))
  ]
}

const seed = (text) => {
  const [l, c, h] = text.split(' ').map(Number)
  return { l, c, h }
}
const round = (n, digits) => Number(n.toFixed(digits))
const written = ({ l, c, h }) => `oklch(${round(l, 3)} ${round(c, 3)} ${round(h, 1)})`
const paint = (colour) => parseColour(written(colour))

function inGamut({ l, c, h }) {
  const back = toOklch(fromOklch(l, c, h))
  return Math.abs(back.l - l) < 0.004 && Math.abs(back.c - c) < 0.006
}

function shown(colour) {
  const out = { ...colour, l: Math.min(1, Math.max(0, colour.l)) }
  while (out.c > 0 && !inGamut(out)) out.c = Math.max(0, out.c - 0.004)
  return out
}

const ratio = (a, b) => contrast(paint(a), paint(b))

function reach(colour, backs, min) {
  const light = backs.reduce((sum, b) => sum + b.l, 0) / backs.length
  const holds = (c) => backs.every((b) => ratio(c, b) >= min)
  for (const way of light > 0.62 ? [-1, 1] : [1, -1])
    for (let l = colour.l; l >= 0 && l <= 1; l += way * 0.005) {
      const next = shown({ ...colour, l })
      if (holds(next)) return next
    }
  const worst = (c) => Math.min(...backs.map((b) => ratio(c, b)))
  return [
    { l: 0, c: 0, h: 0 },
    { l: 1, c: 0, h: 0 }
  ].sort((x, y) => worst(y) - worst(x))[0]
}

function label(back, light, dark, min) {
  const best = [light, dark].map(shown).sort((a, b) => ratio(b, back) - ratio(a, back))
  const kind = [light, dark].map(shown).find((c) => ratio(c, back) >= Math.max(min, 5)) || best[0]
  return ratio(kind, back) >= min ? kind : reach(kind, [back], min)
}

const DATA_HUES = [0, 72, 145, 215, 290]

function theme({ paper, ink, accent, band, spark, dark, level }) {
  const text = level === 'AAA' ? 7 : 4.5
  const r = {}
  const deep = paper.l < 0.6
  const step = (n) => shown({ ...paper, l: paper.l + n })
  r.paper = shown(paper)
  if (deep) r.surface = shown({ ...paper, l: paper.l + 0.035, c: paper.c * 1.05 })
  else r.surface = paper.l > 0.985 ? r.paper : shown({ ...paper, l: Math.min(0.997, paper.l + (paper.l > 0.93 ? 0.025 : 0.055)), c: paper.c * 0.45 })
  r.sunken = deep ? shown({ ...paper, l: Math.max(0.1, paper.l - 0.03) }) : step(-0.028)
  const page = [r.paper, r.surface, r.sunken]
  r.ink = reach(ink, page, 7)
  r.muted = reach({ ...ink, l: deep ? 0.7 : 0.47, c: ink.c * 0.8 }, page, text)
  r.line = shown({ ...paper, l: paper.l + (deep ? 0.1 : -0.095), c: paper.c * 1.1 + 0.003, h: paper.c < 0.003 ? ink.h : paper.h })
  r.edge = reach({ ...ink, l: deep ? 0.55 : 0.62, c: ink.c * 0.6 }, [r.paper, r.surface], 3)
  r.accent = shown(accent)
  const light = { l: 0.99, c: Math.min(0.01, paper.c), h: paper.h }
  const night = { l: 0.17, c: Math.min(0.03, accent.c), h: accent.h }
  r['on-accent'] = label(r.accent, light, night, text)
  if (ratio(r['on-accent'], r.accent) < text) r.accent = reach(accent, [r['on-accent']], text)
  const way = r['on-accent'].l > r.accent.l ? -1 : 1
  r['accent-hover'] = shown({ ...r.accent, l: r.accent.l + way * (r.accent.l < 0.3 && way < 0 ? 0 : 0.05) })
  if (r['accent-hover'].l === r.accent.l) r['accent-hover'] = shown({ ...r.accent, l: r.accent.l + 0.08 })
  if (ratio(r['on-accent'], r['accent-hover']) < text) r['accent-hover'] = r.accent
  r['accent-ink'] = reach(accent, page, text)
  r.soft = shown({ l: deep ? paper.l + 0.09 : paper.l - 0.055, c: Math.min(0.06, Math.max(paper.c, accent.c * 0.35)), h: accent.c > 0.02 ? accent.h : paper.h })
  r['on-soft'] = reach({ ...accent, l: deep ? 0.93 : 0.3, c: accent.c * 0.6 }, [r.soft], text)
  r.band = shown(band)
  r['on-band'] = label(r.band, light, { ...ink, l: Math.min(ink.l, 0.26) }, Math.max(text, 4.5))
  const onBandDark = r['on-band'].l < r.band.l
  r['band-muted'] = reach({ ...r['on-band'], l: r['on-band'].l + (onBandDark ? 0.16 : -0.14), c: Math.min(0.04, band.c * 0.5), h: band.h }, [r.band], 4.5)
  r.spark = shown(spark)
  r['on-spark'] = label(r.spark, light, { l: 0.17, c: 0.02, h: spark.h }, 4.5)
  r.focus = reach(accent.c > 0.05 || !dark ? accent : spark, [r.paper, r.surface], 3)
  r['band-focus'] = r['on-band']
  for (const [name, hue, chroma] of [
    ['success', 150, 0.12],
    ['warning', 70, 0.11],
    ['danger', 27, 0.18]
  ]) {
    r[`${name}-soft`] = shown({ l: deep ? paper.l + 0.07 : 0.95, c: deep ? 0.045 : 0.035, h: hue })
    r[name] = reach({ l: deep ? 0.78 : 0.48, c: deep ? chroma * 0.75 : chroma, h: hue }, [r.paper, r.surface, r[`${name}-soft`]], text)
  }
  r['on-danger'] = label(r.danger, { l: 0.99, c: 0.005, h: 27 }, { l: 0.17, c: 0.03, h: 27 }, text)
  const base = accent.c > 0.04 ? accent.h : spark.h
  DATA_HUES.forEach((turn, i) => {
    const colour = i === 0 && accent.c > 0.04 ? accent : { l: (deep ? 0.78 : 0.55) + [0, 0.05, -0.06, 0.08, -0.02][i], c: 0.12, h: (base + turn) % 360 }
    r[`data-${i + 1}`] = reach(colour, [r.surface, r.paper], 3)
  })
  return Object.fromEntries(Object.keys(ROLES).map((role) => [role, written(r[role])]))
}

function resolvePalette(p, level = 'AA') {
  const [paper, ink, accent, band, spark] = p.light.map(seed)
  const [night, glow, block] = p.dark.map(seed)
  return {
    light: theme({ paper, ink, accent, band, spark, level }),
    dark: theme({
      paper: night,
      ink: { l: 0.955, c: Math.min(0.014, night.c), h: night.h },
      accent: glow,
      band: block,
      spark: { ...spark, l: Math.max(spark.l, 0.74), c: spark.c * 0.9 },
      dark: true,
      level
    })
  }
}

function measure(roles, level = 'AA') {
  return pairs(level).map(([text, back, min]) => ({ text, back, min, ratio: contrast(parseColour(roles[text]), parseColour(roles[back])) }))
}

function paletteFromBrand(text, name = 'Your colour') {
  const colour = parseColour(text)
  if (!colour) return null
  const { l, c, h } = toOklch(colour)
  const one = (L, C, H) => `${round(L, 3)} ${round(C, 3)} ${round(((H % 360) + 360) % 360, 1)}`
  const quiet = Math.min(0.02, c * 0.15)
  return {
    id: 'brand',
    name,
    page: 'plain',
    light: [
      one(0.985, Math.min(0.006, quiet), h),
      one(0.24, quiet * 1.5, h),
      one(l, c, h),
      one(Math.min(0.36, l), Math.min(0.1, c * 0.6), h),
      one(0.74, c < 0.03 ? 0.03 : 0.14, h + 165)
    ],
    dark: [one(0.195, quiet, h), one(Math.max(0.76, l), Math.min(0.14, c), h), one(0.3, Math.min(0.07, c * 0.5), h)],
    tags: '',
    fits: '',
    why: `Built around ${toHex(colour)}, the colour you already have.`,
    avoid: 'Changing the accent by eye: run the command again with the new colour instead.'
  }
}

const HUES = [
  [15, 'pink'],
  [38, 'red'],
  [68, 'orange'],
  [112, 'yellow'],
  [165, 'green'],
  [212, 'teal'],
  [278, 'blue'],
  [325, 'violet'],
  [361, 'pink']
]

function hueWord(text) {
  const { l, c, h } = seed(text)
  if (c < 0.03) return l < 0.35 ? 'black' : l > 0.93 ? 'white' : 'grey'
  if (l < 0.6 && c < 0.09 && h > 30 && h < 90) return 'brown'
  if (h < 32 && h > 10 && c > 0.1) return 'red'
  return HUES.find(([to]) => h < to)[1]
}

const supports = (p, level) => Object.values(resolvePalette(p, level)).every((roles) => measure(roles, level).every((m) => m.ratio >= m.min))

return Object.assign(e, { ROLES, pairs, resolvePalette, measure, paletteFromBrand, hueWord, supports }) })();
m[2] = (() => { const e = {};
const { ROLES } = m[1];
const lines = (list) => list.map((l) => `  ${l}`).join('\n')
const rem = (px) => `${Number((px / 16).toFixed(4))}rem`

function tokensCss(s) {
  const roles = (theme) => Object.entries(s.colours[theme]).map(([role, value]) => `--${role}: ${value};`)
  const { shape } = s.style
  const flip = s.scheme === 'dark' ? 'light' : 'dark'
  return `/* ${s.name}: design tokens written by frontend-skills design. Colours: ${s.palette.name}. Type: ${s.type.name}. Style: ${s.style.name}. */
:root {
  color-scheme: ${s.scheme};
${lines(roles(s.scheme))}

  --font-heading: ${s.fonts.heading};
  --font-body: ${s.fonts.body};
  --font-mono: ${s.fonts.mono};
  --weight-heading: ${s.type.heading.weight};
  --weight-bold: ${s.type.body.bold};
  --tracking-heading: ${s.type.heading.tracking}em;
${lines(s.size.steps.map((t) => `--text-${t.name}: ${t.css};`))}

${lines(s.space.map((x) => `--space-${x.name}: ${rem(x.px)};`))}
  --measure: 66ch;
  --scrim: rgb(0 0 0 / 55%);
  --radius: ${s.radius}px;
  --control: ${s.control}px;
  --control-small: ${s.controlSmall}px;
  --border: ${Math.min(2, shape.border)}px;
  --border-strong: ${Math.max(1, shape.border)}px;
  --target: ${rem(s.target)};
  --motion: 160ms;
}

@media (prefers-color-scheme: ${flip}) {
  :root:not([data-theme]) {
    color-scheme: ${flip};
${roles(flip)
  .map((l) => `    ${l}`)
  .join('\n')}
  }
}

:root[data-theme="${flip}"] {
  color-scheme: ${flip};
${lines(roles(flip))}
}
`
}

function themeCss(s) {
  return `/* ${s.name} for Tailwind CSS 4: import this after "tailwindcss", for example in app.css:
   @import "tailwindcss";
   @import "./tokens.css";
   @import "./theme.css";
   Then use bg-paper, text-ink, bg-accent text-on-accent, font-heading, text-display, rounded-block, p-(--space-4).
   dark: follows data-theme on <html>; without it the colours still follow the system. */
@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));

@theme inline reference {
${lines(Object.keys(ROLES).map((role) => `--color-${role}: var(--${role});`))}
  --font-heading: var(--font-heading);
  --font-sans: var(--font-body);
  --font-mono: var(--font-mono);
${lines(s.size.steps.filter((t) => t.name !== 'base').map((t) => `--text-${t.name}: var(--text-${t.name});`))}
  --radius-block: var(--radius);
  --radius-control: var(--control);
}
`
}

const CARD = {
  outline: '.card { background: var(--surface); border: var(--border-strong) solid var(--line); border-radius: var(--radius); padding: var(--space-5); }',
  rule: '.card { border-block-start: 2px solid var(--ink); padding-block: var(--space-4) var(--space-5); }',
  fill: '.card { background: var(--soft); color: var(--on-soft); border-radius: var(--radius); padding: var(--space-5); }\n.card .muted { color: inherit; }',
  lift: '.card { background: var(--surface); border-radius: var(--radius); padding: var(--space-5); box-shadow: 0 1px 2px rgb(0 0 0 / 12%), 0 6px 16px rgb(0 0 0 / 8%); }',
  tab: `.card { background: var(--surface); border: 1px solid var(--edge); border-radius: 0 var(--radius) var(--radius); padding: var(--space-5); margin-block-start: 2em; position: relative; }
.card-meta { position: absolute; inset-block-end: 100%; inset-inline-start: -1px; background: var(--surface); border: 1px solid var(--edge); border-block-end: 0; border-radius: var(--control-small) var(--control-small) 0 0; padding: var(--space-1) var(--space-3); }`,
  divided: '.card { border-inline-start: var(--border-strong) solid var(--ink); padding: 0 var(--space-4); }'
}

const TABLE = {
  rows: 'th, td { border-block-end: 1px solid var(--line); }\nthead th { border-block-end: 2px solid var(--ink); }',
  grid: 'th, td { border: 1px solid var(--line); }\nthead th { background: var(--sunken); }',
  zebra: 'tbody tr:nth-child(odd) { background: var(--sunken); }\nthead th { border-block-end: 3px solid var(--ink); }',
  ledger:
    'th, td { border-block-end: 1px solid var(--line); }\nthead th { border-block: 1px solid var(--ink); }\ntfoot td, tfoot th { border-block: 1px solid var(--ink); box-shadow: 0 3px 0 -1px var(--paper), 0 4px 0 -1px var(--ink); font-weight: var(--weight-bold); }'
}

const LABEL = {
  plain: '.label { font-size: var(--text-sm); font-weight: var(--weight-bold); }',
  caps: '.label { font-size: var(--text-xs); font-weight: var(--weight-bold); text-transform: uppercase; letter-spacing: 0.06em; }',
  mono: '.label { font-family: var(--font-mono); font-size: var(--text-sm); font-weight: 500; }'
}

function componentsCss(s) {
  const { shape } = s.style
  const { heading } = s.type
  const outline = shape.button === 'outline'
  const block = shape.button === 'block' || shape.shadow === 'hard'
  return `/* Components of ${s.name}. Every value is a token from tokens.css. */
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; background: var(--paper); color: var(--ink); font-family: var(--font-body); font-size: var(--text-base); font-weight: ${s.type.body.weight}; line-height: ${s.reading.size === 'large' ? 1.6 : s.scene.kind === 'app' ? 1.45 : 1.55}; text-wrap: pretty; }
h1, h2, h3 { font-family: var(--font-heading); font-weight: var(--weight-heading); letter-spacing: var(--tracking-heading);${heading.width ? ` font-stretch: ${heading.width}%;` : ''}${heading.upper ? ' text-transform: uppercase;' : ''} line-height: ${heading.upper ? 0.98 : 1.12}; text-wrap: balance; }
strong, b { font-weight: var(--weight-bold); }
a { color: var(--accent-ink); text-underline-offset: 0.18em; }
a:hover { text-decoration-thickness: 2px; }
:focus-visible { outline: 3px solid var(--focus); outline-offset: 2px; }
code, pre { font-family: var(--font-mono); }
.muted { color: var(--muted); }
.num { font-variant-numeric: tabular-nums; }
.figure { font-family: var(--font-heading); font-weight: var(--weight-heading); font-size: var(--text-3xl); line-height: 1; letter-spacing: var(--tracking-heading); font-variant-numeric: tabular-nums; margin: 0; }
${LABEL[shape.label]}
.visually-hidden { position: absolute; inline-size: 1px; block-size: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

.button { display: inline-flex; align-items: center; justify-content: center; gap: var(--space-2); min-block-size: var(--target); padding: var(--space-2) var(--space-5); border: ${outline || block ? '2px' : '1px'} solid ${block ? 'var(--ink)' : 'var(--accent)'}; border-radius: var(--control); background: var(--accent); color: var(--on-accent); font: inherit; font-weight: var(--weight-bold); line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background-color var(--motion), color var(--motion)${block ? ', translate var(--motion), box-shadow var(--motion)' : ''};${block ? ' box-shadow: 4px 4px 0 var(--ink);' : ''} }
.button:hover { background: var(--accent-hover); color: var(--on-accent); }
${block ? '.button:active { translate: 4px 4px; box-shadow: 0 0 0 var(--ink); }\n' : ''}.button-quiet { background: ${block ? 'var(--surface)' : 'transparent'}; color: var(--ink); border-color: ${block ? 'var(--ink)' : 'var(--edge)'}; }
.button-quiet:hover { background: var(--soft); color: var(--on-soft); }
.button-danger, .button-danger:hover { background: var(--danger); border-color: ${block ? 'var(--ink)' : 'var(--danger)'}; color: var(--on-danger); }
.button-danger:hover { text-decoration: underline; text-underline-offset: 0.2em; }
.actions { display: flex; flex-wrap: wrap; gap: var(--space-3); margin: 0; }

.tag { display: inline-block; padding: 0 var(--space-2); border-radius: var(--control-small); background: var(--soft); color: var(--on-soft); font-size: var(--text-sm); font-weight: var(--weight-bold); }
.tag-spark { background: var(--spark); color: var(--on-spark); }
.state { display: inline-flex; align-items: center; gap: var(--space-2); font-weight: var(--weight-bold); white-space: nowrap; }
.state::before { content: ""; flex: none; inline-size: 0.7em; block-size: 0.7em; background: currentColor; }
.state-ok { color: var(--success); }
.state-ok::before { border-radius: 50%; }
.state-wait { color: var(--warning); }
.state-wait::before { background: linear-gradient(currentColor 0 0) center / 100% 2px no-repeat; outline: 2px solid; outline-offset: -2px; }
.state-bad { color: var(--danger); }
.state-bad::before { clip-path: polygon(50% 0, 100% 100%, 0 100%); }
.state-now { color: var(--accent-ink); }
.state-now::before { clip-path: polygon(0 0, 100% 50%, 0 100%); }

${CARD[shape.card]}
${shape.shadow === 'hard' ? '.card { border-color: var(--ink); box-shadow: 5px 5px 0 var(--ink); }\n' : ''}.card h3 { font-size: var(--text-xl); margin: 0 0 var(--space-2); }
.card p { margin: 0; }
.card-meta { font-weight: var(--weight-bold); font-size: var(--text-sm); margin-block-end: var(--space-2); }

.scroll { position: relative; overflow-x: auto; }
table { inline-size: 100%; border-collapse: collapse; }
caption { text-align: start; font-weight: var(--weight-bold); padding-block-end: var(--space-3); }
th, td { padding: var(--space-3); text-align: start; vertical-align: top; }
thead th { font-size: var(--text-sm); font-weight: var(--weight-bold); vertical-align: bottom; }
th.num, td.num { text-align: end; white-space: nowrap; }
${TABLE[shape.table]}
tbody tr:hover { background: var(--soft); color: var(--on-soft); }
tbody tr:hover :is(.muted, .state) { color: inherit; }
tbody tr[aria-selected="true"] { background: var(--soft); color: var(--on-soft); }

.field { display: grid; gap: var(--space-1); margin: 0 0 var(--space-5); }
.field label { font-weight: var(--weight-bold); }
.hint { color: var(--muted); font-size: var(--text-sm); }
.input { inline-size: 100%; min-block-size: var(--target); padding: var(--space-2) var(--space-3); border: ${Math.max(1, Math.min(2, shape.border))}px solid var(--edge); border-radius: ${s.control > 100 ? 'var(--radius)' : 'var(--control)'}; background: ${shape.border >= 2 ? 'var(--surface)' : 'var(--surface)'}; color: var(--ink); font: inherit; }
textarea.input { min-block-size: 6.5em; resize: vertical; }
.input:hover { border-color: var(--ink); }
.input[aria-invalid="true"] { border-color: var(--danger); box-shadow: inset 0 0 0 1px var(--danger); }
.field-error { display: flex; gap: var(--space-2); margin: 0; color: var(--danger); font-weight: var(--weight-bold); }
.field-error::before { content: "!"; flex: none; display: grid; place-items: center; inline-size: 1.3em; block-size: 1.3em; margin-block-start: 0.12em; border-radius: 50%; background: var(--danger); color: var(--on-danger); font-size: 0.85em; }

.notice { padding: var(--space-4) var(--space-5); border-radius: var(--radius); background: var(--sunken); }
.notice > * { margin: 0 0 var(--space-3); }
.notice > :last-child { margin-block-end: 0; }
.notice h3 { font-size: var(--text-lg); }
.notice-danger { background: var(--danger-soft); border: 1px solid var(--danger); }
.notice-danger h3 { color: var(--danger); }
.notice-success { background: var(--success-soft); color: var(--success); font-weight: var(--weight-bold); }
.empty { padding: var(--space-6) var(--space-5); border: 1px dashed var(--edge); border-radius: var(--radius); }
.empty h3 { font-size: var(--text-xl); margin: 0 0 var(--space-2); }
.empty p { margin: 0 0 var(--space-4); max-inline-size: 42ch; }
.skeleton { display: grid; gap: var(--space-3); }
.skeleton span { block-size: 1em; background: var(--sunken); border-radius: var(--control-small); }
.skeleton span:nth-child(1) { inline-size: 55%; block-size: 1.6em; }
.skeleton span:nth-child(3) { inline-size: 82%; }
@media (prefers-reduced-motion: no-preference) { .skeleton span { animation: skeleton 1.4s ease-in-out infinite alternate; } }
@keyframes skeleton { to { opacity: 0.45; } }

.dialog { max-inline-size: min(30rem, calc(100vw - 2rem)); padding: var(--space-6); border: ${Math.max(shape.border >= 2 ? 2 : 0, 0)}px solid var(--ink); border-radius: var(--radius); background: var(--surface); color: var(--ink);${shape.shadow === 'hard' ? ' box-shadow: 6px 6px 0 var(--ink);' : ''} }
.dialog::backdrop { background: var(--scrim); }
.dialog h2 { font-size: var(--text-xl); margin: 0 0 var(--space-3); }
.dialog p { margin: 0 0 var(--space-5); }
.facts { margin: 0; }
.facts div { display: grid; grid-template-columns: minmax(7rem, 1fr) 2fr; gap: var(--space-4); padding-block: var(--space-2); border-block-end: 1px solid var(--line); }
.facts dt { color: var(--muted); }
.facts dd { margin: 0; font-weight: var(--weight-bold); }
@media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
`
}

return Object.assign(e, { tokensCss, themeCss, componentsCss }) })();
m[3] = (() => { const e = {};
const PRODUCTS = {
  health:
    'clinic doctor dentist dental hospital medical health patient therap physio pharmac vet veterinar nurse psycholog przychodni lekarz dentyst stomatolog szpital medycz zdrow pacjent terapi fizjo gabinet aptek weterynar psycholog ~booking ~appointment ~visit ~rezerwac ~wizyt',
  restaurant:
    'restaurant cafe coffee bakery bistro pizzeria pizza bar ~menu food ~kitchen catering brewery restaurac kawiarni piekarni jedzeni kuchni bistro browar kebab',
  stay: 'hotel hostel guesthouse cabin lodge apartment-rental holiday vacation travel ~trip ~tour camping stay hotelow nocleg pensjonat domek wakacj podroz wycieczk agroturyst kemping',
  property:
    'property real-estate estate realtor flat ~apartment ~house mortgage-broker developer-homes nieruchomos mieszkani ~dom osiedl deweloper ~rent ~wynaj',
  money:
    'bank finance financial budget invoice accounting insurance invest payment loan tax wallet expense ksiegow finans budzet faktur ubezpiecz podat kredyt wydatk portfel',
  language: 'language english spanish italian german french polish-course jezyk angielsk hiszpansk niemieck wlosk francusk ~speaking ~conversation',
  course:
    'course school learn education ~student teacher lesson tutor university ~training-platform quiz kurs szkol nauk edukac uczni ~student nauczyciel lekcj uczelni korepetyc',
  civic:
    'government council municipal city-hall public-service citizen permit ministry civic register-office urzad gmin miejsk obywatel wniosek ministerstw samorzad',
  cause: 'charity nonprofit non-profit ngo foundation volunteer donation fundrais shelter community fundacj stowarzyszeni wolontari darowizn zbiork schronisk',
  event: 'event conference festival concert meetup exhibition ~fair ~ticket wedding wydarzeni konferenc festiwal koncert wystaw targi bilet wesel',
  sport: 'sport gym fitness ~club running runner cycling football ~training workout league yoga silowni trening biegani pilk rower liga ~klub',
  media: 'music podcast radio film video streaming cinema band album label muzyk podcast radio film kino zespol plyt',
  editorial: 'magazine newspaper news blog journal article editorial publication magazyn gazet blog artykul redakc czasopism',
  portfolio: 'portfolio ~studio agency architect photographer designer freelancer personal-site artist ~studio agencj architekt fotograf projektant artyst',
  docs: 'documentation docs manual reference handbook knowledge-base wiki guide-for-developers dokumentac podrecznik instrukc baza-wiedzy',
  devtool:
    '~developer programmer tracing debugg profiler devtool ~api sdk cli terminal deploy monitoring log observability database hosting open-source programist narzedzi-dla-programist baza-danych',
  trading: 'trading stocks brokerage crypto investor-panel order-book ~trader gield akcji kryptowalut makler notowan',
  dashboard:
    'dashboard analytics ~metric ~report ~statistic insight kpi monitoring-panel pulpit analityk statystyk raport wskaznik ~panel ~sprzedaz ~sales ~kokpit',
  admin: 'admin back-office crm erp inventory internal-tool backoffice ~staff ticketing helpdesk hr magazyn-towar zaplecz panel-administ kadr zgloszeni',
  freight:
    'logistics freight shipping transport delivery courier warehouse fleet truck ~tracking spedyc logistyk transport dostaw kurier flot ciezarow przesylk ~dispatch',
  shop: 'shop store ecommerce e-commerce ~product cart fashion furniture jewel ceramic clothes sklep produkt koszyk mod mebl bizuter ceramik ubran',
  launch:
    'landing ~startup saas ~planning ~planner ~schedul ~shift ~rota ~planowani ~grafik ~app ~launch waitlist ~software ~tool ~platform ~mobile-app ~start-up ~aplikac ~oprogramowani ~platform premier'
}

const MOODS = {
  calm: 'calm quiet gentle soothing peaceful relaxed soft spokojn cich lagodn delikatn',
  bold: 'bold strong striking confident powerful odwazn mocn wyrazist',
  loud: 'loud shout energetic energy vibrant electric glosn energiczn',
  playful: 'playful fun funny whimsical quirky zabawn wesol figlarn',
  friendly: 'friendly approachable welcoming human kind przyjazn ludzk mil',
  serious: 'serious formal corporate professional sober powazn formaln profesjonaln',
  trust: 'trust trustworthy reliable safe secure honest zaufan wiarygodn bezpieczn uczciw',
  premium: 'premium luxur exclusive high-end luksus ekskluzyw',
  elegant: 'elegant refined sophisticated graceful chic eleganck wyrafinowan',
  minimal: 'minimal simple clean reduced plain minimalistyczn prost czyst',
  technical: 'technical engineered scientific tech= geek techniczn naukow inzyniersk',
  precise: 'precise exact accurate sharp swiss precyzyjn dokladn',
  dense: 'dense compact data-heavy information-rich gest zwart kompakt',
  natural: 'natural organic eco earthy green-minded nature botanical naturaln ekologiczn roslinn',
  industrial: 'industrial rugged workshop factory raw przemyslow surow warsztat',
  retro: 'retro vintage nostalgic old-school classic 70s 60s 90s klasyczn',
  young: 'young youthful modern-young trendy fresh-faced mlod mlodziezow',
  fresh: 'fresh light airy bright crisp swiez lekk jasn',
  warm: 'warm sunny ciepl sloneczn',
  cool: 'cool cold icy chlodn zimn',
  cosy: 'cosy cozy homely snug przytuln domow',
  handmade: 'handmade craft artisan crafted handcrafted rekodziel rzemiesln recznie',
  editorial: 'editorial literary bookish typographic literack typograficzn',
  festive: 'festive party celebration joyful swiateczn imprez radosn',
  fast: 'fast quick speedy dynamic szybk dynamiczn',
  readable: 'readable legible accessible large-text clear czyteln dostepn wyrazn'
}

const AUDIENCES = {
  older: ['older elderly senior pensioner retired 60+ 65+ grandparent starsz senior emeryt', { readable: 2, calm: 1, trust: 1 }],
  children: ['child children kid kids pupil preschool toddler dziec przedszkol maluch', { playful: 2, friendly: 1.5, readable: 1 }],
  teens: ['teen teenager gen-z nastolat', { young: 2, bold: 1 }],
  experts: [
    'expert engineer analyst specialist trader dispatcher operator ekspert inzynier analityk dyspozytor specjalist',
    { dense: 1.5, precise: 1.5, technical: 1 }
  ],
  lowvision: ['low-vision visually impaired blind slabowidz niewidom', { readable: 3 }],
  families: ['family families parent rodzin rodzic', { friendly: 1.5, warm: 1 }],
  everyone: ['everyone everybody citizens public general-public wszystk mieszkanc', { readable: 1.5, trust: 1 }]
}

const SELLS = ['sale', 'sell', 'buy', 'new build', 'development', 'developer', 'sprzeda', 'kup', 'zakup', 'dewelop']

const DEFAULT_MOODS = {
  health: ['calm', 'trust'],
  shop: ['friendly', 'fresh'],
  dashboard: ['precise', 'dense'],
  trading: ['precise', 'dense'],
  docs: ['readable', 'precise'],
  launch: ['fresh', 'bold'],
  stay: ['calm', 'natural'],
  editorial: ['editorial', 'serious'],
  admin: ['precise', 'dense'],
  portfolio: ['bold', 'minimal'],
  restaurant: ['warm', 'cosy'],
  course: ['friendly', 'readable'],
  language: ['friendly', 'fresh'],
  money: ['trust', 'precise'],
  cause: ['friendly', 'trust'],
  event: ['bold', 'festive'],
  civic: ['readable', 'trust'],
  freight: ['industrial', 'precise'],
  devtool: ['technical', 'precise'],
  property: ['trust', 'premium'],
  sale: ['trust', 'premium'],
  sport: ['fast', 'bold'],
  media: ['bold', 'editorial']
}

const COLOURS = {
  red: 'red crimson scarlet czerwon',
  orange: 'orange coral pomarancz koral',
  yellow: 'yellow gold golden mustard zolt zlot musztard',
  green: 'green olive mint zielon oliwk miet',
  teal: 'teal turquoise cyan aqua turkus morsk',
  blue: 'blue navy cobalt niebiesk granat blekit',
  violet: 'purple violet lilac lavender fiolet lawend',
  pink: 'pink rose magenta rozow',
  brown: 'brown beige brazow bezow',
  black: 'black monochrome czarn monochrom',
  white: 'white bial',
  grey: 'grey gray szar'
}

const OPPOSITE = {
  calm: 'loud fast festive',
  loud: 'calm minimal elegant',
  bold: 'calm',
  playful: 'serious premium',
  serious: 'playful festive loud',
  warm: 'cool technical',
  cool: 'warm cosy',
  minimal: 'loud festive dense',
  premium: 'loud playful',
  elegant: 'loud industrial',
  technical: 'handmade cosy',
  dense: 'minimal',
  retro: 'fresh',
  young: 'retro serious',
  natural: 'technical',
  cosy: 'technical cool'
}

const plain = (text) =>
  String(text)
    .toLowerCase()
    .replace(/ł/g, 'l')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

const NOT = new Set(['not', 'no', 'without', 'never', 'avoid', 'nie', 'bez', 'non'])
const SMALL = new Set(
  'a an the and or for of with in on to by at as is it that this very really more most we our their from i w z na dla do o oraz lub ze jest ma byc sie jako bardzo people person ludzi osob company firm firma firmy website site page web strona witryna'.split(
    ' '
  )
)
const SHORT = 4

const starts = (list) => list.split(' ').map((w) => ({ weak: w[0] === '~', whole: w.endsWith('='), text: w.replace(/^~|=$/g, '').replace(/-/g, ' ') }))
const means = (word, next, { text, whole }) => {
  if (text.includes(' ')) return `${word} ${next}`.startsWith(text)
  if (whole || text.length < SHORT) return word === text || word === `${text}s`
  return word.startsWith(text)
}

function readBrief(text) {
  const tokens = plain(text).match(/[a-z0-9+]+|[,;.]/g) || []
  const known = new Set()
  const spans = []
  let negated = false
  let whom = false
  for (const token of tokens) {
    if (/[,;.]/.test(token)) negated = whom = false
    else {
      if (NOT.has(token)) negated = true
      spans.push({ word: token, next: '', against: negated && !NOT.has(token), whom, index: spans.length })
      if (token === 'for' || token === 'dla') whom = true
      if (spans.length > 1) spans[spans.length - 2].next = token
    }
  }
  const find = (table, pick = (v) => v) => {
    const hits = []
    for (const s of spans)
      for (const [id, value] of Object.entries(table)) {
        const start = starts(pick(value)).find((one) => means(s.word, s.next, one))
        if (!start) continue
        hits.push({ id, ...s, weight: (start.weak ? 0.3 : 1) * (s.whom ? 0.4 : 1) })
        known.add(s.index)
      }
    return hits
  }
  const count = (hits) => {
    const totals = new Map()
    for (const hit of hits) totals.set(hit.id, (totals.get(hit.id) || 0) + hit.weight)
    return [...totals].sort((a, b) => b[1] - a[1]).map(([id]) => id)
  }
  const products = find(PRODUCTS)
  const moodHits = find(MOODS)
  const audience = count(find(AUDIENCES, (v) => v[0]).filter((a) => !a.against))
  const colourHits = find(COLOURS)
  const says = (...list) => spans.some((s) => !s.against && list.some((w) => means(s.word, s.next, { text: w })) && known.add(s.index))
  const refuses = (...list) => spans.some((s) => s.against && list.some((w) => means(s.word, s.next, { text: w })) && known.add(s.index))
  const first = count(products.filter((p) => !p.against))[0] || 'launch'
  const product = first === 'property' && says(...SELLS) ? 'sale' : first
  const moods = {}
  const add = (id, n) => {
    moods[id] = (moods[id] || 0) + n
  }
  const asked = count(moodHits.filter((m) => !m.against))
  for (const id of asked) add(id, 3)
  for (const a of audience) for (const [id, n] of Object.entries(AUDIENCES[a][1])) add(id, n)
  for (const id of DEFAULT_MOODS[product]) add(id, asked.length ? 0.6 : 1.5)
  const against = count(moodHits.filter((m) => m.against))
  for (const id of against) delete moods[id]
  const dark = says('dark', 'night', 'ciemn', 'nocn')
  const light = refuses('dark', 'ciemn') || says('daylight')
  for (const s of spans) if (NOT.has(s.word) || SMALL.has(s.word)) known.add(s.index)
  return {
    text: String(text).trim(),
    product,
    guessed: !products.some((p) => !p.against),
    moods,
    asked,
    against,
    audience,
    colours: count(colourHits.filter((c) => !c.against)),
    notColours: count(colourHits.filter((c) => c.against)),
    scheme: dark ? 'dark' : light ? 'light' : null,
    density: moods.dense >= 3 ? 'compact' : null,
    size: audience.includes('older') || audience.includes('lowvision') ? 'large' : audience.includes('children') ? 'medium' : null,
    unknown: spans.filter((s) => !known.has(s.index)).map((s) => s.word)
  }
}

function weigh(tags, reading) {
  const own = tags.split(' ').filter(Boolean)
  const matched = []
  let score = 0
  for (const [mood, weight] of Object.entries(reading.moods)) {
    if (own.includes(mood)) {
      score += weight
      matched.push(mood)
    }
    for (const other of (OPPOSITE[mood] || '').split(' ')) if (own.includes(other) && !reading.moods[other]) score -= weight * 0.7
  }
  for (const mood of reading.against) if (own.includes(mood)) score -= 4
  return { score, matched }
}

return Object.assign(e, { PRODUCTS, MOODS, readBrief, weigh }) })();
m[4] = (() => { const e = {};
const HTML = { '&': '&amp;', '<': '&lt;', '>': '&gt;' }
const esc = (text) => String(text).replace(/[&<>]/g, (c) => HTML[c])
const attr = (text) => esc(text).replace(/"/g, '&quot;')
const css = (text) => `'${String(text).replace(/[^\p{L}\p{N} _-]/gu, '')}'`
const slug = (text) =>
  String(text)
    .toLowerCase()
    .replace(/ł/g, 'l')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

return Object.assign(e, { esc, attr, css, slug }) })();
m[5] = (() => { const e = {};
const { attr } = m[4];
const crew = (page, alt, width = 720, height = 720) => ({ alt, width, height, by: 'Tom Crew', page: `https://unsplash.com/photos/${page}` })

const PHOTOS = {
  'bowls-wide': crew('04pszRu0g68', 'Six white stoneware bowls with a brown rim, stacked at an angle', 1600, 1024),
  bowls: crew('SITGdvztUdg', 'Five small white bowls in two stacks'),
  mugs: crew('vu0lyZYeseY', 'Two white mugs with a brown rim, one on top of the other'),
  bottles: crew('iUFS1GCpEbk', 'Three white bottles of different heights with a cut lip'),
  jars: crew('oiZAQvxTcYQ', 'Two grey jars, one with its lid leaning against it'),
  jugs: crew('NUUjVj4YQLA', 'Four straight jugs in dark brown clay'),
  sake: crew('NLcLjLNUJbY', 'A rough white bottle with two small cups'),
  shards: crew('yKmBMyxndsI', 'A pot that tore and folded in the kiln', 1100, 825),
  tools: {
    alt: 'A wall of old hand tools: saws, hammers, pliers and spanners',
    width: 1800,
    height: 1126,
    by: 'Lachlan Donald',
    page: 'https://unsplash.com/photos/YVT5aF2QM7M'
  },
  bicycle: {
    alt: 'Two hands loosen a bicycle hub with a long spanner',
    width: 800,
    height: 800,
    by: 'Anton Savinov',
    page: 'https://unsplash.com/photos/iVvQe_1dV3k'
  },
  phone: { alt: 'Hands over the open board of a phone', width: 800, height: 800, by: 'Clint Bustrillos', page: 'https://unsplash.com/photos/K7OUs6y_cm8' },
  plane: { alt: 'A wooden plane on a workbench', width: 800, height: 800, by: 'Brett Garwood', page: 'https://unsplash.com/photos/asZVvgMGshc' },
  cabin: {
    alt: 'A wooden room with a round stove, a kettle and a wall of windows',
    width: 1400,
    height: 1120,
    by: 'Hans',
    page: 'https://unsplash.com/photos/bQTVoJHrkO0'
  },
  willow: {
    alt: 'A small wooden house with a pointed roof among trees',
    width: 960,
    height: 720,
    by: 'Josh Hild',
    page: 'https://unsplash.com/photos/ZsuqlSxrjRk'
  },
  oak: {
    alt: 'A larger wooden house with a long balcony in the forest',
    width: 960,
    height: 720,
    by: 'Josh Hild',
    page: 'https://unsplash.com/photos/6kVGxIHriTA'
  },
  river: {
    alt: 'A red wooden house on the far bank of a wide river',
    width: 1600,
    height: 800,
    by: 'Payton Mcdonald',
    page: 'https://unsplash.com/photos/7_3N_oEchwU'
  },
  'evening-table': {
    alt: 'A restaurant in the evening, with a lamp on a white tablecloth',
    width: 1600,
    height: 900,
    by: 'Sara Abilova',
    page: 'https://unsplash.com/photos/LvtcWovGgq0'
  },
  dumplings: {
    alt: 'Dumplings dusted with flour on a wooden board',
    width: 900,
    height: 900,
    by: 'Elina Okolit',
    page: 'https://unsplash.com/photos/z_db0eVIxY4'
  },
  'dog-cover': {
    alt: 'A dark brindle dog with amber eyes looks up',
    width: 1600,
    height: 1000,
    by: 'Victor G',
    page: 'https://unsplash.com/photos/SvY5fye6vTQ'
  },
  'dog-terrier': { alt: 'A rough-haired white and tan terrier', width: 720, height: 720, by: 'Shutter Speed', page: 'https://unsplash.com/photos/2OzkeHwzHSg' },
  'dog-ginger': { alt: 'A ginger dog with a white chest', width: 720, height: 720, by: 'Nicolás Pinilla', page: 'https://unsplash.com/photos/DSzxLK8RapU' },
  'dog-black': { alt: 'A black dog with tan eyebrows', width: 720, height: 720, by: 'Nicolás Pinilla', page: 'https://unsplash.com/photos/h1hrvlih6Mk' },
  'room-green': {
    alt: 'An empty room with a tall window and its light on the floor',
    width: 1200,
    height: 1200,
    by: 'Marco Bianchetti',
    page: 'https://unsplash.com/photos/igasFeoEkzc'
  },
  'room-door': {
    alt: 'A window above a radiator, seen through an open door',
    width: 960,
    height: 720,
    by: 'Arnepi Stocker',
    page: 'https://unsplash.com/photos/xeM5576oOms'
  },
  'room-light': {
    alt: 'Sunlight falls through two old windows',
    width: 960,
    height: 720,
    by: 'Nathan Wright',
    page: 'https://unsplash.com/photos/r5MFG0AgUdY'
  },
  building: {
    alt: 'A dark low building with large windows under a cloudy sky',
    width: 1600,
    height: 900,
    by: 'Nate Watson',
    page: 'https://unsplash.com/photos/Ib_nblJ2Jis'
  },
  'arrow-blue': {
    alt: 'A white arrow painted on a blue brick wall',
    width: 1400,
    height: 875,
    by: 'Nick Fewings',
    page: 'https://unsplash.com/photos/zF_pTLx_Dkg'
  },
  map: { alt: 'A map with contour lines', width: 900, height: 900, by: 'Etienne Girardet', page: 'https://unsplash.com/photos/PtpRmtsh6A0' },
  'arrow-yellow': {
    alt: 'A white arrow in a black circle on a yellow wall',
    width: 900,
    height: 900,
    by: 'Ralph Hutter',
    page: 'https://unsplash.com/photos/k8-RkpzFd1g'
  },
  book: { alt: 'An open book with blank pages', width: 900, height: 900, by: 'Brando Makes Branding', page: 'https://unsplash.com/photos/PjhOkwN0ruY' },
  flood: {
    alt: 'A river out of its banks, with fields under water',
    width: 1600,
    height: 900,
    by: 'Mathis Mauprivez',
    page: 'https://unsplash.com/photos/Iw5CTXEx49M'
  },
  gauge: { alt: 'A water gauge in a brown river', width: 960, height: 720, by: 'Thế Hùng Nguyễn', page: 'https://unsplash.com/photos/h58sTCctAo4' },
  runner: {
    alt: 'A runner under a bridge at night, in orange light',
    width: 1600,
    height: 1000,
    by: 'Reza Madani',
    page: 'https://unsplash.com/photos/MvXPoP829x0'
  },
  lift: { alt: 'The buttons of a lift, from 1 to 5', width: 1400, height: 1000, by: 'Hudson Graves', page: 'https://unsplash.com/photos/5EDtBCHSPsc' },
  tape: { alt: 'A black cassette', width: 960, height: 720, by: 'Glen Carrie', page: 'https://unsplash.com/photos/DjjUuzwciSU' },
  bar: { alt: 'A man behind the bar of a small café', width: 1400, height: 1050, by: 'Gabriella Clare Marino', page: 'https://unsplash.com/photos/7WEv-v5gyq0' }
}

const photo = (id, url, { alt = PHOTOS[id].alt, lazy = true } = {}) =>
  `<img src="${attr(url(id))}" width="${PHOTOS[id].width}" height="${PHOTOS[id].height}" alt="${attr(alt)}"${lazy ? ' loading="lazy"' : ''} decoding="async">`

return Object.assign(e, { PHOTOS, photo }) })();
m[6] = (() => { const e = {};
const { photo } = m[5];
const { esc } = m[4];
const words = (scene, to = '#form') =>
  `<h1>${esc(scene.title)}</h1><p class="lead">${esc(scene.lead)}</p><p class="actions"><a class="button" href="${to}">${esc(scene.action)}</a> <a class="button button-quiet" href="#more">${esc(scene.second)}</a></p>`

const shot = (id, url, caption, name = 'shot') =>
  `<figure class="${name}">${photo(id, url)}${caption ? `<figcaption>${esc(caption)}</figcaption>` : ''}</figure>`

const NIGHT = (back) => `.night { background: ${back}; color: #fff; }
.night .lead { color: #e9e6e3; }
.night .button { background: #fff; color: #141210; border-color: #fff; box-shadow: none; }
.night .button-quiet { background: none; color: #fff; }
.night .button-quiet:hover { background: #fff; color: #141210; }
.night :focus-visible { outline-color: #fff; }
.night h1 { color: #fff; }`

const BASE = `.open h1 { margin: 0; font-size: min(var(--text-display), 5rem); line-height: 1.02; overflow-wrap: break-word; }
.open .lead { margin: var(--space-4) 0 var(--space-5); }
.open img, .more img { display: block; inline-size: 100%; block-size: 100%; object-fit: cover; }
.more { padding-block: var(--space-7); }
.more h2 { font-size: var(--text-2xl); margin: 0 0 var(--space-5); }
.open figure, .more figure { margin: 0; }`

const houses = [
  ['willow', 0],
  ['oak', 1]
]

const stay = {
  keeps: true,
  photos: ['cabin', 'river', 'willow', 'oak'],
  html: (
    { scene },
    url,
    parts
  ) => `<section class="open stay-open"><div class="stay-text">${words(scene)}</div>${photo('cabin', url, { lazy: false })}</section>
<section class="more wrap" id="more" aria-labelledby="houses-title"><h2 id="houses-title">${esc(scene.table.title)}</h2><ul class="houses">${houses
    .map(([id, i]) => {
      const [name, sleeps, stove, low, high] = scene.table.rows[i].map(esc)
      return `<li>${photo(id, url)}<h3>${name}</h3><p class="figure">${high}</p><p>A night in summer. ${low} in low season.</p><p class="muted">Sleeps ${sleeps}. Stove: ${stove.toLowerCase()}.</p></li>`
    })
    .join('')}</ul></section>
<section class="nights"><div class="wrap">${parts.signature}</div></section>
<div class="wide">${photo('river', url)}</div>
${parts.rows(['cards', 'form'])}`,
  css: () => `${BASE}
.stay-open { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr); }
.stay-text { align-self: center; padding: var(--space-7) var(--space-6) var(--space-7) max(var(--gutter), (100vw - 76rem) / 2); }
.stay-open img { block-size: clamp(22rem, 50vw, 44rem); }
.houses { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-6); }
.houses img { aspect-ratio: 4 / 3; block-size: auto; border-radius: var(--radius); margin-block-end: var(--space-4); }
.houses h3 { margin: 0; font-size: var(--text-xl); }
.houses p { margin: var(--space-1) 0 0; }
.houses .figure { font-size: var(--text-3xl); }
.nights { background: var(--sunken); padding-block: var(--space-7); }
.nights .stay { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: var(--space-6) var(--space-7); align-items: center; }
.wide img { display: block; inline-size: 100%; block-size: clamp(14rem, 38vw, 34rem); object-fit: cover; }
@media (max-width: 860px) { .stay-open, .nights .stay { grid-template-columns: minmax(0, 1fr); } .stay-text { padding: var(--space-6) var(--gutter); } .stay-open img { order: -1; block-size: 70vw; } }
@media (max-width: 640px) { .houses { grid-template-columns: minmax(0, 1fr); } }`
}

const restaurant = {
  keeps: true,
  photos: ['evening-table', 'dumplings'],
  html: (
    { scene },
    url,
    parts
  ) => `<section class="open dine night"><div class="dine-pic">${photo('evening-table', url, { lazy: false })}</div><div class="wrap">${words(scene)}</div></section>
<section class="more wrap carte" id="more" aria-label="Menu">${parts.signature}${shot('dumplings', url, 'Dumplings with buckwheat and mint, made every morning')}</section>
${parts.rows(['form+table', 'cards'])}`,
  css: () => `${BASE}
${NIGHT('#120b08')}
.dine .wrap { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: 0 var(--space-7); align-items: start; padding-block: var(--space-6) var(--space-7); }
.dine h1 { grid-row: span 2; }
.dine .lead { margin-block-start: 0; }
.dine .actions { margin: 0; }
.dine-pic img { block-size: clamp(16rem, 42vw, 38rem); object-position: 60% 60%; }
.carte { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: var(--space-7); align-items: start; }
.carte .menu { columns: auto; }
.carte .shot img { aspect-ratio: 4 / 5; border-radius: var(--radius); }
.shot figcaption { margin-block-start: var(--space-2); font-size: var(--text-sm); color: var(--muted); }
@media (max-width: 860px) { .dine .wrap, .carte { grid-template-columns: minmax(0, 1fr); } .dine .lead { margin-block-start: var(--space-4); } .carte .shot img { aspect-ratio: 4 / 3; } }`
}

const DOGS = ['dog-terrier', 'dog-ginger', 'dog-black']

const cause = {
  keeps: true,
  photos: ['dog-cover', ...DOGS],
  html: (
    { scene },
    url,
    parts
  ) => `<section class="open appeal night">${photo('dog-cover', url, { lazy: false })}<div class="wrap"><div>${words(scene)}</div></div></section>
<section class="more wrap gift" id="more" aria-label="Give"><div><h2>What is missing</h2><p>The dogs sleep in two rooms now, next to borrowed heaters. The new boiler is paid in parts: the sooner the rest is here, the sooner all rooms are warm.</p></div>${parts.signature}</section>
<section class="more wrap dogs" aria-labelledby="dogs-title"><h2 id="dogs-title">${esc(scene.cards.title)}</h2><ul>${scene.cards.items.map(([name, age, text], i) => `<li>${photo(DOGS[i], url)}<h3>${esc(name)}</h3><p><strong>${esc(age)}</strong></p><p>${esc(text)}</p></li>`).join('')}</ul></section>
${parts.rows(['table+form'])}`,
  css: () => `${BASE}
${NIGHT('#020101')}
.appeal { position: relative; display: grid; align-items: center; min-block-size: clamp(30rem, 52vw, 44rem); overflow: hidden; }
.appeal > img { position: absolute; inset: 0; object-position: 50% 30%; }
.appeal .wrap { position: relative; }
.appeal .wrap > div { max-inline-size: 32rem; padding-block: var(--space-7); }
.gift { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); gap: var(--space-7); align-items: start; }
.gift p { max-inline-size: 44ch; }
.dogs { padding-block-start: 0; }
.dogs ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-5); }
.dogs img { aspect-ratio: 4 / 5; block-size: auto; border-radius: var(--radius); margin-block-end: var(--space-4); }
.dogs h3 { margin: 0; font-size: var(--text-xl); }
.dogs p { margin: var(--space-1) 0 0; }
@media (max-width: 860px) { .appeal { min-block-size: 0; } .appeal > img { position: static; block-size: 62vw; object-position: 78% 20%; } .appeal .wrap > div { padding-block: var(--space-4) var(--space-6); } .gift { grid-template-columns: minmax(0, 1fr); gap: var(--space-5); } }
@media (max-width: 640px) { .dogs ul { grid-template-columns: minmax(0, 1fr); } .dogs img { aspect-ratio: 1; } }`
}

const FLAT = [
  ['Area', '58 m²'],
  ['Floor', '3 of 3, with a lift'],
  ['Kitchen', '11 m², with a window'],
  ['Bathroom', '5 m²'],
  ['Energy class', 'C, new windows in 2021'],
  ['Pets', 'yes'],
  ['Rent', '2,600 zł a month']
]

const property = {
  photos: ['room-green', 'room-door', 'room-light'],
  html: (
    { scene },
    url,
    parts
  ) => `<section class="open wrap flat"><div class="flat-pics">${shot('room-green', url, 'The hall, at eight in the morning')}${shot('room-door', url, 'Living room, 24 m²')}${shot('room-light', url, 'Bedroom, 14 m², before the painting')}</div>
<div class="flat-text"><div>${words(scene)}</div><dl class="facts" id="more">${FLAT.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div></section>
${parts.rows(['table+form', 'cards'])}`,
  css: () => `${BASE}
.flat { padding-block: var(--space-4) var(--space-7); }
.flat-pics { display: grid; grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr); gap: var(--space-4); }
.flat-pics figure { position: relative; overflow: hidden; border-radius: var(--radius); }
.flat-pics figure:first-child { grid-row: span 2; }
.flat-pics figure:first-child img { aspect-ratio: 5 / 4; object-position: 50% 78%; }
.flat-pics figure:not(:first-child) { min-block-size: 0; }
.flat-pics figure:not(:first-child) img { position: absolute; inset: 0; }
.flat-pics figcaption { position: absolute; inset: auto auto var(--space-3) var(--space-3); padding: var(--space-1) var(--space-3); background: #10140f; color: #fff; font-size: var(--text-sm); border-radius: var(--control-small); }
.flat-text { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: var(--space-7); align-items: start; margin-block-start: var(--space-6); }
.flat-text .facts { margin: 0; }
@media (max-width: 860px) { .flat-text { grid-template-columns: minmax(0, 1fr); gap: var(--space-5); } }
@media (max-width: 640px) { .flat-pics { grid-template-columns: minmax(0, 1fr); gap: var(--space-3); } .flat-pics figure:not(:first-child) img { position: static; aspect-ratio: 4 / 3; } }`
}

const sale = {
  keeps: true,
  photos: ['building'],
  html: ({ scene }, url, parts) => `<section class="open plot"><div class="wrap">${words(scene)}</div>${photo('building', url, { lazy: false })}</section>
<section class="more wrap" id="more" aria-labelledby="flats-title"><h2 id="flats-title">Which flats are free</h2>${parts.signature}</section>
${parts.rows(['cards', 'table+form'])}`,
  css: () => `${BASE}
.plot .wrap { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: 0 var(--space-7); padding-block: var(--space-7) var(--space-6); }
.plot h1 { grid-row: span 2; max-inline-size: 12ch; }
.plot .lead { margin-block-start: 0; }
.plot .actions { margin: 0; align-self: end; }
.plot > img { block-size: clamp(16rem, 46vw, 42rem); object-position: 50% 80%; }
@media (max-width: 860px) { .plot .wrap { grid-template-columns: minmax(0, 1fr); padding-block: var(--space-6); } .plot .lead { margin-block-start: var(--space-4); } }`
}

const WORKS = [
  ['arrow-blue', 'Signs for the bus station', 'Rzeszów, 2026'],
  ['book', 'Forty walks around the reservoir', 'Book, 192 pages, 2025'],
  ['arrow-yellow', 'Numbers for a hospital', 'Krosno, 2025'],
  ['map', 'A map without roads', 'Print, 70 × 100 cm, 2024']
]

const portfolio = {
  photos: WORKS.map(([id]) => id),
  html: (
    { scene },
    url,
    parts
  ) => `<section class="open wrap desk"><h1>${esc(scene.title)}</h1><p class="lead">${esc(scene.lead)} <a href="#form">${esc(scene.action)}</a></p></section>
<section class="wrap shown-work" id="more" aria-label="Work"><ul>${WORKS.map(([id, name, where], i) => `<li>${photo(id, url, { lazy: i > 0 })}<h2><a href="#main">${name}</a></h2><p class="muted">${where}</p></li>`).join('')}</ul></section>
${parts.rows(['cards', 'table', 'form'])}`,
  css: () => `${BASE}
.desk { padding-block: var(--space-7) var(--space-6); }
.desk h1 { max-inline-size: 20ch; }
.desk .lead { margin-block-end: 0; }
.shown-work { padding-block-end: var(--space-6); }
.shown-work ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-6) var(--space-5); }
.shown-work li:first-child { grid-column: 1 / -1; }
.shown-work img { display: block; inline-size: 100%; block-size: auto; aspect-ratio: 1; object-fit: cover; }
.shown-work li:first-child img { aspect-ratio: 2 / 1; }
.shown-work h2 { margin: var(--space-3) 0 0; font-size: var(--text-xl); }
.shown-work a { color: inherit; text-decoration: none; }
.shown-work a:hover { text-decoration: underline; }
.shown-work p { margin: var(--space-1) 0 0; }
@media (max-width: 640px) { .shown-work ul { grid-template-columns: minmax(0, 1fr); } .shown-work li:first-child img { aspect-ratio: 8 / 5; } }`
}

const editorial = {
  photos: ['flood', 'gauge'],
  html: ({ scene }, url, parts) => `<article class="open wrap story"><h1>${esc(scene.title)}</h1>
${shot('flood', url, 'The valley on Tuesday morning. The fields on the left are usually dry.')}
<div class="story-text"><p class="lead">${esc(scene.lead)}</p><div><p>At four in the morning the water stood one hand under the bridge in Bolestraszyce. Zofia Dec, who has kept the pump house for thirty years, saw it because the dog would not sleep.</p><p>“The machine knew,” she says. “It wrote to a desk where nobody sits.” The office moved in April. The address in the system did not.</p></div>${shot('gauge', url, 'The gauge worked all night.')}</div>
<p class="actions"><a class="button" href="#more">${esc(scene.action)}</a> <a class="button button-quiet" href="#main">${esc(scene.second)}</a></p></article>
<div id="more">${parts.rows(['cards', 'table+form'])}</div>`,
  css: () => `${BASE}
.story { padding-block: var(--space-6) var(--space-6); }
.story h1 { max-inline-size: 22ch; margin-block-end: var(--space-6); font-size: min(var(--text-display), 4.5rem); }
.story > .shot img { block-size: clamp(14rem, 44vw, 36rem); object-position: 50% 70%; }
.story figcaption { padding-block: var(--space-2); font-size: var(--text-sm); color: var(--muted); }
.story-text { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.6fr) minmax(0, 1fr); gap: var(--space-6); align-items: start; margin-block: var(--space-5); }
.story .lead { margin: 0; }
.story-text div p { margin: 0 0 var(--space-4); max-inline-size: 60ch; }
.story-text .shot img { aspect-ratio: 4 / 3; }
@media (max-width: 860px) { .story-text { grid-template-columns: minmax(0, 1fr); gap: var(--space-4); } }`
}

const sport = {
  keeps: true,
  photos: ['runner'],
  html: ({ scene }, url, parts) => `<section class="open run night">${photo('runner', url, { lazy: false })}<div class="wrap">${words(scene)}</div></section>
<section class="more wrap" id="more" aria-labelledby="week-title"><h2 id="week-title">Your week</h2>${parts.signature}</section>
${parts.rows(['cards', 'table+form'])}`,
  css: () => `${BASE}
${NIGHT('#0b0401')}
.run > img { block-size: clamp(16rem, 44vw, 40rem); object-position: 30% 75%; }
.run .wrap { display: grid; grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr); gap: 0 var(--space-7); padding-block: var(--space-4) var(--space-7); }
.run h1 { grid-row: span 2; }
.run .lead { margin-block-start: 0; }
.run .actions { margin: 0; }
@media (max-width: 860px) { .run .wrap { grid-template-columns: minmax(0, 1fr); } .run .lead { margin-block-start: var(--space-4); } }`
}

const media = {
  keeps: true,
  photos: ['lift', 'tape'],
  html: (
    { scene },
    url,
    parts
  ) => `<section class="open tale night"><div class="tale-text">${words(scene, '#more')}</div>${photo('lift', url, { lazy: false })}</section>
<section class="more wrap" id="more" aria-label="Episodes">${parts.signature}</section>
${parts.rows(['table+cards'])}
<section class="reel"><div class="wrap">${photo('tape', url)}<p>A wedding, a choir, a voice you do not want to forget. If you have no player, we do.</p></div></section>
${parts.rows(['form'])}`,
  css: () => `${BASE}
${NIGHT('#1a0c04')}
.tale { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); }
.tale-text { align-self: center; padding: var(--space-7) var(--space-6) var(--space-7) max(var(--gutter), (100vw - 76rem) / 2); }
.tale img { block-size: clamp(22rem, 48vw, 42rem); }
.reel { background: #fff; color: #141414; }
.reel .wrap { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: center; gap: var(--space-6); }
.reel img { display: block; inline-size: 100%; block-size: auto; }
.reel p { margin: 0; max-inline-size: 24ch; font: var(--weight-heading) var(--text-2xl)/1.2 var(--font-heading); letter-spacing: var(--tracking-heading); }
@media (max-width: 860px) { .tale { grid-template-columns: minmax(0, 1fr); } .tale-text { padding: var(--space-5) var(--gutter) var(--space-6); } .tale img { order: -1; block-size: 64vw; } }
@media (max-width: 640px) { .reel .wrap { grid-template-columns: minmax(0, 1fr); gap: 0; padding-block-end: var(--space-6); } }`
}

const language = {
  keeps: true,
  photos: ['bar'],
  html: (
    { scene },
    url,
    parts
  ) => `<section class="open wrap scene"><div class="scene-text">${words(scene)}</div><div class="scene-show">${photo('bar', url, { lazy: false })}${parts.signature}</div></section>
<div id="more">${parts.rows(['table', 'cards', 'form'])}</div>`,
  css: () => `${BASE}
.scene { padding-block: var(--space-6) var(--space-7); }
.scene-text { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: 0 var(--space-7); }
.scene-text h1 { grid-row: span 2; }
.scene-text .lead { margin-block-start: 0; }
.scene-text .actions { margin: 0; }
.scene-show { position: relative; margin-block-start: var(--space-6); }
.scene-show > img { block-size: clamp(30rem, 54vw, 42rem); border-radius: var(--radius); object-position: 30% 50%; }
.scene-show .talk { position: absolute; inset: auto auto var(--space-5) var(--space-5); inline-size: min(27rem, 100% - 2 * var(--space-5)); }
@media (max-width: 860px) { .scene-text { grid-template-columns: minmax(0, 1fr); } .scene-text .lead { margin-block-start: var(--space-4); } .scene-show > img { block-size: 62vw; } .scene-show .talk { position: static; inline-size: auto; margin-block-start: var(--space-4); } }`
}

const COVERS = { stay, restaurant, cause, property, sale, portfolio, editorial, sport, media, language }

return Object.assign(e, { COVERS }) })();
m[7] = (() => { const e = {};
const { COVERS } = m[6];
const { photo } = m[5];
const { esc } = m[4];
const GOODS = [
  ['bowls', 'Small bowl', '12 cm, white glaze', '59 zł'],
  ['mugs', 'Mug with a wide ear', '0.35 l, iron rim', '64 zł'],
  ['jars', 'Jar with a lid', '0.6 l, ash glaze', '128 zł'],
  ['bottles', 'Cut-lip bottle', '18, 24 and 30 cm', 'from 110 zł'],
  ['jugs', 'Dark clay jug', '1 l, glazed inside', '142 zł'],
  ['sake', 'Bottle and two cups', 'One of each was made', '236 zł']
]

const BASKET = [
  ['bowls', 'Small bowl', '2', '118 zł'],
  ['jugs', 'Dark clay jug', '1', '142 zł']
]

const shop = {
  photos: ['bowls-wide', 'shards', ...GOODS.map(([id]) => id)],
  html: ({ scene }, url) => `<section class="cover">${photo('bowls-wide', url, { lazy: false })}
<div class="wrap cover-text"><h1>${esc(scene.title)}</h1><div><p class="lead">${esc(scene.lead)}</p><p class="actions"><a class="button" href="#shelf">${esc(scene.action)}</a></p></div></div></section>
<section class="wrap shelf" id="shelf" aria-labelledby="shelf-title"><h2 id="shelf-title">On the shelf now</h2>
<ul>${GOODS.map(([id, name, about, price]) => `<li><a href="#main">${photo(id, url)}<span class="shelf-name">${name}</span></a><span class="shelf-price">${price}</span><span class="shelf-about">${about}</span></li>`).join('\n')}</ul></section>
<section class="seconds" aria-labelledby="seconds-title">${photo('shards', url)}
<div><h2 id="seconds-title">Not every pot survives the kiln</h2><p>This one we kept. Bowls that only came out with a crooked rim or a bubble in the glaze are on the seconds shelf, for 40% less. The mark is always in the picture.</p><p><a class="button button-quiet" href="#main">${esc(scene.second)}</a></p></div></section>
<div class="wrap order"><section aria-labelledby="basket-title"><h2 id="basket-title">${esc(scene.table.title)}</h2>
<ul class="basket">${BASKET.map(([id, name, count, price]) => `<li>${photo(id, url, { alt: '' })}<span><strong>${name}</strong><br><span class="muted">${count} ${count === '1' ? 'piece' : 'pieces'}</span></span><span class="num">${price}</span></li>`).join('')}</ul>
<dl class="sum"><div><dt>Delivery</dt><dd>0 zł</dd></div><div><dt>To pay, with tax</dt><dd>260 zł</dd></div></dl>
<p class="muted">${esc(scene.cards.items[0][1])}. ${esc(scene.cards.items[1][2])}</p></section>
<section id="form" aria-labelledby="form-title"><h2 id="form-title">${esc(scene.form.title)}</h2>@form</section></div>`,
  css: ({ style }) => `.cover img { display: block; inline-size: 100%; block-size: clamp(16rem, 36vw, 34rem); object-fit: cover; object-position: 60% 62%; }
.cover-text { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: var(--space-4) var(--space-7); align-items: start; padding-block: var(--space-6) var(--space-8); }
.cover h1 { margin: 0; max-inline-size: 12ch; font-size: var(--text-display); line-height: 1; }
.cover .lead { margin: 0 0 var(--space-5); }
.shelf { padding-block-end: var(--space-8); }
.shelf h2, .order h2 { font-size: var(--text-2xl); margin: 0 0 var(--space-5); }
.shelf ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-6) var(--space-4); }
.shelf li { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 0 var(--space-3); align-content: start; }
.shelf a { grid-column: 1 / -1; color: var(--ink); text-decoration: none; }
.shelf img { display: block; inline-size: 100%; block-size: auto; aspect-ratio: 1; object-fit: cover; border-radius: ${style.shape.radius > 12 ? 'var(--control)' : 'var(--radius)'}; }
.shelf-name { display: block; margin-block-start: var(--space-3); font-weight: var(--weight-bold); }
.shelf a:hover .shelf-name { text-decoration: underline; text-underline-offset: 0.2em; }
.shelf-about { grid-row: 2; color: var(--muted); font-size: var(--text-sm); }
.shelf-price { grid-row: 2; grid-column: 2; font-variant-numeric: tabular-nums; }
.seconds { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); background: #22201f; color: #f4f1ee; }
.seconds img { display: block; inline-size: 100%; block-size: 100%; min-block-size: 26rem; object-fit: cover; }
.seconds > div { align-self: center; padding: var(--space-7) max(var(--gutter), (100vw - 76rem) / 2) var(--space-7) var(--space-7); }
.seconds h2 { font-size: var(--text-3xl); margin: 0 0 var(--space-4); color: inherit; text-wrap: balance; }
.seconds p { margin: 0 0 var(--space-5); max-inline-size: 44ch; }
.seconds .button { background: none; color: inherit; border-color: currentColor; }
.seconds .button:hover { background: #f4f1ee; color: #22201f; }
.seconds :focus-visible { outline-color: #f4f1ee; }
.order { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: var(--space-7) var(--space-8); padding-block: var(--space-8); align-items: start; }
.basket { list-style: none; margin: 0; padding: 0; }
.basket li { display: grid; grid-template-columns: 5rem minmax(0, 1fr) auto; gap: var(--space-4); align-items: center; padding-block: var(--space-3); border-block-end: 1px solid var(--line); }
.basket img { display: block; inline-size: 5rem; block-size: 5rem; object-fit: cover; border-radius: var(--control-small); }
.sum { margin: var(--space-4) 0; display: grid; gap: var(--space-2); }
.sum div { display: flex; justify-content: space-between; }
.sum dd { margin: 0; font-variant-numeric: tabular-nums; }
.sum div:last-child { font-weight: var(--weight-bold); font-size: var(--text-lg); }
@media (max-width: 860px) { .cover-text, .seconds, .order { grid-template-columns: minmax(0, 1fr); } .seconds img { min-block-size: 0; aspect-ratio: 4 / 3; } .seconds > div { padding: var(--space-6) var(--gutter); } .cover-text { padding-block: var(--space-5) var(--space-6); } }
@media (max-width: 640px) { .shelf ul { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-5) var(--space-3); } .shelf li { grid-template-columns: minmax(0, 1fr); } .shelf-price, .shelf-about { grid-column: 1; grid-row: auto; } }`
}

const TALKS = [
  ['10:00', 'Why chairs break', 'Lena Brzoza', 'Hall'],
  ['11:00', 'Bricks, by hand', 'Marek Pych', 'Yard'],
  ['12:00', 'Forty years of one bridge', 'Tomasz Gil', 'Hall'],
  ['13:00', 'Dinner at the long table', '', 'Tracks'],
  ['14:30', 'What the mender knows', 'Three repairers, one hour', 'Hall'],
  ['16:00', 'Paint that lasts', 'Ida Lem', 'Yard']
]

const SHOPS = [
  ['bicycle', 'True a wheel', 'Friday 14:00', '6 places left'],
  ['phone', 'Open a phone', 'Saturday 10:00', '2 places left'],
  ['plane', 'Sharpen a plane', 'Sunday 11:00', '11 places left']
]

const event = {
  photos: ['tools', ...SHOPS.map(([id]) => id)],
  html: ({ scene }, url) => `<section class="bill"><div class="wrap"><h1>${esc(scene.title)}</h1>
<div class="bill-more"><p class="lead">${esc(scene.lead)}</p><p class="actions"><a class="button" href="#form">${esc(scene.action)}</a> <a class="button button-quiet" href="#day">${esc(scene.second)}</a></p></div></div>
<div class="print">${photo('tools', url, { lazy: false })}</div></section>
<section class="wrap day" id="day" aria-labelledby="day-title"><div class="day-head"><h2 id="day-title">Friday 14 May</h2><ul><li><a href="#day" aria-current="true">Friday</a></li><li><a href="#day">Saturday</a></li><li><a href="#day">Sunday</a></li></ul></div>
<ol>${TALKS.map(([time, title, who, room]) => `<li><span class="day-time">${time}</span><h3>${title}</h3><span>${who}</span><span class="day-room">${room}</span></li>`).join('\n')}</ol></section>
<section class="wrap hands" aria-labelledby="hands-title"><h2 id="hands-title">${esc(scene.cards.title)}</h2>
<ul>${SHOPS.map(([id, title, time, left]) => `<li><div class="print">${photo(id, url)}</div><h3><a href="#main">${title}</a></h3><p>${time}<br>${left}</p></li>`).join('\n')}</ul></section>
<section class="gate" id="form" aria-labelledby="gate-title"><div class="wrap"><h2 id="gate-title">${esc(scene.table.title)}</h2>
<form novalidate><fieldset><legend class="visually-hidden">Which ticket?</legend>${scene.table.rows
    .map(
      ([name, what, price, after], i) =>
        `<label><input type="radio" name="ticket" value="${i}"${i ? '' : ' checked'}><span class="gate-name">${esc(name)}</span><span class="gate-what">${esc(what)}</span><span class="gate-price">${esc(price)}</span><span class="gate-after">${price === after ? 'the same price in May' : `${esc(after)} after 31 March`}</span></label>`
    )
    .join('\n')}</fieldset>
<p class="gate-go"><button type="submit" class="button">${esc(scene.form.submit)}</button><span>${esc(scene.form.note)}</span></p></form></div></section>`,
  css: ({ hex, palette }) => `.bill .wrap { padding-block: var(--space-6) var(--space-6); }
.bill h1 { margin: 0; font-size: clamp(3.25rem, 11.5vw, 10rem); line-height: 0.92; }
.bill-more { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: var(--space-4) var(--space-7); align-items: end; margin-block-start: var(--space-6); }
.bill .lead { margin: 0; max-inline-size: 40ch; }
.bill .actions { margin: 0; }
.print { background: ${palette.page === 'coloured' ? hex.light.paper : hex.light.soft}; overflow: hidden; }
.print img { display: block; inline-size: 100%; block-size: 100%; object-fit: cover; mix-blend-mode: multiply; }
.bill .print img { block-size: clamp(16rem, 42vw, 40rem); object-position: 50% 60%; }
.day { padding-block: var(--space-8) var(--space-7); }
.day-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: var(--space-3) var(--space-6); margin-block-end: var(--space-5); }
.day h2, .hands h2, .gate h2 { font-size: var(--text-3xl); margin: 0; }
.day ul, .day ol, .hands ul { list-style: none; margin: 0; padding: 0; }
.day ul { display: flex; gap: var(--space-5); }
.day ul a { display: flex; align-items: center; min-block-size: var(--target); color: inherit; text-decoration: none; }
.day ul a:hover, .day ul a[aria-current] { text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 0.35em; }
.day ol li { display: grid; grid-template-columns: 6.5rem minmax(0, 1.5fr) minmax(0, 1fr) 5rem; gap: var(--space-4); align-items: baseline; padding-block: var(--space-4); border-block-start: var(--border-strong) solid var(--ink); }
.day ol li:last-child { border-block-end: var(--border-strong) solid var(--ink); }
.day h3 { margin: 0; font-size: var(--text-xl); line-height: 1.15; }
.day-time { font-size: var(--text-xl); font-variant-numeric: tabular-nums; }
.day-room { text-align: end; }
.hands { padding-block: 0 var(--space-8); }
.hands ul { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-5); margin-block-start: var(--space-5); }
.hands .print { aspect-ratio: 4 / 5; border-radius: var(--radius); }
.hands h3 { margin: var(--space-4) 0 var(--space-1); font-size: var(--text-xl); line-height: 1.15; }
.hands h3 a { color: inherit; text-decoration: none; }
.hands h3 a:hover { text-decoration: underline; }
.hands p { margin: 0; }
.gate { --gate: #15140f; --gate-text: ${palette.page === 'coloured' ? hex.light.paper : '#fff'}; background: var(--gate); color: var(--gate-text); padding-block: var(--space-8); }
.gate h2 { color: inherit; margin-block-end: var(--space-5); }
.gate fieldset { border: 0; margin: 0; padding: 0; }
.gate label { display: grid; grid-template-columns: 2rem minmax(0, 1fr) minmax(0, 1.4fr) 15rem; gap: 0 var(--space-4); align-items: center; padding-block: var(--space-4); border-block-start: 1px solid color-mix(in srgb, currentColor 45%, transparent); cursor: pointer; }
.gate input { inline-size: 1.5rem; block-size: 1.5rem; margin: 0; accent-color: var(--gate-text); grid-row: span 2; }
.gate-name { font: var(--weight-heading) var(--text-xl)/1.15 var(--font-heading); grid-row: span 2; }
.gate-what { grid-row: span 2; }
.gate-price { font: var(--weight-heading) var(--text-3xl)/1 var(--font-heading); text-align: end; }
.gate-after { text-align: end; font-size: var(--text-sm); }
.gate-go { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-3) var(--space-5); margin: var(--space-5) 0 0; }
.gate .button { background: var(--gate-text); color: var(--gate); border-color: var(--gate-text); box-shadow: none; }
.gate :focus-visible { outline-color: var(--gate-text); }
.gate + *, .foot { border-block-start: 1px solid color-mix(in srgb, currentColor 30%, transparent); }
@media (max-width: 860px) { .bill-more { grid-template-columns: minmax(0, 1fr); } .day ol li { grid-template-columns: 4.5rem minmax(0, 1fr); gap: 0 var(--space-3); } .day ol li > span:nth-of-type(n + 2) { grid-column: 2; text-align: start; } .gate label { grid-template-columns: 2rem minmax(0, 1fr) auto; gap: var(--space-1) var(--space-3); } .gate input { grid-area: 1 / 1; } .gate-name { grid-area: 1 / 2; } .gate-price { grid-area: 1 / 3; font-size: var(--text-2xl); } .gate-what { grid-area: 2 / 2 / auto / span 2; } .gate-after { grid-area: 3 / 2 / auto / span 2; text-align: start; } }
@media (max-width: 640px) { .hands ul { grid-template-columns: minmax(0, 1fr); } .hands .print { aspect-ratio: 4 / 3; } }`
}

const PAGES = { shop, event, ...COVERS }

return Object.assign(e, { PAGES }) })();
m[8] = (() => { const e = {};
const t = (id, name, state, says, good, bad, why) => ({ id, name, state, says, good, bad, why })

const COPY = [
  t(
    'empty-first',
    'Nothing yet',
    'empty',
    ['What will be here', 'How to make the first one'],
    'Your visits will appear here. Book the first one.',
    'No data',
    'A first empty screen is an invitation, not a result.'
  ),
  t(
    'empty-search',
    'Nothing found',
    'empty',
    ['What was searched', 'What can be changed', 'A way back'],
    'No lamps under 40 zł. Remove the price filter or see all lamps.',
    'Oops! Nothing here.',
    'The filter that causes it is the fastest fix.'
  ),
  t(
    'empty-done',
    'All done',
    'empty',
    ['That it is finished', 'When something new comes'],
    'No open requests. New ones arrive here by themselves.',
    'You have no items.',
    'An empty work list is a success and should read like one.'
  ),
  t(
    'empty-no-access',
    'Not allowed',
    'empty',
    ['What is behind it', 'Who can open it'],
    'Only the owner sees invoices. Ask Marta for access.',
    '403',
    'People can act when they know whom to ask.'
  ),
  t(
    'error-field-missing',
    'Field left empty',
    'error',
    ['What to enter'],
    'Enter your date of birth',
    'This field is required',
    'The label may be off screen; the message must stand alone.'
  ),
  t(
    'error-field-format',
    'Wrong format',
    'error',
    ['What is expected', 'An example'],
    'Enter the postcode as 5 digits, like 35-001',
    'Invalid format',
    'An example is shorter than a rule.'
  ),
  t(
    'error-field-range',
    'Out of range',
    'error',
    ['The limit', 'What to do outside it'],
    'Up to 8 guests online. For more, call 17 000 00 00.',
    'Value too high',
    'The limit is news to the reader; the way around it is the help.'
  ),
  t(
    'error-summary',
    'Several errors',
    'error',
    ['How many', 'A link to each field'],
    'Two answers need a change: Date of visit, Phone number',
    'Please correct the errors below',
    'With zoom, only one field is in view.'
  ),
  t(
    'error-ours',
    'Our fault',
    'error',
    ['What did not happen', 'What is kept', 'What to do'],
    'The order was not sent. Your basket is kept. Try again in a minute.',
    'Something went wrong',
    'The first worry is: did it go through, did I lose it?'
  ),
  t(
    'error-offline',
    'No connection',
    'error',
    ['The state', 'What still works', 'What happens later'],
    'You are offline. You can go on writing; we save when the connection is back.',
    'Network error',
    'It tells whether to stop.'
  ),
  t(
    'error-not-found',
    'Page is gone',
    'error',
    ['That the address leads nowhere', 'Likely places'],
    'There is no page at this address. It may have moved: try the timetable or search.',
    '404! Lost in space?',
    'A joke does not help anyone find a thing.'
  ),
  t(
    'error-payment',
    'Payment refused',
    'error',
    ['No money was taken', 'Why, if known', 'Another way'],
    'The bank refused the payment. Nothing was charged. Try another card or pay by transfer.',
    'Transaction failed (code 05)',
    'Fear of paying twice stops the second try.'
  ),
  t(
    'loading-short',
    'Short wait',
    'loading',
    ['What is being fetched'],
    'Loading free times',
    'Please wait...',
    'Named work feels shorter and is read out sensibly.'
  ),
  t(
    'loading-long',
    'Long wait',
    'loading',
    ['What happens', 'How long', 'Whether one may leave'],
    'Making the report, about 2 minutes. You can close this page; we send it by email.',
    'Processing...',
    'Permission to leave is the most useful part.'
  ),
  t(
    'success-done',
    'It worked',
    'success',
    ['What happened', 'What comes next'],
    'Visit booked for Tuesday, 14:30. We sent the address to your email.',
    'Success!',
    'The fact is the confirmation.'
  ),
  t(
    'success-undo',
    'Done, with a way back',
    'success',
    ['What was done', 'Undo'],
    'Invoice archived. Undo',
    'Are you sure you want to archive?',
    'Undo costs one press in the rare case; a question costs one every time.'
  ),
  t(
    'confirm-delete',
    'Deleting',
    'dialog',
    ['What disappears', 'Whether it can come back', 'Buttons with verbs'],
    'Delete 3 photos? They cannot be restored. [Delete photos] [Keep them]',
    'Are you sure? [Yes] [No]',
    'The buttons make sense without the question.'
  ),
  t(
    'confirm-cost',
    'It will cost',
    'dialog',
    ['The sum', 'When it is charged', 'How to stop'],
    'Pay 48 zł now and every month. Cancel any time in Settings.',
    'Continue to unlock Premium',
    'A price in the button prevents disputes.'
  ),
  t(
    'confirm-leave',
    'Leaving with changes',
    'dialog',
    ['What would be lost', 'Save first'],
    'Your description is not saved. [Save and leave] [Leave without saving]',
    'Changes you made may not be saved.',
    'The better choice is one of the buttons.'
  ),
  t('button-action', 'Button', 'control', ['A verb', 'Its object'], 'Book visit', 'Submit', 'It is read without the text around it.'),
  t(
    'button-cancel',
    'Way out',
    'control',
    ['What is kept'],
    'Keep appointment',
    'Cancel (in a window about cancelling)',
    '"Cancel" next to "Cancel appointment" is a riddle.'
  ),
  t(
    'link-purpose',
    'Link',
    'control',
    ['What is behind it'],
    'See the opening hours in Rzeszów',
    'Click here',
    'Screen readers list links without their sentences.'
  ),
  t('label-field', 'Field label', 'form', ['The thing, as a noun'], 'Email', 'Please type in your e-mail address below', 'Labels are scanned, not read.'),
  t('hint-why', 'Why we ask', 'form', ['The use of the answer'], 'Phone: only if the doctor is late', 'Phone*', 'People give data when the reason is clear.'),
  t(
    'hint-optional',
    'Optional',
    'form',
    ['The word'],
    'Message (optional)',
    'Fields with * are required',
    'Mark the smaller group; most fields should be needed anyway.'
  ),
  t(
    'consent',
    'Consent',
    'form',
    ['What is sent', 'How often', 'How to stop'],
    'Send me new dates, at most once a month. A link in each email ends it.',
    'I agree to receive marketing communication',
    'Consent to something unclear is no consent.'
  ),
  t(
    'status-late',
    'Bad news',
    'status',
    ['The new fact', 'The reason if known', 'What the reader can do'],
    'Now arriving Thursday, not Wednesday: the ferry did not run. You can change the address.',
    'Your parcel is experiencing delays',
    'The new date is the news.'
  ),
  t('status-time', 'How fresh', 'status', ['When it was measured'], 'Updated at 14:05', 'Live', 'A time can be checked, "live" cannot.'),
  t(
    'notice-change',
    'Something changed',
    'notice',
    ['What is different', 'Since when', 'What to do'],
    'From 1 March visits start 15 minutes earlier. Your booked times stay.',
    'We have updated our service to serve you better',
    'The reader wants to know if it touches them.'
  ),
  t(
    'heading-page',
    'Heading of a page',
    'page',
    ['What can be done here', 'For whom or where'],
    'Book a visit in Rzeszów',
    'Welcome to our website',
    'A heading is an answer to "am I in the right place?".'
  ),
  t(
    'price',
    'Price',
    'page',
    ['Sum with tax', 'Per what', 'What is extra'],
    '320 zł per night for two, breakfast 35 zł',
    'From only 199!',
    'A price that never happens costs trust.'
  ),
  t(
    'people',
    'Numbers of people',
    'page',
    ['The figure', 'What it counts', 'The date'],
    '412 members, March 2026',
    'Trusted by thousands',
    'A claim without a source is decoration.'
  )
]

return Object.assign(e, { COPY }) })();
m[9] = (() => { const e = {};
const FONTS = {
  Alegreya: { kind: 'serif', axes: 'wght 400..900' },
  'Alegreya Sans': { kind: 'humanist', axes: '400 500 700 800' },
  Andika: { kind: 'humanist', axes: '400 700', note: 'Drawn for people who learn to read.' },
  Archivo: { kind: 'grotesque', axes: 'wdth 62..125, wght 100..900' },
  Asap: { kind: 'grotesque', axes: 'wdth 75..125, wght 100..900' },
  'Atkinson Hyperlegible Mono': { kind: 'mono', axes: 'wght 200..800' },
  'Atkinson Hyperlegible Next': { kind: 'humanist', axes: 'wght 200..800', note: 'Made by the Braille Institute for readers with low vision.' },
  'Baloo 2': { kind: 'rounded', axes: 'wght 400..800' },
  Barlow: { kind: 'grotesque', axes: '400 500 600 700' },
  'Barlow Condensed': { kind: 'condensed', axes: '500 600 700' },
  Besley: { kind: 'slab', axes: 'wght 400..900' },
  'Big Shoulders': { kind: 'condensed', axes: 'opsz 10..72, wght 100..900' },
  Bitter: { kind: 'slab', axes: 'wght 100..900' },
  'Bodoni Moda': { kind: 'didone', axes: 'opsz 6..96, wght 400..900' },
  'Bona Nova': { kind: 'serif', axes: '400 700', note: 'Digital version of a face Andrzej Heidrich, who drew the Polish banknotes, made in 1971.' },
  'Bricolage Grotesque': { kind: 'grotesque', axes: 'opsz 12..96, wdth 75..100, wght 200..800' },
  'Brygada 1918': { kind: 'serif', axes: 'wght 400..700', note: 'Revival of a Polish metal type of 1928.' },
  Cabin: { kind: 'humanist', axes: 'wdth 75..100, wght 400..700' },
  Chivo: { kind: 'grotesque', axes: 'wght 100..900' },
  'Chivo Mono': { kind: 'mono', axes: 'wght 100..900' },
  Commissioner: { kind: 'humanist', axes: 'wght 100..900' },
  'Cormorant Garamond': { kind: 'serif', axes: 'wght 300..700' },
  'Crimson Pro': { kind: 'serif', axes: 'wght 200..900' },
  'DM Mono': { kind: 'mono', axes: '400 500' },
  'Encode Sans': { kind: 'grotesque', axes: 'wdth 75..125, wght 100..900' },
  Epilogue: { kind: 'grotesque', axes: 'wght 100..900' },
  'Familjen Grotesk': { kind: 'grotesque', axes: 'wght 400..700' },
  Faustina: { kind: 'serif', axes: 'wght 300..800' },
  Figtree: { kind: 'geometric', axes: 'wght 300..900' },
  'Fira Code': { kind: 'mono', axes: 'wght 300..700' },
  'Fira Sans': { kind: 'humanist', axes: '400 500 600 700' },
  'Fira Sans Condensed': { kind: 'condensed', axes: '500 600 700' },
  Gabarito: { kind: 'geometric', axes: 'wght 400..900' },
  Gelasio: { kind: 'serif', axes: 'wght 400..700' },
  'Golos Text': { kind: 'grotesque', axes: 'wght 400..900' },
  'Hanken Grotesk': { kind: 'grotesque', axes: 'wght 100..900' },
  'IBM Plex Mono': { kind: 'mono', axes: '400 500 600' },
  'IBM Plex Sans': { kind: 'grotesque', axes: 'wdth 75..100, wght 100..700' },
  'IBM Plex Serif': { kind: 'serif', axes: '400 500 600' },
  'Inclusive Sans': { kind: 'grotesque', axes: 'wght 300..700' },
  'Inria Sans': { kind: 'humanist', axes: '400 700' },
  'Inria Serif': { kind: 'serif', axes: '400 700' },
  'JetBrains Mono': { kind: 'mono', axes: 'wght 100..800' },
  Jost: { kind: 'geometric', axes: 'wght 100..900' },
  Karla: { kind: 'grotesque', axes: 'wght 200..800' },
  Lato: {
    kind: 'humanist',
    axes: '400 700 900',
    note: 'Drawn in Warsaw by Łukasz Dziedzic. The Google Fonts files lack Czech, Hungarian, Romanian and Turkish letters.'
  },
  'League Gothic': { kind: 'condensed', axes: 'wdth 75..100' },
  Lexend: { kind: 'geometric', axes: 'wght 100..900' },
  'Libre Caslon Text': { kind: 'serif', axes: '400 700' },
  'Libre Franklin': { kind: 'grotesque', axes: 'wght 100..900' },
  Literata: { kind: 'serif', axes: 'opsz 7..72, wght 200..900', note: 'The reading face of Google Play Books.' },
  Marcellus: { kind: 'flared', axes: '400', note: 'No Romanian letters with a comma below.' },
  'Martian Mono': { kind: 'mono', axes: 'wdth 75..112.5, wght 100..800' },
  Merriweather: { kind: 'serif', axes: 'opsz 18..144, wdth 87..112, wght 300..900' },
  'Mona Sans': { kind: 'grotesque', axes: 'wdth 75..125, wght 200..900' },
  'Montagu Slab': { kind: 'slab', axes: 'opsz 16..144, wght 100..700' },
  Mulish: { kind: 'geometric', axes: 'wght 200..1000' },
  Newsreader: { kind: 'serif', axes: 'opsz 6..72, wght 200..800' },
  'Noto Sans': { kind: 'humanist', axes: 'wdth 62.5..100, wght 100..900' },
  'Noto Sans Mono': { kind: 'mono', axes: 'wdth 62.5..100, wght 100..900' },
  Nunito: { kind: 'rounded', axes: 'wght 200..1000' },
  Onest: { kind: 'grotesque', axes: 'wght 100..900' },
  Overpass: { kind: 'grotesque', axes: 'wght 100..900', note: 'Drawn after the lettering of American road signs.' },
  'Overpass Mono': { kind: 'mono', axes: 'wght 300..700' },
  Petrona: { kind: 'serif', axes: 'wght 100..900' },
  'Playpen Sans': { kind: 'hand', axes: 'wght 100..800' },
  'Proza Libre': { kind: 'humanist', axes: '400 500 600 700' },
  'Public Sans': { kind: 'grotesque', axes: 'wght 100..900' },
  'Radio Canada Big': { kind: 'humanist', axes: 'wght 400..700' },
  'Red Hat Display': { kind: 'geometric', axes: 'wght 300..900' },
  'Red Hat Mono': { kind: 'mono', axes: 'wght 300..700' },
  'Red Hat Text': { kind: 'geometric', axes: 'wght 300..700' },
  'Reddit Mono': { kind: 'mono', axes: 'wght 200..900' },
  'Reddit Sans': { kind: 'grotesque', axes: 'wght 200..900' },
  'Rethink Sans': { kind: 'geometric', axes: 'wght 400..800' },
  Rokkitt: { kind: 'slab', axes: 'wght 100..900' },
  Rubik: { kind: 'rounded', axes: 'wght 300..900' },
  Saira: { kind: 'grotesque', axes: 'wdth 50..125, wght 100..900' },
  'Schibsted Grotesk': { kind: 'grotesque', axes: 'wght 400..900' },
  'Sofia Sans': { kind: 'geometric', axes: 'wght 1..1000' },
  'Sofia Sans Extra Condensed': { kind: 'condensed', axes: 'wght 1..1000' },
  'Source Code Pro': { kind: 'mono', axes: 'wght 200..900' },
  'Source Sans 3': { kind: 'humanist', axes: 'wght 200..900' },
  'Source Serif 4': { kind: 'serif', axes: 'opsz 8..60, wght 200..900' },
  'Special Gothic': { kind: 'grotesque', axes: 'wdth 75..125, wght 400..700' },
  'Special Gothic Expanded One': { kind: 'wide', axes: '400' },
  Spectral: { kind: 'serif', axes: '400 500 600' },
  'Spline Sans': { kind: 'grotesque', axes: 'wght 300..700' },
  'Spline Sans Mono': { kind: 'mono', axes: 'wght 300..700' },
  Syne: { kind: 'wide', axes: 'wght 400..800' },
  Unbounded: { kind: 'wide', axes: 'wght 200..900' },
  Vollkorn: { kind: 'serif', axes: 'wght 400..900' },
  'Wix Madefor Display': { kind: 'geometric', axes: 'wght 400..800' },
  'Wix Madefor Text': { kind: 'geometric', axes: 'wght 400..800' },
  'Work Sans': { kind: 'grotesque', axes: 'wght 100..900' },
  'Young Serif': { kind: 'serif', axes: '400' },
  Ysabeau: { kind: 'flared', axes: 'wght 1..1000' },
  'Zilla Slab': { kind: 'slab', axes: '400 500 600 700' }
}

const FALLBACK = {
  serif: "'Iowan Old Style', 'Palatino Linotype', 'URW Palladio L', P052, serif",
  didone: "Didot, 'Bodoni MT', 'Noto Serif Display', 'URW Palladio L', serif",
  slab: "Rockwell, 'Rockwell Nova', 'Roboto Slab', 'DejaVu Serif', serif",
  flared: "Optima, Candara, 'Noto Sans', source-sans-pro, sans-serif",
  grotesque: "'Helvetica Neue', Arial, 'Nimbus Sans', sans-serif",
  geometric: "Avenir, Montserrat, Corbel, 'URW Gothic', source-sans-pro, sans-serif",
  humanist: "Seravek, 'Gill Sans Nova', Ubuntu, Calibri, 'DejaVu Sans', source-sans-pro, sans-serif",
  condensed: "'Avenir Next Condensed', 'Arial Narrow', 'Liberation Sans Narrow', sans-serif",
  rounded: "ui-rounded, 'Hiragino Maru Gothic ProN', Quicksand, 'Arial Rounded MT', Calibri, sans-serif",
  wide: "'Helvetica Neue', Arial, 'Nimbus Sans', sans-serif",
  hand: "'Segoe Print', 'Bradley Hand', Chilanka, casual, sans-serif",
  mono: "ui-monospace, 'Cascadia Code', Menlo, Consolas, 'DejaVu Sans Mono', monospace"
}

const pair = (id, name, heading, body, mono, ratio, tags, fits, why, avoid) => ({ id, name, heading, body, mono, ratio, tags, fits, why, avoid })
const h = (family, weight, tracking = 0, more = {}) => ({ family, weight, tracking, ...more })
const b = (family, weight = 400, bold = 600) => ({ family, weight, bold })

const PAIRINGS = [
  pair(
    'hyperlegible',
    'Every letter different',
    h('Atkinson Hyperlegible Next', 700, -0.01),
    b('Atkinson Hyperlegible Next', 400, 700),
    'Atkinson Hyperlegible Mono',
    1.2,
    'readable calm trust friendly',
    'health civic cause money',
    'Letters that are easy to mix up (I, l, 1, O, 0) have different shapes, which matters most to people with low vision.',
    'A brand that needs a strong typographic voice.'
  ),
  pair(
    'lexend-only',
    'Wide and easy',
    h('Lexend', 600, -0.015),
    b('Lexend', 350, 600),
    'Red Hat Mono',
    1.22,
    'readable friendly young',
    'course health civic',
    'Open, evenly spaced letters for people who read slowly or on a small screen.',
    'Dense tables: it is a wide face.'
  ),
  pair(
    'baloo-andika',
    'First reader',
    h('Baloo 2', 700, -0.01),
    b('Andika', 400, 700),
    'Reddit Mono',
    1.28,
    'playful friendly loud readable',
    'course cause event',
    'The text face has the letter shapes children learn to write; the heading face is soft and round.',
    'Adults only.'
  ),
  pair(
    'newsreader-public',
    'Morning paper',
    h('Newsreader', 500, -0.015),
    b('Public Sans', 400, 650),
    'Source Code Pro',
    1.3,
    'editorial trust calm serious',
    'editorial civic cause money',
    'A news serif with optical sizes over a neutral sans made for public services.',
    'Game-like products.'
  ),
  pair(
    'schibsted-source',
    'Live desk',
    h('Schibsted Grotesk', 800, -0.025),
    b('Source Serif 4', 400, 650),
    'Source Code Pro',
    1.32,
    'editorial serious fast bold',
    'editorial media docs',
    'A grotesque drawn for a newspaper group above a serif that holds long reports.',
    'Interfaces with little text; the serif has nothing to do there.'
  ),
  pair(
    'plex-family',
    'Machine manual',
    h('IBM Plex Sans', 600, -0.02),
    b('IBM Plex Sans', 400, 600),
    'IBM Plex Mono',
    1.2,
    'technical precise serious dense',
    'devtool admin docs dashboard',
    'Sans and mono from one drawing, so code, numbers and labels line up.',
    'Soft, emotional brands.'
  ),
  pair(
    'plex-serif',
    'Research note',
    h('IBM Plex Serif', 500, -0.015),
    b('IBM Plex Sans', 400, 600),
    'IBM Plex Mono',
    1.25,
    'precise editorial technical',
    'docs course money',
    'The serif gives reports a voice while the sans stays in the controls.',
    'Pages with short, loud headings.'
  ),
  pair(
    'barlow-signs',
    'Number plate',
    h('Barlow Condensed', 600, 0),
    b('Barlow', 400, 600),
    'Overpass Mono',
    1.28,
    'industrial fast dense precise',
    'freight sport event admin',
    'Condensed headings fit long station and product names on one line.',
    'Long reading.'
  ),
  pair(
    'overpass-road',
    'Road sign',
    h('Overpass', 800, -0.02),
    b('Overpass', 400, 700),
    'Overpass Mono',
    1.24,
    'industrial readable fast trust',
    'freight civic devtool stay',
    'Built on highway lettering: legible at speed and at a distance.',
    'Elegance.'
  ),
  pair(
    'fira-field',
    'Field service',
    h('Fira Sans Condensed', 600, -0.005),
    b('Fira Sans', 400, 600),
    'Fira Code',
    1.2,
    'dense technical friendly precise',
    'admin dashboard freight health',
    'A warm face that stays clear at 13 px, with a condensed cut for table heads.',
    'Large, airy posters.'
  ),
  pair(
    'alegreya-table',
    'Set table',
    h('Alegreya', 700, -0.01),
    b('Alegreya Sans', 400, 700),
    'DM Mono',
    1.32,
    'warm handmade cosy natural',
    'restaurant editorial shop stay',
    'A lively book face with its own sans; menus look written, not typed.',
    'Data-heavy tools.'
  ),
  pair(
    'vollkorn-work',
    'Wholegrain',
    h('Vollkorn', 700, -0.01),
    b('Work Sans', 400, 600),
    'DM Mono',
    1.3,
    'warm natural handmade serious',
    'shop restaurant cause',
    'A dark, sturdy serif for things with weight: bread, tools, wood.',
    'Light technology.'
  ),
  pair(
    'brygada-lato',
    'Polish press',
    h('Brygada 1918', 700, -0.01),
    b('Lato', 400, 700),
    'Source Code Pro',
    1.3,
    'editorial retro serious trust',
    'editorial civic course cause',
    'Two Polish designs: a revived metal type and Lato. The accents belong to the letters.',
    'Futuristic products.'
  ),
  pair(
    'bona-hanken',
    'Banknote',
    h('Bona Nova', 700, -0.005),
    b('Hanken Grotesk', 400, 600),
    'DM Mono',
    1.36,
    'elegant premium retro handmade',
    'stay property restaurant media',
    'A calligraphic serif by the designer of Polish banknotes, kept to large sizes.',
    'Small headings: the thin strokes fade.'
  ),
  pair(
    'cormorant-proza',
    'Perfume box',
    h('Cormorant Garamond', 600, -0.015),
    b('Proza Libre', 400, 600),
    'DM Mono',
    1.42,
    'elegant premium calm',
    'shop stay media',
    'Very fine display serif; it needs large sizes and space around it.',
    'Headings under 28 px.'
  ),
  pair(
    'bodoni-jost',
    'Fashion masthead',
    h('Bodoni Moda', 500, -0.02),
    b('Jost', 400, 600),
    'DM Mono',
    1.45,
    'elegant premium bold editorial',
    'shop portfolio media',
    'Extreme contrast of thick and thin with a plain geometric text.',
    'Screens for work and low-quality displays.'
  ),
  pair(
    'marcellus-commissioner',
    'Stone inscription',
    h('Marcellus', 400, 0),
    b('Commissioner', 400, 600),
    'DM Mono',
    1.36,
    'elegant calm trust natural',
    'stay health property',
    'Flared capitals like letters cut in stone: dignified and quiet.',
    'Bold emphasis in headings; the family has one weight.'
  ),
  pair(
    'ysabeau-solo',
    'Garamond without feet',
    h('Ysabeau', 700, -0.01),
    b('Ysabeau', 450, 700),
    'Spline Sans Mono',
    1.3,
    'elegant calm minimal readable',
    'health stay course property',
    'Old-style proportions without serifs: soft text that is not another grotesque.',
    'Dense tables at small sizes.'
  ),
  pair(
    'bricolage-source',
    'Workshop poster',
    h('Bricolage Grotesque', 750, -0.03),
    b('Source Sans 3', 400, 650),
    'Source Code Pro',
    1.34,
    'friendly bold handmade young',
    'launch portfolio cause course',
    'Uneven, almost cut-out headings above a very steady text face.',
    'Law and medicine.'
  ),
  pair(
    'archivo-wide',
    'Wide load',
    h('Archivo', 800, -0.02, { width: 118 }),
    b('Archivo', 400, 600),
    'Chivo Mono',
    1.33,
    'bold industrial fast loud',
    'freight sport launch shop',
    'One variable family: wide and heavy on top, normal in the text.',
    'Long headings on phones.'
  ),
  pair(
    'league-franklin',
    'Boxing bill',
    h('League Gothic', 400, 0.005, { upper: true }),
    b('Libre Franklin', 400, 650),
    'Chivo Mono',
    1.5,
    'loud retro bold festive',
    'event sport restaurant media',
    'Tall gothic capitals fill a line the way old bills did.',
    'Sentences: use it for a few words only.'
  ),
  pair(
    'shoulders-franklin',
    'Freight yard',
    h('Big Shoulders', 800, -0.005, { upper: true }),
    b('Libre Franklin', 400, 650),
    'Overpass Mono',
    1.45,
    'industrial loud bold',
    'freight event portfolio',
    'Condensed American letters with straight sides, made for large sizes.',
    'Text below 24 px.'
  ),
  pair(
    'sofia-stadium',
    'Scoreboard',
    h('Sofia Sans Extra Condensed', 800, 0, { upper: true }),
    b('Sofia Sans', 400, 650),
    'Chivo Mono',
    1.42,
    'fast loud bold dense',
    'sport event media',
    'Narrow numerals for results and times, wide enough text beside them.',
    'Quiet services.'
  ),
  pair(
    'saira-pit',
    'Pit lane',
    h('Saira', 700, -0.015, { width: 80 }),
    b('Saira', 400, 600),
    'Chivo Mono',
    1.26,
    'fast technical industrial',
    'sport dashboard freight',
    'Squared curves from racing numbers; the width axis gives a condensed cut for heads.',
    'Reading for pleasure.'
  ),
  pair(
    'unbounded-golos',
    'Big round',
    h('Unbounded', 700, -0.035),
    b('Golos Text', 400, 600),
    'Martian Mono',
    1.34,
    'loud young playful bold',
    'launch event media',
    'Extra-wide rounded letters: a logo by themselves, so keep headings under four words.',
    'Long words, among them most Polish and German ones.'
  ),
  pair(
    'syne-mulish',
    'Gallery night',
    h('Syne', 800, -0.03),
    b('Mulish', 400, 700),
    'Spline Sans Mono',
    1.4,
    'bold elegant young',
    'portfolio event media',
    'Drawn for an art centre; the heavy cut is wide and odd in a good way.',
    'Forms and tables.'
  ),
  pair(
    'gothic-expanded',
    'Shop sign',
    h('Special Gothic Expanded One', 400, -0.03),
    b('Special Gothic', 400, 650),
    'Reddit Mono',
    1.36,
    'bold loud retro fast',
    'shop launch event',
    'One very wide, very black cut for the sign, a normal cut for everything else.',
    'More than one heading in view at this size.'
  ),
  pair(
    'zilla-franklin',
    'Typewriter office',
    h('Zilla Slab', 600, -0.015),
    b('Libre Franklin', 400, 600),
    'Source Code Pro',
    1.26,
    'retro serious technical trust',
    'docs civic cause admin',
    'A contemporary slab with even strokes; close to code without being code.',
    'Luxury.'
  ),
  pair(
    'bitter-cabin',
    'Trail map',
    h('Bitter', 700, -0.015),
    b('Cabin', 400, 650),
    'Overpass Mono',
    1.27,
    'natural friendly readable retro',
    'stay cause course civic',
    'A slab made for screens with a humanist sans that has some handwriting in it.',
    'Fashion.'
  ),
  pair(
    'besley-epilogue',
    'General store',
    h('Besley', 700, -0.025),
    b('Epilogue', 400, 600),
    'DM Mono',
    1.35,
    'retro warm bold handmade',
    'shop restaurant portfolio',
    'A Clarendon with round, friendly slabs, as on old shop fronts.',
    'Technical documentation.'
  ),
  pair(
    'rokkitt-asap',
    'Allotment',
    h('Rokkitt', 700, -0.02),
    b('Asap', 400, 600),
    'Reddit Mono',
    1.38,
    'natural retro friendly fresh',
    'restaurant cause shop',
    'A light geometric slab; large headings stay airy.',
    'Small headings.'
  ),
  pair(
    'young-rethink',
    'Corner bakery',
    h('Young Serif', 400, -0.02),
    b('Rethink Sans', 400, 650),
    'DM Mono',
    1.36,
    'cosy warm friendly young',
    'restaurant shop launch health',
    'A heavy old-style with one weight; it gives small brands a face at once.',
    'Hierarchies with many heading levels.'
  ),
  pair(
    'caslon-karla',
    'Reading room',
    h('Libre Caslon Text', 700, -0.02),
    b('Karla', 400, 650),
    'DM Mono',
    1.32,
    'editorial elegant calm trust',
    'editorial property course',
    'Caslon says "book", the plain sans keeps the interface out of the way.',
    'Speed and sport.'
  ),
  pair(
    'literata-figtree',
    'Night reader',
    h('Literata', 600, -0.02),
    b('Figtree', 400, 600),
    'Spline Sans Mono',
    1.28,
    'readable friendly calm editorial',
    'course editorial health launch',
    'A serif made for e-books in headings, a clear geometric sans in controls.',
    'Very formal documents.'
  ),
  pair(
    'spectral-inclusive',
    'Quiet page',
    h('Spectral', 500, -0.02),
    b('Inclusive Sans', 400, 600),
    'Spline Sans Mono',
    1.32,
    'calm minimal elegant readable',
    'portfolio health stay editorial',
    'A light screen serif with a sans that keeps similar letters apart.',
    'Loud campaigns.'
  ),
  pair(
    'montagu-onest',
    'Town house',
    h('Montagu Slab', 600, -0.025),
    b('Onest', 400, 600),
    'Spline Sans Mono',
    1.33,
    'premium serious warm',
    'property money restaurant',
    'A slab with optical sizes: sturdy small, refined large.',
    'Cute products.'
  ),
  pair(
    'merriweather-one',
    'Public library',
    h('Merriweather', 750, -0.02),
    b('Noto Sans', 400, 600),
    'Noto Sans Mono',
    1.25,
    'readable trust serious',
    'civic course cause docs',
    'Noto covers almost every script, so names of all residents render.',
    'A distinctive brand.'
  ),
  pair(
    'redhat-stack',
    'Product suite',
    h('Red Hat Display', 800, -0.025),
    b('Red Hat Text', 400, 600),
    'Red Hat Mono',
    1.25,
    'friendly precise trust fresh',
    'dashboard launch money admin',
    'Three cuts of one design for display, text and code: steady across a large product.',
    'A handmade look.'
  ),
  pair(
    'wix-shop',
    'Clean counter',
    h('Wix Madefor Display', 700, -0.025),
    b('Wix Madefor Text', 400, 600),
    'Reddit Mono',
    1.25,
    'fresh friendly minimal',
    'shop launch money',
    'Display and text cuts made to work together at every size of a shop page.',
    'A page that lives from type alone.'
  ),
  pair(
    'reddit-thread',
    'Long thread',
    h('Reddit Sans', 800, -0.02),
    b('Reddit Sans', 400, 650),
    'Reddit Mono',
    1.22,
    'friendly dense young readable',
    'media devtool admin',
    'Tuned for lists of short texts at 14 px.',
    'Cover pages.'
  ),
  pair(
    'jetbrains-hanken',
    'Terminal and page',
    h('JetBrains Mono', 700, -0.045),
    b('Hanken Grotesk', 400, 600),
    'JetBrains Mono',
    1.24,
    'technical precise young',
    'devtool docs launch',
    'Code type in headings says at once whom the page is for.',
    'People who do not write code.'
  ),
  pair(
    'martian-spline',
    'Launch window',
    h('Martian Mono', 600, -0.06, { width: 87.5 }),
    b('Spline Sans', 400, 600),
    'Martian Mono',
    1.24,
    'technical bold industrial',
    'devtool dashboard freight',
    'A wide mono with a width axis for headings, a quiet sans for text.',
    'Long headings.'
  ),
  pair(
    'mona-mono',
    'Release notes',
    h('Mona Sans', 750, -0.025, { width: 110 }),
    b('Mona Sans', 400, 600),
    'Spline Sans Mono',
    1.27,
    'bold precise fresh',
    'devtool launch docs',
    'One variable family with a width axis: a wide heading and a normal text from a single file.',
    'Traditional institutions.'
  ),
  pair(
    'chivo-gelasio',
    'Weekly review',
    h('Chivo', 800, -0.03),
    b('Gelasio', 400, 700),
    'Chivo Mono',
    1.34,
    'editorial bold serious retro',
    'editorial media portfolio',
    'A black grotesque over a Georgia-like serif: strong contrast in shape and weight.',
    'Applications.'
  ),
  pair(
    'petrona-radio',
    'Radio play',
    h('Petrona', 700, -0.02),
    b('Radio Canada Big', 400, 600),
    'Red Hat Mono',
    1.34,
    'warm editorial friendly',
    'media cause editorial',
    'A soft, wide-eyed serif for stories told aloud.',
    'Technical detail.'
  ),
  pair(
    'playpen-nunito',
    'Fridge note',
    h('Playpen Sans', 700, -0.02),
    b('Nunito', 400, 700),
    'Reddit Mono',
    1.28,
    'playful handmade cosy friendly',
    'course cause restaurant',
    'Tidy handwriting with several versions of each letter; the text face is round and calm.',
    'Serious decisions.'
  ),
  pair(
    'familjen-crimson',
    'Family letter',
    h('Familjen Grotesk', 700, -0.025),
    b('Crimson Pro', 400, 650),
    'DM Mono',
    1.32,
    'editorial friendly natural',
    'editorial cause portfolio',
    'A slightly crooked grotesque on top of an old-style text: personal, not corporate.',
    'Interfaces with small labels.'
  ),
  pair(
    'gabarito-wide',
    'Fair ground',
    h('Gabarito', 800, -0.02),
    b('Commissioner', 400, 600),
    'Reddit Mono',
    1.32,
    'playful young friendly loud',
    'course launch sport event',
    'Made for a learning platform: heavy, round and clear.',
    'Premium goods.'
  ),
  pair(
    'faustina-encode',
    'Museum guide',
    h('Faustina', 700, -0.015),
    b('Encode Sans', 400, 600),
    'Source Code Pro',
    1.3,
    'editorial serious calm precise',
    'cause civic event course',
    'An information serif with a wide, even sans for captions and hours.',
    'Short, loud pages.'
  ),
  pair(
    'inria-duo',
    'Lab report',
    h('Inria Serif', 700, -0.015),
    b('Inria Sans', 400, 700),
    'Fira Code',
    1.26,
    'precise minimal technical serious',
    'docs course health',
    'Drawn for a research institute: scientific, with some charm.',
    'Shops.'
  ),
  pair(
    'rubik-one',
    'Soft square',
    h('Rubik', 700, -0.025),
    b('Rubik', 400, 600),
    'Red Hat Mono',
    1.24,
    'friendly young fresh',
    'launch shop course money',
    'Slightly rounded corners in every letter match rounded controls.',
    'Formal documents.'
  )
]

return Object.assign(e, { FONTS, FALLBACK, PAIRINGS }) })();
m[10] = (() => { const e = {};
const { COPY } = m[8];
const { FONTS } = m[9];
const { ROLES } = m[1];
const q = JSON.stringify
const rows = (head, list) => [`| ${head.join(' | ')} |`, `|${head.map(() => ' --- |').join('')}`, ...list.map((r) => `| ${r.join(' | ')} |`)].join('\n')
const least = (n) => (Math.floor(n * 10) / 10).toFixed(1)
const CARD = {
  outline: 'a surface with a thin border',
  rule: 'a list with a rule above each entry, no boxes',
  fill: 'a flat block in `soft`; the first one may use `band`',
  lift: 'a surface with one soft shadow',
  tab: 'a surface with its category on a tab',
  divided: 'columns with a rule at the side, no boxes'
}
const TABLE = {
  rows: 'thin rules between rows, a strong one under the head',
  grid: 'all cells ruled',
  zebra: 'every second row in `sunken`',
  ledger: 'thin rules, a double rule under the sum'
}
const FONT_URL = (family) => `https://fonts.google.com/specimen/${family.replace(/ /g, '+')}`

function designMd(s) {
  const { shape } = s.style
  const px = (name) => s.size.steps.find((t) => t.name === name).px
  const text = (family, size, weight, line, tracking) =>
    `    fontFamily: ${q(family)}\n    fontSize: ${size}px\n    fontWeight: ${weight}\n    lineHeight: ${line}${tracking ? `\n    letterSpacing: ${tracking}em` : ''}`
  const colours = (theme) =>
    Object.entries(s.hex[theme])
      .map(([role, hex]) => `    ${role}: "${hex}"`)
      .join('\n')
  const worst = [...s.checked].sort((a, b) => a.ratio / a.min - b.ratio / b.min)[0]
  const fonts = [...new Set([s.type.heading.family, s.type.body.family, s.type.mono])]
  const states = COPY.filter((c) =>
    ['empty-first', 'error-field-format', 'error-ours', 'loading-short', 'success-done', 'confirm-delete', 'button-action'].includes(c.id)
  )
  return `---
version: alpha
name: ${q(s.name)}
description: ${q(s.brief)}
colors:
  primary: "${s.hex[s.scheme].accent}"
  light:
${colours('light')}
  dark:
${colours('dark')}
typography:
  display:
${text(s.type.heading.family, px('display'), s.type.heading.weight, 1.1, s.type.heading.tracking)}
  heading:
${text(s.type.heading.family, px('2xl'), s.type.heading.weight, 1.15, s.type.heading.tracking)}
  body:
${text(s.type.body.family, px('base'), s.type.body.weight, 1.55)}
  label:
${text(s.type.body.family, px('sm'), s.type.body.bold, 1.4)}
rounded:
  block: ${s.radius}px
  control: ${s.control}px
  small: ${s.controlSmall}px
spacing:
${s.space.map((x) => `  "${x.name}": ${x.px}px`).join('\n')}
motion:
  state:
    duration: 160ms
    timingFunction: ease-out
components:
  button-primary:
    backgroundColor: "{colors.${s.scheme}.accent}"
    textColor: "{colors.${s.scheme}.on-accent}"
    rounded: "{rounded.control}"
  field:
    backgroundColor: "{colors.${s.scheme}.surface}"
    textColor: "{colors.${s.scheme}.ink}"
    rounded: "{rounded.control}"
---

# ${s.name}

Written by \`frontend-skills design\` from this brief: ${s.brief}

Files beside this one: \`tokens.css\` (use these variables, never a value), \`tokens.json\` (the same for design tools), \`theme.css\` (Tailwind CSS 4), \`components.css\` and \`preview.html\` (open it before you build a new page).

## Overview

**${s.style.name}**, in **${s.palette.name}**, set in **${s.type.name}**.

${s.reasons.map((r) => `- ${r.part[0].toUpperCase()}${r.part.slice(1)}: ${r.text}`).join('\n')}

The first theme is ${s.scheme}; both themes are complete.

## Colors

Name a colour by its job. ${s.checked.length} pairs of text and background were measured in both themes; the closest to its limit is \`${worst.text}\` on \`${worst.back}\` (${worst.theme}) with ${least(worst.ratio)}:1, where ${worst.min}:1 is needed.

${rows(
  ['Variable', 'Light', 'Dark', 'Job'],
  Object.entries(ROLES).map(([role, job]) => [`\`--${role}\``, `\`${s.hex.light[role]}\``, `\`${s.hex.dark[role]}\``, job])
)}

- One \`accent\` action per view. \`spark\` marks one thing and is never text.
- A state is a word and a shape first, a colour second.
- A new colour is a new role with a job and a measured pair, not a new value in a component.

## Typography

${rows(
  ['Family', 'Use', 'Licence'],
  fonts.map((f) => [
    `[${f}](${FONT_URL(f)})`,
    [f === s.type.heading.family && 'headings', f === s.type.body.family && 'text and controls', f === s.type.mono && 'code and aligned figures']
      .filter(Boolean)
      .join(', '),
    'SIL OFL 1.1'
  ])
)}

All of them have the Polish signs${
    fonts.some((f) => FONTS[f].note)
      ? ` (${fonts
          .filter((f) => FONTS[f].note)
          .map((f) => `${f}: ${FONTS[f].note.replace(/\.$/, '')}`)
          .join('; ')})`
      : ''
  }. Host the files yourself as WOFF2, with \`font-display: swap\`.

${rows(
  ['Step', 'Size', 'Use'],
  s.size.steps.map((t) => [
    `\`--text-${t.name}\``,
    `${t.px}px`,
    {
      xs: 'Marks in charts only',
      sm: 'Hints, table heads',
      base: 'Text and controls',
      lg: 'Leads, small headings',
      xl: 'Headings of blocks',
      '2xl': 'Headings of parts',
      '3xl': 'Headings of sections, key figures',
      display: 'One heading per page'
    }[t.name]
  ])
)}

Weights: ${s.type.heading.weight} for headings, ${s.type.body.weight} and ${s.type.body.bold} for text. Lines of 45 to 75 characters. Figures in columns use \`font-variant-numeric: tabular-nums\`.

## Layout

Spacing: ${s.space.map((x) => x.px).join(', ')} px (\`--space-1\` to \`--space-8\`). Inside a group use steps 1 to 3, between groups 4 and 5, between sections 6 and up. Controls are at least ${s.target} px high.

The pages of this product follow these patterns:

${s.patterns.map((p) => `### ${p.name}\n\n${p.parts.map((part, i) => `${i + 1}. ${part}`).join('\n')}\n\n${p.why} Avoid: ${p.avoid[0].toLowerCase()}${p.avoid.slice(1)}\n\nCheck: ${p.check}`).join('\n\n')}

## Elevation & Depth

${{ none: 'No shadows. Layers are told apart by `surface`, `sunken` and rules.', soft: 'A soft shadow only for what floats: menus, dialogs, a dragged item.', hard: 'One solid shadow, 5px right and down, in `ink`. Never blurred, never in another direction.', edge: 'No blur; a card is lifted by its border and tab.' }[shape.shadow]}

## Shapes

Blocks ${s.radius}px, controls ${s.control > 100 ? 'fully round' : `${s.control}px`}, small parts ${s.controlSmall}px. Borders ${Math.max(1, shape.border)}px. A block inside a block takes the smaller radius.

## Motion & Micro-interaction

160 ms for a change of state, nothing for decoration, nothing that moves by itself. With \`prefers-reduced-motion\` the state changes at once.

## Voice & Content Strategy

${rows(
  ['State', 'Say', 'Like this', 'Not'],
  states.map((c) => [c.name, c.says.join(', then '), c.good, c.bad].map((x) => x.replace(/\|/g, '\\|')))
)}

## Components

- Button: ${{ solid: 'filled with `accent`', outline: 'filled with `accent`, thick border', pill: 'filled, fully round', block: 'filled, with a solid shadow it moves into when pressed' }[shape.button]}; the second choice has a border and no fill. A verb and its object.
- Block: ${CARD[shape.card]}.
- Table: ${TABLE[shape.table]}; figures to the right.
- Field: label above, hint between label and field, error below with an icon and the fix.
- Dialog: a native \`dialog\`; the heading names the thing, the buttons say what happens.
- Empty, error, loading and success states are part of every list and form. See \`preview.html\`.

Charts for this product:

${s.charts.map((c) => `- **${c.name}**: ${c.question} ${c.use} Limit: ${c.limit[0].toLowerCase()}${c.limit.slice(1)} Not: ${c.instead[0].toLowerCase()}${c.instead.slice(1)}`).join('\n')}

## Do's and Don'ts

${s.style.do.map((d) => `- Do: ${d}`).join('\n')}
${s.style.dont.map((d) => `- Don't: ${d.replace(/^(Do not|No) /, (_, w) => (w === 'No' ? 'use ' : ''))}`).join('\n')}
- Don't use this style for: ${s.style.not[0].toLowerCase()}${s.style.not.slice(1)}
- Don't use these colours for: ${s.palette.avoid[0].toLowerCase()}${s.palette.avoid.slice(1)}
- Don't add purple gradients, glass, emoji as icons, three equal feature cards with icons, or claims without a source.
- After a change run \`npx github:dawidolko/frontend-skills audit\` and look at the page at 390 and 1440 px in both themes.
`
}

return Object.assign(e, { designMd }) })();
m[11] = (() => { const e = {};
const { esc } = m[4];
const LAYOUTS = {
  health: {
    rows: ['form', 'cards+table'],
    cards: 'people',
    table: 'table',
    aside: [
      ['When', 'Tuesday 12 January, 9:40'],
      ['With', 'Anna Wolska, family doctor'],
      ['Where', 'Lipowa 6, room 4, ground floor'],
      ['To pay', '0 zł with insurance']
    ]
  },
  shop: { rows: ['cards', 'form+table'], cards: 'facts', table: 'table' },
  dashboard: { rows: ['cards+form', 'table'], cards: 'alerts', table: 'table' },
  trading: { rows: ['table', 'cards+form'], cards: 'alerts', table: 'table' },
  docs: { rows: ['table', 'cards+form'], cards: 'list', table: 'table' },
  launch: {
    rows: ['cards', 'table', 'form'],
    cards: 'steps',
    table: 'plans',
    aside: [
      ['First rota', 'in about ten minutes'],
      ['Import', 'from Excel or by hand'],
      ['Leave', 'whenever you like, with your data']
    ]
  },
  stay: {
    rows: ['table', 'cards', 'form'],
    cards: 'facts',
    table: 'plans',
    aside: [
      ['Arrival', 'from 15:00, the key is in the blue box'],
      ['Train', 'Dynów, 11 km, we can collect you'],
      ['Dogs', 'yes, no extra cost']
    ]
  },
  editorial: { rows: ['cards', 'table+form'], cards: 'stories', table: 'table' },
  admin: { rows: ['cards', 'table+form'], cards: 'facts', table: 'table' },
  portfolio: {
    rows: ['cards', 'table', 'form'],
    cards: 'steps',
    table: 'table',
    aside: [
      ['Next free month', 'March 2027'],
      ['Works', 'in Polish and English'],
      ['Studio', 'Zielona 8, Rzeszów']
    ]
  },
  restaurant: { rows: ['form+table', 'cards'], cards: 'list', table: 'table' },
  course: {
    rows: ['cards', 'table', 'form'],
    cards: 'cards',
    table: 'table',
    aside: [
      ['One lesson', 'about ten minutes'],
      ['Price', 'free for one child'],
      ['You see', 'what was right and what to repeat']
    ]
  },
  language: {
    rows: ['table', 'cards', 'form'],
    cards: 'steps',
    table: 'table',
    aside: [
      ['Group', 'up to 6 people'],
      ['Tuesday and Thursday', '18:30, 45 minutes'],
      ['First lesson', 'free, without a card']
    ]
  },
  money: { rows: ['cards', 'table+form'], cards: 'goals', table: 'table' },
  cause: { rows: ['cards', 'table+form'], cards: 'people', table: 'table' },
  event: { rows: ['table', 'cards+form'], cards: 'list', table: 'plans' },
  civic: {
    rows: ['form', 'table', 'cards'],
    cards: 'list',
    table: 'table',
    aside: [
      ['Your answers', 'are kept for 7 days'],
      ['Help', '17 000 00 00, until 15:30'],
      ['In person', 'Rynek 1, room 3']
    ]
  },
  freight: { rows: ['cards+form', 'table'], cards: 'alerts', table: 'table' },
  devtool: {
    rows: ['table', 'cards', 'form'],
    cards: 'facts',
    table: 'table',
    aside: [
      ['Works with', 'Node.js, Python, Go'],
      ['Licence', 'MIT'],
      ['Size', '9 MB, one file']
    ]
  },
  property: { rows: ['table+form', 'cards'], cards: 'list', table: 'table' },
  sale: { rows: ['cards', 'table+form'], cards: 'facts', table: 'table' },
  sport: { rows: ['cards', 'table+form'], cards: 'facts', table: 'table' },
  media: {
    rows: ['table+cards', 'form'],
    cards: 'list',
    table: 'table',
    aside: [
      ['We take', 'cassettes, reels, MiniDisc'],
      ['It takes', 'about three weeks'],
      ['You get', 'the tape and a file']
    ]
  }
}

const number = (text) => Number(text.replace(/[^\d]/g, ''))
const share = (text) => {
  const [have, whole] = text.split(' of ')
  return whole ? Math.round((number(have) / number(whole)) * 100) : 100
}

const each = (kind, items, one, tag = 'ul') => `<${tag} class="${kind}">
${items.map((item) => `<li>${one(item.map(esc), item)}</li>`).join('\n')}
</${tag}>`

const VIEWS = {
  cards: (items) =>
    `<div class="cards">
${items.map(([title, meta, text]) => `<article class="card"><h3>${esc(title)}</h3><p class="card-meta">${esc(meta)}</p><p>${esc(text)}</p></article>`).join('\n')}
</div>`,
  people: (items) => each('people', items, ([name, role, text]) => `<h3>${name}</h3><p class="lead-in">${role}</p><p>${text}</p>`),
  facts: (items) => each('big-facts', items, ([title, meta, text]) => `<h3>${title}</h3><p class="lead-in">${meta}</p><p>${text}</p>`),
  steps: (items) => each('steps', items, ([when, what, text]) => `<p class="step-when">${when}</p><h3>${what}</h3><p>${text}</p>`, 'ol'),
  list: (items) => each('rows', items, ([title, meta, text]) => `<h3><a href="#main">${title}</a></h3><p class="lead-in">${meta}</p><p>${text}</p>`),
  alerts: (items) => each('alerts', items, ([title, meta, text]) => `<h3><a href="#main">${title}</a></h3><p class="lead-in">${meta}</p><p>${text}</p>`),
  stories: (items) => each('stories', items, ([title, meta, text]) => `<p class="lead-in">${meta}</p><h3><a href="#main">${title}</a></h3><p>${text}</p>`),
  goals: (items) =>
    each(
      'goals',
      items,
      ([title, meta, text], raw) =>
        `<h3>${title}</h3><p class="lead-in">${meta}</p><span class="goal-bar" style="--size:${share(raw[1])}%" aria-hidden="true"></span><p>${text}</p>`
    )
}

const plans = (t) => {
  const price = t.price ?? t.num.at(-1)
  return `<ul class="plans">
${t.rows
  .map(
    (row) => `<li><h3>${esc(row[0])}</h3><p class="figure">${esc(row[price])}</p><p class="muted">${esc(t.head[price])}</p>
<dl class="facts">${row.map((v, i) => (i && i !== price && v ? `<div><dt>${esc(t.head[i])}</dt><dd>${esc(v)}</dd></div>` : '')).join('')}</dl></li>`
  )
  .join('\n')}
</ul>`
}

function sections(scene, product, { table, form, rows = LAYOUTS[product].rows }) {
  const layout = LAYOUTS[product]
  const parts = {
    cards: () => VIEWS[layout.cards](scene.cards.items),
    table: () => (layout.table === 'plans' ? plans(scene.table) : table(scene.table)),
    form: () => `<p class="form-note">${esc(scene.form.note)}</p>${form(scene.form)}`
  }
  const part = (id) =>
    `<section class="part part-${id}" id="${id}" aria-labelledby="${id}-title"><h2 id="${id}-title">${esc(scene[id].title)}</h2>${parts[id]()}</section>`
  const alone =
    () => `<section class="ask" id="form" aria-labelledby="form-title"><div class="ask-text"><h2 id="form-title">${esc(scene.form.title)}</h2><p>${esc(scene.form.note)}</p>
<dl class="facts">${layout.aside.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>
${form(scene.form)}</section>`
  return rows
    .map((row) => {
      const ids = row.split('+')
      const inside = ids.length === 1 && ids[0] === 'form' ? alone() : ids.map(part).join('\n')
      return `<div class="row row-${ids.length === 2 ? 'two' : ids[0]}"><div class="wrap">${inside}</div></div>`
    })
    .join('\n')
}

const sectionsCss = (app) => `.row { padding-block: ${app ? '0' : 'var(--space-7)'}; }
${app ? '' : '.row + .row:not(.row-form) { padding-block-start: 0; }\n.row-form { background: var(--sunken); }\n.row-form + .row.row { padding-block-start: var(--space-7); }'}
.part h2, .ask h2 { font-size: ${app ? 'var(--text-xl)' : 'var(--text-2xl)'}; margin: 0 0 ${app ? 'var(--space-3)' : 'var(--space-5)'}; }
.part h3 { font-size: var(--text-lg); line-height: 1.25; margin: 0; }
.part li p { margin: 0; max-inline-size: 52ch; }
.part h3 a { color: inherit; text-decoration: none; }
.part h3 a:hover { text-decoration: underline; }
.part ul, .part ol { list-style: none; margin: 0; padding: 0; }
.lead-in { font-weight: var(--weight-bold); }
.row-two > .wrap { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: var(--space-${app ? '5' : '7'}); align-items: start; }
.row-two .part-form { background: var(--${app ? 'surface' : 'sunken'}); border-radius: var(--radius); padding: var(--space-5); }
.row-two .part-form h2 { margin-block-end: var(--space-2); font-size: var(--text-xl); }
.row-two .part-form:first-child { background: none; padding: 0; }
.row-two .part-form:first-child h2 { font-size: var(--text-2xl); }
.part-form form .field:last-of-type, .ask form .field:last-of-type { margin-block-end: var(--space-6); }
.form-note { margin: 0 0 var(--space-5); }
.ask { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: var(--space-5) var(--space-7); align-items: start; }
.ask h2 { margin-block-end: var(--space-3); }
.ask-text > p { margin: 0 0 var(--space-5); max-inline-size: 42ch; }
.ask form { background: var(--surface); border: var(--border) solid var(--line); border-radius: var(--radius); padding: var(--space-6) var(--space-5); }
.people > li, .rows > li { display: grid; gap: var(--space-1); padding-block: var(--space-4); border-block-start: 1px solid var(--line); }
.row-cards .people { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-6); }
.row-cards .rows > li { grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr) minmax(0, 2fr); gap: var(--space-5); align-items: baseline; }
.big-facts { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-6); }
.big-facts > li { display: grid; align-content: start; gap: var(--space-1); }
.big-facts h3 { font: var(--weight-bold) var(--text-base)/1.3 var(--font-body); letter-spacing: 0; text-transform: none; font-stretch: normal; }
.big-facts .lead-in { font: var(--weight-heading) var(--text-xl)/1.15 var(--font-heading); letter-spacing: var(--tracking-heading); color: var(--accent-ink); }
.big-facts li > :last-child { margin-block-start: var(--space-1); }
.steps { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-5); }
.steps > li { position: relative; display: grid; align-content: start; gap: var(--space-1); padding-block-start: var(--space-5); border-block-start: 2px solid var(--ink); }
.steps > li::before { content: ""; position: absolute; inset: 0 auto auto 0; translate: 0 -55%; inline-size: 0.75rem; block-size: 0.75rem; border-radius: 50%; background: var(--ink); }
.step-when { font-weight: var(--weight-bold); color: var(--accent-ink); font-variant-numeric: tabular-nums; }
.alerts > li { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 0 var(--space-4); padding-block: var(--space-3); border-block-end: 1px solid var(--line); }
.alerts > li:first-child { border-block-start: 1px solid var(--line); }
.part .alerts h3 { font-size: var(--text-base); }
.alerts .lead-in { color: var(--danger); text-align: end; }
.alerts li > :last-child { grid-column: 1 / -1; color: var(--muted); }
.stories { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: 0 var(--space-7); }
.stories > li { display: grid; align-content: start; gap: var(--space-2); padding-block: var(--space-4); border-block-start: 1px solid var(--ink); }
.stories > li:first-child { grid-row: span 2; }
.stories > li:first-child h3 { font-size: var(--text-3xl); line-height: 1.08; }
.stories .lead-in { color: var(--accent-ink); }
.goals { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-6); }
.goals > li { display: grid; align-content: start; gap: var(--space-2); }
.goal-bar { --size: 0%; block-size: 0.75rem; border-radius: var(--control-small); background: linear-gradient(90deg, var(--data-1) var(--size), var(--sunken) 0); }
.plans { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr)); gap: var(--space-5); }
.plans > li { display: grid; align-content: start; gap: var(--space-1); padding: var(--space-5); background: var(--surface); border: var(--border) solid var(--line); border-radius: var(--radius); }
.plans h3 { margin-block-end: var(--space-4); }
.plans .figure { font-variant-numeric: normal; }
.plans .facts { margin-block-start: var(--space-4); }
.plans .facts div:last-child { border-block-end: 0; }
@media (max-width: 860px) { .row-two > .wrap, .ask, .people, .row-cards .people, .big-facts, .steps, .stories, .goals, .row-cards .rows > li { grid-template-columns: minmax(0, 1fr); } .row-cards .rows > li, .row-cards .people { gap: var(--space-1); } .big-facts, .goals { gap: var(--space-5); } .row-two > .wrap { gap: var(--space-7); } }
@media (max-width: 480px) { .ask form, .row-two .part-form:not(:first-child) { padding: var(--space-4); } }`

return Object.assign(e, { LAYOUTS, sections, sectionsCss }) })();
m[12] = (() => { const e = {};
const { attr, esc } = m[4];
const range = (n) => Array.from({ length: n }, (_, i) => i)

const slots = () => {
  const days = [
    ['Mon', '11 Jan', ['8:20', '11:00', '', '15:40']],
    ['Tue', '12 Jan', ['9:40', '10:20', '13:00', '16:20']],
    ['Wed', '13 Jan', ['', '10:40', '12:20', '']],
    ['Thu', '14 Jan', ['8:00', '', '14:20', '17:00']],
    ['Fri', '15 Jan', ['', '', '13:40', '15:00']]
  ]
  return `<form class="slots">
<p class="slots-next"><strong>First free: Tuesday 12 January, 9:40</strong><br>Anna Wolska, family doctor, room 4</p>
<fieldset><legend>Free times this week</legend>
<div class="slots-week">
${days
  .map(
    ([day, date, times], d) => `<div class="slots-day" role="group" aria-label="${attr(`${day} ${date}`)}"><p><strong>${day}</strong> ${date}</p>
${times.map((t, i) => (t ? `<label><input type="radio" name="slot" value="${d}-${t}"${d === 1 && i === 0 ? ' checked' : ''}><span>${t}</span></label>` : '<span class="slots-gone" aria-hidden="true"></span>')).join('\n')}</div>`
  )
  .join('\n')}
</div></fieldset></form>`
}

const chart = (values, w, hgt, low, high) => {
  const x = (i) => Number(((i / (values.length - 1)) * w).toFixed(1))
  const y = (v) => Number((hgt - ((v - low) / (high - low)) * hgt).toFixed(1))
  return { line: values.map((v, i) => `${i ? 'L' : 'M'}${x(i)} ${y(v)}`).join(''), x, y }
}

const trend = () => {
  const now = [91, 100, 97, 106, 113, 80, 75, 104, 110, 117, 108, 121, 88, 79, 112, 119, 126, 115, 129, 94, 82, 117, 125, 134, 106, 112, 92, 87]
  const was = [90, 96, 98, 102, 107, 82, 73, 100, 104, 109, 108, 113, 85, 78, 106, 110, 116, 111, 120, 89, 81, 108, 114, 120, 112, 121, 91, 83]
  const [a, b] = [chart(now, 620, 180, 40, 140), chart(was, 620, 180, 40, 140)]
  return `<div class="trend">
<div class="trend-now"><p class="label">Orders</p><p class="figure">2,939</p><p><strong>+4%</strong> against the same days of December (2,827). Warszawa and Rzeszów grew, Gdańsk fell.</p>
<ul class="bars" aria-label="Change by shop">
${[
  ['Rzeszów', 60, '+60'],
  ['Warszawa', 89, '+89'],
  ['Kraków', 26, '+26'],
  ['Gdańsk', 63, '−63']
]
  .map(
    ([n, v, t]) => `<li><span>${n}</span><span class="bar${t[0] === '−' ? ' bar-minus' : ''}" style="--size:${v}%"></span><span class="num">${t}</span></li>`
  )
  .join('\n')}
</ul></div>
<figure><figcaption>Orders per day, January 2027 <span class="muted">and December, thin line</span></figcaption>
<svg viewBox="-34 -8 740 222" role="img" aria-label="Line chart. Orders per day rose from 91 on 1 January to 134 on 24 January and fell to 87 on 28 January. December stayed below on most days.">
${[60, 90, 120].map((v) => `<path d="M0 ${a.y(v)}H620" stroke="var(--line)"/><text x="-8" y="${a.y(v) + 4}" text-anchor="end">${v}</text>`).join('')}
<path d="${b.line}" fill="none" stroke="var(--edge)" stroke-width="1.5"/>
<path d="${a.line}" fill="none" stroke="var(--data-1)" stroke-width="3" stroke-linejoin="round"/>
<circle cx="620" cy="${a.y(87)}" r="5" fill="var(--data-1)"/><text x="630" y="${a.y(87) + 5}" class="strong">87 today</text>
<path d="M${a.x(24)} 0V180" stroke="var(--spark)" stroke-width="2" stroke-dasharray="4 4"/><text x="${a.x(24) - 6}" y="4" text-anchor="end">Gdańsk stops sending</text>
${[1, 7, 14, 21, 28].map((d) => `<text x="${a.x(d - 1)}" y="204" text-anchor="middle">${d}</text>`).join('')}
</svg></figure></div>`
}

const code = () => `<div class="code-pair">
<div class="code"><p class="label">1. Ask for a label</p>
<pre tabindex="0"><code><span class="c-name">curl</span> https://api.example.com/labels \\
  -H <span class="c-text">"Key: $PACZKA_KEY"</span> \\
  -d <span class="c-text">'{
    "to": "Ola Nowak, Polna 3, 35-001 Rzeszów",
    "weight": 1200
  }'</span></code></pre></div>
<div class="code"><p class="label">2. You get</p>
<pre tabindex="0"><code>{
  <span class="c-name">"parcel"</span>: <span class="c-text">"PL-4471-0092"</span>,
  <span class="c-name">"label"</span>: <span class="c-text">"https://api.example.com/l/92.pdf"</span>,
  <span class="c-name">"arrives"</span>: <span class="c-text">"2027-01-15"</span>
}</code></pre></div></div>`

const roster = () => {
  const people = [
    ['Kasia', ['7–15', '7–15', '', 'ill', '', '9–17', '']],
    ['Olek', ['', '12–20', '12–20', '7–15', '12–20', '', '']],
    ['Maja', ['12–20', '', '7–15', '12–20', 'off', 'off', '']],
    ['Witek', ['', '', '', '', '7–15', '12–20', '9–17']]
  ]
  const days = ['Mon 11', 'Tue 12', 'Wed 13', 'Thu 14', 'Fri 15', 'Sat 16', 'Sun 17']
  return `<div class="scroll" tabindex="0" role="region" aria-label="Example rota"><table class="roster"><caption>Kawa na Rynku, week 2 <span class="tag tag-spark">1 place to fill</span></caption>
<thead><tr><th scope="col">Who</th>${days.map((d) => `<th scope="col">${d}</th>`).join('')}<th scope="col">Hours</th></tr></thead><tbody>
${people.map(([name, week]) => `<tr><th scope="row">${name}</th>${week.map((s) => `<td>${/^\d/.test(s) ? `<span class="shift${s.startsWith('12') ? ' shift-late' : ''}">${s}</span>` : s ? `<span class="shift shift-${s}">${s === 'ill' ? 'ill' : 'asked off'}</span>` : '<span class="muted" aria-hidden="true">·</span>'}</td>`).join('')}<td class="num">${week.filter((s) => /^\d/.test(s)).length * 8}</td></tr>`).join('\n')}
<tr class="roster-gap"><th scope="row">Free</th><td colspan="3"></td><td></td><td><span class="shift shift-open">9–17, who?</span></td><td></td><td></td><td></td></tr>
</tbody></table></div>`
}

const month = () => {
  const taken = new Set([1, 2, 3, 8, 9, 21, 22, 23, 24, 29, 30])
  const cells = [...Array(5).fill(0), ...range(31).map((d) => d + 1)]
  return `<div class="stay">
<fieldset class="month"><legend>May 2027, free nights</legend>
<div class="month-grid"><span aria-hidden="true">Mo</span><span aria-hidden="true">Tu</span><span aria-hidden="true">We</span><span aria-hidden="true">Th</span><span aria-hidden="true">Fr</span><span aria-hidden="true">Sa</span><span aria-hidden="true">Su</span>
${cells
  .map((d) => {
    if (!d) return '<span></span>'
    const on = d >= 14 && d <= 18
    return `<button type="button"${taken.has(d) ? ' disabled' : ''}${on ? ' aria-pressed="true"' : ''} aria-label="${d} May${taken.has(d) ? ', taken' : ''}">${d}</button>`
  })
  .join('')}
</div></fieldset>
<dl class="sum"><div><dt>Fri 14 to Tue 18 May</dt><dd>4 nights</dd></div><div><dt>By the willow, for two</dt><dd>340 zł × 4</dd></div><div><dt>Wood, linen, cleaning</dt><dd>0 zł</dd></div><div class="sum-total"><dt>Together</dt><dd>1,360 zł</dd></div></dl></div>`
}

const queue = () => {
  const items = [
    ['Lamp flickers after an hour', 'Ewa Nowak', 'yesterday 8:12', 'wait'],
    ['Invoice for a new company', 'Hotel Orzeł', '9:40', ''],
    ['Can I change the address?', 'Adam Lis', '11:05', ''],
    ['Two bowls arrived broken', 'Szkoła nr 5', '13:31', '']
  ]
  return `<div class="queue"><ul class="queue-list">
${items.map(([t, who, when, late], i) => `<li><a href="#main"${i === 0 ? ' aria-current="true"' : ''}><strong>${t}</strong><span>${who}</span><span class="${late ? 'state state-wait' : 'muted'}">${late ? 'Late, ' : ''}${when}</span></a></li>`).join('\n')}
</ul><article class="queue-item"><h2>Lamp flickers after an hour</h2><dl class="facts"><div><dt>From</dt><dd>Ewa Nowak, order 4702</dd></div><div><dt>Bought</dt><dd>12 December, 280 zł</dd></div><div><dt>Under warranty</dt><dd>until December 2028</dd></div></dl>
<blockquote><p>It starts after about an hour. I tried another bulb and another room. Can I bring it to you on Saturday?</p></blockquote>
<p class="actions"><button type="button" class="button">Answer</button> <button type="button" class="button button-quiet">Book a repair</button> <button type="button" class="button button-quiet">Give to somebody</button></p></article></div>`
}

const menu = () => {
  const parts = [
    [
      'To begin',
      [
        ['Sour rye soup with egg', '1, 3', '24'],
        ['Beetroot baked in salt, goat cheese', '7', '29'],
        ['Bread from our oven, butter', '1, 7', '12']
      ]
    ],
    [
      'Then',
      [
        ['Dumplings with buckwheat and mint', '1, 7', '38'],
        ['Trout from Zwierzyń, potatoes, dill', '4, 7', '62'],
        ['Cabbage roasted for four hours', '', '41'],
        ['Duck leg, red cabbage, pear', '', '68']
      ]
    ],
    [
      'After',
      [
        ['Cheesecake without crust', '3, 7', '22'],
        ['Plums, brown butter, oats', '1, 7', '21']
      ]
    ]
  ]
  return `<div class="menu">${parts
    .map(
      ([title, dishes]) =>
        `<section><h2>${title}</h2><ul>${dishes.map(([dish, a, price]) => `<li><span>${dish}${a ? ` <small><span class="visually-hidden">Allergens </span>${a}</small>` : ''}</span><i aria-hidden="true"></i><span class="num">${price} zł</span></li>`).join('')}</ul></section>`
    )
    .join('')}
<p class="menu-key">Allergens: 1 gluten, 3 egg, 4 fish, 7 milk.</p></div>`
}

const lesson = () => {
  const bar = (parts, label) =>
    `<svg viewBox="0 0 240 44" role="img" aria-label="${label}">${range(parts)
      .map(
        (i) =>
          `<rect x="${(240 / parts) * i + 2}" y="2" width="${240 / parts - 4}" height="40" rx="4" fill="var(--${i ? 'sunken' : 'spark'})" stroke="var(--edge)"/>`
      )
      .join('')}</svg>`
  return `<div class="lesson"><ol class="path" aria-label="Lessons">${range(9)
    .map(
      (i) =>
        `<li${i === 4 ? ' aria-current="step"' : ''} class="${i < 4 ? 'path-done' : ''}"><span class="visually-hidden">Lesson </span>${i + 1}<span class="visually-hidden">${i < 4 ? ', done' : i === 4 ? ', now' : ''}</span></li>`
    )
    .join('')}</ol>
<fieldset><legend>Zosia ate one third of a bar of chocolate. Kuba ate one quarter of the same bar. Who ate more?</legend>
<div class="lesson-bars"><p>${bar(3, 'A bar in three parts, one coloured')}one third</p><p>${bar(4, 'A bar in four parts, one coloured')}one quarter</p></div>
<div class="answers"><label><input type="radio" name="answer"><span>Kuba, because 4 is more than 3</span></label><label><input type="radio" name="answer" checked><span>Zosia</span></label><label><input type="radio" name="answer"><span>Both the same</span></label></div></fieldset>
<p class="lesson-hint"><strong>A hint:</strong> would you rather share it with two friends or with three?</p></div>`
}

const account = () => {
  const days = [
    [
      'Today',
      [
        ['Bakery Żarno', 'Food', '−18.40'],
        ['Ola Nowak, for the tickets', 'From a friend', '+120.00']
      ]
    ],
    [
      'Tuesday 12 January',
      [
        ['Bus, monthly', 'Transport', '−94.00'],
        ['Pharmacy on Polna', 'Health', '−36.15'],
        ['Salary', 'Pracownia Ruda', '+5,120.00']
      ]
    ]
  ]
  const spent = [
    ['Home', 1800, 46],
    ['Food', 1120, 29],
    ['Transport', 410, 11],
    ['Other', 545, 14]
  ]
  return `<div class="account"><div>${days.map(([day, rows]) => `<h2 class="label">${day}</h2><ul class="moves">${rows.map(([what, kind, sum]) => `<li><span><strong>${what}</strong><br><span class="muted">${kind}</span></span><span class="num">${sum} zł</span></li>`).join('')}</ul>`).join('')}</div>
<figure><figcaption>Spent in December: 3,875 zł</figcaption><div class="share" aria-hidden="true">${spent.map(([, , p], i) => `<span style="--size:${p};--tone:var(--data-${i + 1})"></span>`).join('')}</div>
<ul class="share-key">${spent.map(([n, v, p], i) => `<li><span class="key" style="--tone:var(--data-${i + 1})"></span>${n}<span class="num">${v.toLocaleString('en')} zł, ${p}%</span></li>`).join('')}</ul></figure></div>`
}

const give = () => {
  const sums = [
    ['20 zł', 'one dog, one warm day'],
    ['50 zł', 'the whole shelter for four hours'],
    ['120 zł', 'a day with the vet']
  ]
  return `<div class="give"><div class="give-goal"><p class="figure">21,400 zł</p><p>of 32,000 zł for the boiler. 10,600 zł to go.</p><progress max="32000" value="21400" aria-label="Collected for the boiler">67%</progress><p class="muted">Counted on 14 January at 12:00.</p></div>
<fieldset><legend>I give, once</legend>${sums.map(([s, what], i) => `<label class="choice"><input type="radio" name="sum"${i === 1 ? ' checked' : ''}><span><strong>${s}</strong> ${what}</span></label>`).join('')}<label class="choice"><input type="radio" name="sum"><span><strong>Another sum</strong></span></label></fieldset></div>`
}

const service =
  () => `<div class="service"><section><h2>You can use it if</h2><ul class="ticks"><li>you are registered in the town</li><li>the car is yours, or you have a paper that you may use it</li><li>you have no unpaid parking fines</li></ul></section>
<section><h2>Have at hand</h2><ul class="ticks"><li>number of the registration document</li><li>a bank card, or 60 zł in cash at the office</li></ul></section>
<dl class="facts"><div><dt>Takes</dt><dd>about 8 minutes</dd></div><div><dt>You get the card</dt><dd>within 7 days, by post</dd></div><div><dt>Changed</dt><dd>4 January 2027: zone C added</dd></div></dl></div>`

const board = () => {
  const rows = [
    ['14:10', 'R-118', 'Lublin', '3', 'Late, 14:50', 'bad'],
    ['14:15', 'R-121', 'Kraków', '1', 'Loading', 'now'],
    ['14:30', 'R-104', 'Mielec, Tarnów', '5', 'Ready', 'ok'],
    ['14:45', 'R-125', 'Warszawa', '2', 'Loading', 'now'],
    ['15:20', 'R-119', 'Košice', '4', 'Waits for papers', 'wait'],
    ['15:30', 'R-130', 'Kielce', '1', 'No driver', 'bad']
  ]
  return `<div class="scroll" tabindex="0" role="region" aria-label="Departures"><table class="board"><caption class="visually-hidden">Departures after 14:05</caption><thead><tr><th scope="col">Time</th><th scope="col">Route</th><th scope="col">To</th><th scope="col" class="num">Dock</th><th scope="col">State</th></tr></thead><tbody>
${rows.map(([t, r, to, dock, state, kind]) => `<tr><td class="board-time">${t}</td><td>${r}</td><td><strong>${to}</strong></td><td class="num">${dock}</td><td><span class="state state-${kind}">${state}</span></td></tr>`).join('\n')}
</tbody></table></div>`
}

const trace = () => {
  const spans = [
    ['gateway', 0, 1240, 'POST /orders', 0],
    ['orders', 38, 1190, 'create order', 1],
    ['stock', 52, 18, 'check 3 things', 2],
    ['orders-db', 84, 1012, 'SELECT … FROM prices', 2],
    ['mail', 1110, 96, 'queue receipt', 2]
  ]
  return `<div class="trace"><pre tabindex="0"><code><span class="muted">$</span> <span class="c-name">sonda</span> record --for 30s
<span class="muted">212 requests, slowest 1,240 ms</span></code></pre>
<table><caption>POST /orders, 1,240 ms</caption><thead class="visually-hidden"><tr><th scope="col">Service</th><th scope="col">When</th><th scope="col">Length</th></tr></thead><tbody>
${spans.map(([who, from, len, what, deep]) => `<tr${len === 1012 ? ' class="trace-slow"' : ''}><th scope="row" style="--deep:${deep}">${who}</th><td><span class="span" style="--from:${((from / 1240) * 100).toFixed(1)}%;--size:${((len / 1240) * 100).toFixed(1)}%"></span><span class="span-what">${esc(what)}</span></td><td class="num">${len.toLocaleString('en')} ms</td></tr>`).join('\n')}
</tbody></table><p class="trace-why"><strong>82% of the time is one query.</strong> prices has no index on product_id.</p></div>`
}

const week = () => {
  const days = [
    ['Mon', 0, 0, 'rest'],
    ['Tue', 6, 6.2, 'done'],
    ['Wed', 0, 0, 'rest'],
    ['Thu', 8, 0, 'today'],
    ['Fri', 0, 0, 'rest'],
    ['Sat', 5, 0, 'hills'],
    ['Sun', 14, 0, 'long, slow']
  ]
  return `<div class="week"><ol>${days.map(([d, planned, done, note]) => `<li${note === 'today' ? ' aria-current="date"' : ''}><span class="week-bar" style="--plan:${planned};--done:${done}"></span><strong>${d}</strong><span class="num">${planned ? `${planned} km` : '–'}</span><span class="muted">${note}</span></li>`).join('')}</ol>
<dl class="week-sum"><div><dt>This week</dt><dd class="figure">6.2 <small>of 33 km</small></dd></div><div><dt>Last week</dt><dd class="figure">31 <small>km</small></dd></div><div><dt>Half marathon</dt><dd class="figure">87 <small>days</small></dd></div></dl></div>`
}

const episodes = () => {
  const list = [
    ['The lift that knows everybody', '10 Jan', '28 min', 'Now with a transcript'],
    ['A field with a runway', '3 Jan', '31 min', 'Gliders above Bezmiechowa'],
    ['Who feeds the cats of block 9', '27 Dec', '24 min', ''],
    ['The last film in Kino Bajka', '20 Dec', '36 min', '']
  ]
  const wave = range(64).map((i) => 6 + Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.31 + 1)) * 34)
  return `<div class="listen"><div class="player"><button type="button" class="play" aria-label="Play The lift that knows everybody"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 4v16l13-8Z" fill="currentColor"/></svg></button>
<svg class="wave" viewBox="0 0 512 84" aria-hidden="true" focusable="false">${wave.map((v, i) => `<rect x="${i * 8}" y="${(42 - v).toFixed(1)}" width="5" height="${(v * 2).toFixed(1)}" rx="2" fill="var(--${i < 19 ? 'spark' : 'band-muted'})"/>`).join('')}</svg><p class="num">8:14 <span>of 28:02</span></p></div>
<ol class="tracks">${list.map(([t, date, len, note], i) => `<li${i === 0 ? ' aria-current="true"' : ''}><a href="#main"><strong>${t}</strong>${note ? `<span class="muted">${note}</span>` : ''}</a><span class="num">${date}</span><span class="num">${len}</span></li>`).join('')}</ol></div>`
}

const market = () => {
  const names = [
    ['Bieszczady Wood', '84.20', '+1.8%'],
    ['San Energy', '21.45', '−6.3%'],
    ['Kolej Galicja', '318.40', '+0.4%'],
    ['Huta Nowa', '8.02', '0.0%'],
    ['Solina Water', '56.10', '−0.9%']
  ]
  const [low, high] = [81, 86]
  const y = (v) => Number((220 - ((v - low) / (high - low)) * 220).toFixed(1))
  let last = 82.4
  const days = range(36).map((i) => {
    const open = last
    const close = Number((open + Math.sin(i * 1.7) * 0.42 + Math.cos(i * 0.6) * 0.16 + 0.05).toFixed(2))
    last = i === 35 ? 84.2 : close
    return [open, last, Math.max(open, last) + 0.12 + Math.abs(Math.sin(i * 2.3)) * 0.2, Math.min(open, last) - 0.1 - Math.abs(Math.cos(i * 1.9)) * 0.2]
  })
  return `<div class="market"><ul class="watch" aria-label="Names you follow">${names.map(([n, p, c], i) => `<li><a href="#main"${i ? '' : ' aria-current="true"'}><strong>${n}</strong><span class="num">${p}</span><span class="num ${c[0] === '+' ? 'up' : c[0] === '−' ? 'down' : 'muted'}">${c}</span></a></li>`).join('')}</ul>
<figure><figcaption><strong>Bieszczady Wood</strong> <span class="figure">84.20</span> <span class="up num">+1.49 today</span></figcaption>
<svg viewBox="0 -6 640 254" role="img" aria-label="Price of Bieszczady Wood today from 9:00 to 14:05, between 81.60 and 85.40 zł, now 84.20. Your order to sell waits at 85.00.">
${[82, 83, 84, 85].map((v) => `<path d="M0 ${y(v)}H588" stroke="var(--line)"/><text x="598" y="${y(v) + 4}">${v}.00</text>`).join('')}
${days.map(([o, c, h, l], i) => `<path d="M${i * 16 + 12} ${y(h)}V${y(l)}" stroke="var(--${c >= o ? 'success' : 'danger'})"/><path d="M${i * 16 + 7} ${y(Math.max(o, c))}h10V${Math.max(y(Math.min(o, c)), y(Math.max(o, c)) + 1.5)}h-10Z" fill="var(--${c >= o ? 'paper' : 'danger'})" stroke="var(--${c >= o ? 'success' : 'danger'})" stroke-width="1.5"/>`).join('')}
<path d="M0 ${y(85)}H588" stroke="var(--spark)" stroke-width="2" stroke-dasharray="6 4"/><text x="4" y="${y(85) - 7}" class="strong">Sell 40 at 85.00</text>
${['9:00', '10:00', '11:00', '12:00', '13:00', '14:00'].map((t, i) => `<text x="${i * 112 + 4}" y="244">${t}</text>`).join('')}</svg></figure>
<form class="ticket"><fieldset><legend class="visually-hidden">Kind of order</legend><label><input type="radio" name="side" value="buy"><span>Buy</span></label><label><input type="radio" name="side" value="sell" checked><span>Sell</span></label></fieldset>
<div class="field"><label for="pieces">Pieces</label><input class="input num" id="pieces" name="pieces" type="number" value="40"></div>
<div class="field"><label for="at">At least, zł</label><input class="input num" id="at" name="at" type="number" step="0.01" value="85.00"></div>
<dl><div><dt>You get</dt><dd class="num">3,400.00 zł</dd></div><div><dt>Fee</dt><dd class="num">6.80 zł</dd></div></dl><button type="submit" class="button">Check the order</button></form></div>`
}

const talk = () => `<form class="talk"><p class="talk-where"><strong>At the bar in Bologna</strong> <span class="muted">sentence 4 of 12</span></p>
<div class="talk-say" lang="it"><p>Buongiorno! Cosa prende?</p><small lang="en">Good morning! What will you have?</small></div>
<div class="talk-say talk-you" lang="it"><p>Un caffè, <span class="talk-gap">per favore</span>.</p><small lang="en">A coffee, please.</small></div>
<fieldset><legend>Which word fits the gap?</legend><div class="talk-words">${['per favore', 'prego', 'scusi']
  .map((w, i) => `<label lang="it"><input type="radio" name="word" value="${w}"${i ? '' : ' checked'}><span>${w}</span></label>`)
  .join('')}</div></fieldset>
<p class="talk-note"><strong>Right.</strong> “Prego” is what the barista says back.</p></form>`

const facade = () => {
  const flats = [
    [10, 78, '819,000', 'sold'],
    [11, 52, '572,000', 'sold'],
    [12, 64, '694,000', 'free'],
    [7, 78, '804,000', 'free'],
    [8, 52, '561,000', 'sold'],
    [9, 64, '679,000', 'now'],
    [4, 78, '789,000', 'sold'],
    [5, 52, '549,000', 'kept'],
    [6, 64, '664,000', 'free'],
    [1, 78, '815,000', 'sold'],
    [2, 52, '538,000', 'free'],
    [3, 64, '688,000', 'sold']
  ]
  const word = { sold: 'sold', kept: 'reserved', free: 'free', now: 'free' }
  return `<div class="facade"><div class="house" role="group" aria-label="Choose a flat"><span class="roof" aria-hidden="true"></span>
${flats.map(([n, m, , state]) => `<button type="button" class="flat flat-${state}"${state === 'sold' ? ' disabled' : ''}${state === 'now' ? ' aria-pressed="true"' : ''}><b><span class="visually-hidden">Flat </span>${n}</b> <span>${m} m²</span> <small>${word[state]}</small></button>`).join('\n')}</div>
<dl class="facts"><div><dt>Flat 9</dt><dd>second floor, three rooms, 64 m²</dd></div><div><dt>Outside</dt><dd>balcony 8 m², to the garden</dd></div><div><dt>Price</dt><dd>679,000 zł, 10,609 zł per m²</dd></div></dl></div>`
}

const FIELDSET = 'fieldset{border:0;margin:0;padding:0;min-inline-size:0}legend{font-weight:600;padding:0;margin-block-end:var(--space-3)}'
const CODE =
  '.code pre,.trace pre{background:var(--sunken);border:1px solid var(--line);border-radius:var(--radius);padding:var(--space-4);margin:0;overflow-x:auto;font-size:var(--text-sm);line-height:1.6}.c-name{color:var(--accent-ink);font-weight:600}.c-text{color:var(--success)}'

const SIGNATURES = {
  slots: {
    html: slots(),
    css: `${FIELDSET}
.slots{background:var(--surface);border:var(--border) solid var(--line);border-radius:var(--radius);padding:var(--space-5)}
.slots-next{margin:0 0 var(--space-4);padding-block-end:var(--space-4);border-block-end:1px solid var(--line)}
.slots-week{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:var(--space-2)}
.slots-day{display:grid;gap:var(--space-2);align-content:start}
.slots-day p{margin:0;font-size:var(--text-sm);line-height:1.3}
.slots-day strong{display:block}
.slots label span,.slots-gone{display:grid;place-items:center;min-block-size:var(--target);border-radius:var(--control);font-weight:600;font-variant-numeric:tabular-nums}
.slots label span{border:1px solid var(--edge);background:var(--paper);cursor:pointer}
.slots label span:hover{background:var(--soft);color:var(--on-soft)}
.slots-gone{background:var(--sunken)}
.slots input{position:absolute;opacity:0}
.slots label{position:relative}
.slots input:checked+span{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}
.slots input:focus-visible+span{outline:3px solid var(--focus);outline-offset:2px}
@media (max-width:480px){.slots{padding:var(--space-4)}.slots-week{gap:var(--space-1)}.slots-day{font-size:var(--text-sm)}}`
  },
  trend: {
    html: trend(),
    css: `.trend{display:grid;grid-template-columns:minmax(15rem,1fr) minmax(0,2.4fr);gap:var(--space-6);align-items:end}
.trend figure{margin:0}
.trend figcaption{font-weight:600;margin-block-end:var(--space-3)}
.trend svg{inline-size:100%;block-size:auto;overflow:visible}
.trend text{font-size:0.75rem;fill:var(--muted);font-family:var(--font-body)}
.trend .strong{fill:var(--ink);font-weight:700}
.bars{list-style:none;margin:var(--space-4) 0 0;padding:0;display:grid;gap:var(--space-2);font-size:var(--text-sm)}
.bars li{display:grid;grid-template-columns:5.5rem 1fr 3rem;gap:var(--space-3);align-items:center}
.bars .num{text-align:end}
.bar{block-size:.75rem;inline-size:var(--size);background:var(--data-1)}
.bar-minus{background:repeating-linear-gradient(135deg,var(--danger) 0 3px,transparent 3px 6px);border:1px solid var(--danger)}
@media (max-width:760px){.trend{grid-template-columns:minmax(0,1fr)}.trend text{font-size:1.125rem}}`
  },
  code: {
    html: code(),
    css: `${CODE}
.code-pair{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--space-5)}
.code .label{margin:0 0 var(--space-2)}`
  },
  roster: {
    html: roster(),
    css: `.roster{font-size:var(--text-sm);min-inline-size:46rem}
.roster td,.roster th{padding:var(--space-2);text-align:start;vertical-align:middle}
.roster td.num{text-align:end}
.shift{display:block;padding:var(--space-2) var(--space-3);border-radius:var(--control-small);background:var(--soft);color:var(--on-soft);font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}
.shift-late{background:var(--accent);color:var(--on-accent)}
.shift-ill{background:var(--danger-soft);color:var(--danger)}
.shift-off{background:none;color:var(--muted);font-weight:400;box-shadow:inset 0 0 0 1px var(--line)}
.shift-open{background:none;color:var(--ink);box-shadow:inset 0 0 0 2px var(--spark);white-space:nowrap}`
  },
  month: {
    html: month(),
    css: `${FIELDSET}
.stay{display:grid;gap:var(--space-5);background:var(--surface);border:var(--border) solid var(--line);border-radius:var(--radius);padding:var(--space-5)}
.month-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:2px}
.month-grid>span{text-align:center;font-size:var(--text-sm);color:var(--muted);padding-block-end:var(--space-2)}
.month button{min-block-size:var(--target);border:0;background:none;color:var(--ink);font:inherit;font-variant-numeric:tabular-nums;border-radius:var(--control-small);cursor:pointer}
.month button:hover{background:var(--soft);color:var(--on-soft)}
.month button:disabled{color:var(--muted);text-decoration:line-through;background:none;cursor:default}
.month button[aria-pressed=true]{background:var(--accent);color:var(--on-accent);border-radius:0;font-weight:700}
.sum{margin:0;display:grid;gap:var(--space-2)}
.sum div{display:flex;justify-content:space-between;gap:var(--space-4)}
.sum dd{margin:0;font-variant-numeric:tabular-nums}
.sum-total{border-block-start:2px solid var(--ink);padding-block-start:var(--space-3);font-weight:700;font-size:var(--text-lg)}`
  },
  queue: {
    html: queue(),
    css: `.queue{display:grid;grid-template-columns:minmax(16rem,1fr) minmax(0,1.7fr);border:1px solid var(--line);border-radius:var(--radius);background:var(--surface);overflow:hidden}
.queue-list{list-style:none;margin:0;padding:0;border-inline-end:1px solid var(--line)}
.queue-list a{display:grid;gap:2px;padding:var(--space-4);color:var(--ink);text-decoration:none;border-block-end:1px solid var(--line);font-size:var(--text-sm)}
.queue-list a:hover{background:var(--sunken)}
.queue-list a[aria-current]{background:var(--soft);color:var(--on-soft);box-shadow:inset 4px 0 0 var(--accent)}
.queue-item{padding:var(--space-5)}
.queue-item h2{font-size:var(--text-xl);margin:0 0 var(--space-4)}
.queue blockquote{margin:var(--space-4) 0;padding:var(--space-4);background:var(--sunken);border-radius:var(--control-small)}
.queue blockquote p{margin:0}
@media (max-width:760px){.queue{grid-template-columns:minmax(0,1fr)}.queue-list{border-inline-end:0}}`
  },
  menu: {
    html: menu(),
    css: `.menu{columns:22rem 2;column-gap:var(--space-7)}
.menu section{margin-block-end:var(--space-6)}
.menu li{break-inside:avoid}
.menu h2{font-size:var(--text-xl);margin:0 0 var(--space-3);break-after:avoid}
.menu ul{list-style:none;margin:0;padding:0;display:grid;gap:var(--space-3)}
.menu li{display:flex;align-items:baseline;gap:var(--space-2)}
.menu i{flex:1;min-inline-size:1rem;border-block-end:2px dotted var(--edge)}
.menu small{color:var(--muted);font-size:var(--text-sm)}
.menu .num{font-weight:700;white-space:nowrap}
.menu-key{color:var(--muted);font-size:var(--text-sm)}`
  },
  lesson: {
    html: lesson(),
    css: `${FIELDSET}
.lesson{background:var(--surface);border:var(--border) solid var(--line);border-radius:var(--radius);padding:var(--space-5);display:grid;gap:var(--space-5)}
.lesson legend{font-size:var(--text-lg);line-height:1.4}
.path{list-style:none;margin:0;padding:0;display:flex;gap:var(--space-2);flex-wrap:wrap}
.path li{display:grid;place-items:center;inline-size:2.25rem;block-size:2.25rem;border-radius:var(--control);border:1px solid var(--edge);font-weight:700;font-size:var(--text-sm)}
.path-done{background:var(--soft);color:var(--on-soft)}
.path [aria-current]{background:var(--accent);color:var(--on-accent);border-color:var(--accent)}
.lesson-bars{display:grid;grid-template-columns:1fr 1fr;gap:var(--space-4);margin-block-end:var(--space-5)}
.lesson-bars p{margin:0;display:grid;gap:var(--space-2)}
.lesson-bars svg{inline-size:100%;block-size:auto}
.answers{display:grid;gap:var(--space-2)}
.answers label{display:flex;gap:var(--space-3);align-items:center;min-block-size:var(--target);padding:var(--space-2) var(--space-4);border:1px solid var(--edge);border-radius:var(--control);cursor:pointer}
.answers label:has(:checked){border-color:var(--accent-ink);box-shadow:inset 0 0 0 1px var(--accent-ink);background:var(--soft);color:var(--on-soft)}
.answers input{accent-color:var(--accent);inline-size:1.2rem;block-size:1.2rem}
.lesson-hint{margin:0;color:var(--muted)}`
  },
  account: {
    html: account(),
    css: `.account{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:var(--space-6)}
.moves{list-style:none;margin:var(--space-2) 0 var(--space-5);padding:0}
.moves li{display:flex;justify-content:space-between;gap:var(--space-4);align-items:baseline;padding-block:var(--space-3);border-block-start:1px solid var(--line)}
.moves .num{font-weight:600;white-space:nowrap}
.account figure{margin:0;align-self:start}
.account figcaption{font-weight:600}
.share{display:flex;gap:2px;block-size:2.5rem;margin-block:var(--space-4);border-radius:var(--control-small);overflow:hidden}
.share span{flex:var(--size);background:var(--tone)}
.share-key{list-style:none;margin:0;padding:0;display:grid;gap:var(--space-3)}
.share-key li{display:flex;gap:var(--space-3);align-items:center}
.share-key .num{margin-inline-start:auto}
.key{inline-size:.9rem;block-size:.9rem;background:var(--tone);border-radius:2px}
@media (max-width:760px){.account{grid-template-columns:minmax(0,1fr)}}`
  },
  give: {
    html: give(),
    css: `${FIELDSET}
.give{display:grid;gap:var(--space-5);background:var(--surface);border:var(--border) solid var(--line);border-radius:var(--radius);padding:var(--space-5)}
.give p{margin:0 0 var(--space-2)}
.give progress{appearance:none;inline-size:100%;block-size:1.25rem;border:1px solid var(--edge);background:var(--sunken);border-radius:var(--control-small);overflow:hidden}
.give progress::-webkit-progress-bar{background:var(--sunken)}
.give progress::-webkit-progress-value{background:var(--accent)}
.give progress::-moz-progress-bar{background:var(--accent)}
.choice{display:flex;gap:var(--space-3);align-items:center;min-block-size:var(--target);padding:var(--space-2) var(--space-4);border:1px solid var(--edge);border-radius:var(--control);margin-block-end:var(--space-2);cursor:pointer}
.choice:has(:checked){background:var(--soft);color:var(--on-soft);border-color:var(--accent-ink);box-shadow:inset 0 0 0 1px var(--accent-ink)}
.choice input{accent-color:var(--accent);inline-size:1.2rem;block-size:1.2rem;flex:none}`
  },
  service: {
    html: service(),
    css: `.service{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:var(--space-5) var(--space-7)}
.service h2{font-size:var(--text-lg);margin:0 0 var(--space-3)}
.service .facts{grid-column:1/-1}
.ticks{margin:0;padding-inline-start:1.2em;display:grid;gap:var(--space-2)}
.ticks li::marker{content:"– "}
@media (max-width:760px){.service{grid-template-columns:minmax(0,1fr)}}`
  },
  board: {
    html: board(),
    css: `.board{font-size:var(--text-lg);min-inline-size:36rem}
.board-time{font-family:var(--font-heading);font-weight:var(--weight-heading);font-size:var(--text-2xl);line-height:1;font-variant-numeric:tabular-nums}
.board td{vertical-align:middle}`
  },
  trace: {
    html: trace(),
    css: `${CODE}
.trace{display:grid;gap:var(--space-4)}
.trace table{font-size:var(--text-sm);background:var(--surface)}
.trace caption{font-family:var(--font-mono)}
.trace th[scope=row]{font-family:var(--font-mono);font-weight:500;padding-inline-start:calc(var(--space-3) + var(--deep)*1rem);inline-size:9rem;overflow-wrap:anywhere}
.trace td:nth-child(2){position:relative}
.span{display:block;block-size:.7rem;margin-inline-start:var(--from);inline-size:max(var(--size),3px);background:var(--data-1);border-radius:1px}
.span-what{display:block;color:var(--muted);font-size:var(--text-xs);margin-inline-start:min(var(--from),55%)}
.trace .num{white-space:nowrap}
.trace-slow .span{background:var(--spark);outline:1px solid var(--ink)}
.trace-slow .num{font-weight:700}
.trace-why{margin:0}
@media (max-width:480px){.trace th[scope=row]{inline-size:6rem}}`
  },
  week: {
    html: week(),
    css: `.week ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:var(--space-2)}
.week li{display:grid;gap:2px;align-content:end;font-size:var(--text-sm)}
.week strong{font-size:var(--text-base)}
.week-bar{display:block;block-size:9rem;background:linear-gradient(to top,var(--data-1) calc(var(--done)*7%),var(--soft) 0 calc(var(--plan)*7%),transparent 0);border-block-end:3px solid var(--ink)}
.week [aria-current]{background:var(--accent);color:var(--on-accent);padding:var(--space-2) calc(var(--space-2)*.5);margin:calc(var(--space-2)*-1) calc(var(--space-2)*-.5);border-radius:var(--control-small)}
.week [aria-current] .muted{color:inherit}
.week [aria-current] .week-bar{border-color:currentColor}
.week-sum{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--space-4);margin:var(--space-6) 0 0}
.week-sum dd{margin:0}
.week-sum small{font-size:.4em;font-weight:500;font-family:var(--font-body)}
@media (max-width:480px){.week li{font-size:var(--text-xs)}.week ol{gap:var(--space-1)}.week .figure{font-size:var(--text-2xl)}.week li .muted{display:none}}`
  },
  episodes: {
    html: episodes(),
    css: `.player{display:grid;grid-template-columns:auto minmax(0,1fr);gap:var(--space-4) var(--space-5);align-items:center;background:var(--band);color:var(--on-band);border-radius:var(--radius);padding:var(--space-5)}
.player p{margin:0;grid-column:2}
.player p span{color:var(--band-muted)}
.play{inline-size:4.5rem;block-size:4.5rem;border-radius:999px;border:0;background:var(--spark);color:var(--on-spark);display:grid;place-items:center;cursor:pointer}
.play:focus-visible{outline-color:var(--band-focus)}
.play svg{inline-size:2rem}
.wave{inline-size:100%;block-size:auto;display:block}
.tracks{list-style:none;margin:var(--space-4) 0 0;padding:0}
.tracks li{display:grid;grid-template-columns:minmax(0,1fr) 4rem 4rem;gap:var(--space-4);align-items:baseline;padding-block:var(--space-3);border-block-end:1px solid var(--line)}
.tracks a{color:var(--ink);text-decoration:none;display:grid}
.tracks a:hover strong{text-decoration:underline}
.tracks .num{text-align:end;font-size:var(--text-sm)}`
  },
  market: {
    html: market(),
    css: `${FIELDSET}
.market{display:grid;grid-template-columns:minmax(12rem,1fr) minmax(0,3fr) minmax(12rem,1fr);border:1px solid var(--line);border-radius:var(--radius);background:var(--surface)}
.market figure{margin:0;padding:var(--space-4);border-inline:1px solid var(--line)}
.market figcaption{display:flex;flex-wrap:wrap;align-items:baseline;gap:var(--space-1) var(--space-4);margin-block-end:var(--space-4)}
.market svg{display:block;inline-size:100%;block-size:auto}
.market text{font-size:.75rem;fill:var(--muted);font-family:var(--font-body)}
.market .strong{fill:var(--ink);font-weight:700}
.up{color:var(--success)}.down{color:var(--danger)}
.watch{list-style:none;margin:0;padding:0}
.watch a{display:grid;grid-template-columns:minmax(0,1fr) auto;padding:var(--space-3) var(--space-4);border-block-end:1px solid var(--line);color:var(--ink);text-decoration:none}
.watch strong{grid-column:1/-1}
.watch a:hover{background:var(--sunken)}
.watch [aria-current]{background:var(--soft);color:var(--on-soft)}
.watch [aria-current] .num{color:inherit}
.ticket{display:grid;align-content:start;gap:var(--space-4);padding:var(--space-4)}
.ticket .field{margin:0}
.ticket fieldset{display:grid;grid-template-columns:1fr 1fr}
.ticket fieldset label{position:relative}
.ticket fieldset input{position:absolute;opacity:0}
.ticket fieldset span{display:grid;place-items:center;min-block-size:var(--target);border:1px solid var(--edge);cursor:pointer}
.ticket input:checked+span{background:var(--ink);border-color:var(--ink);color:var(--paper);font-weight:var(--weight-bold)}
.ticket input:focus-visible+span{outline:3px solid var(--focus);outline-offset:2px}
.ticket dl{display:grid;gap:var(--space-1);margin:0}
.ticket dl div{display:flex;justify-content:space-between}
.ticket dd{margin:0;font-weight:var(--weight-bold)}
@media (max-width:1100px){.market{grid-template-columns:minmax(0,1fr)}.market figure{border-inline:0;border-block-end:1px solid var(--line)}.market text{font-size:1rem}}`
  },
  talk: {
    html: talk(),
    css: `${FIELDSET}
.talk{display:grid;gap:var(--space-4);background:var(--surface);color:var(--ink);border:var(--border) solid var(--line);border-radius:var(--radius);padding:var(--space-5)}
.talk p{margin:0}
.talk-where{display:flex;flex-wrap:wrap;justify-content:space-between;gap:0 var(--space-4);padding-block-end:var(--space-3);border-block-end:1px solid var(--line)}
.talk-say{justify-self:start;max-inline-size:85%;padding:var(--space-3) var(--space-4);background:var(--sunken);border-radius:var(--radius)}
.talk-say p{font-size:var(--text-lg)}
.talk-say small{font-size:var(--text-sm)}
.talk-you{justify-self:end;background:var(--soft);color:var(--on-soft)}
.talk-gap{border-block-end:2px solid;font-weight:var(--weight-bold)}
.talk-words{display:flex;flex-wrap:wrap;gap:var(--space-2)}
.talk-words label{position:relative}
.talk-words input{position:absolute;opacity:0}
.talk-words span{display:grid;place-items:center;min-block-size:var(--target);padding-inline:var(--space-4);border:1px solid var(--edge);border-radius:var(--control);cursor:pointer}
.talk-words span:hover{background:var(--sunken)}
.talk-words input:checked+span{background:var(--accent);border-color:var(--accent);color:var(--on-accent);font-weight:var(--weight-bold)}
.talk-words input:focus-visible+span{outline:3px solid var(--focus);outline-offset:2px}
.talk-note strong{color:var(--success)}`
  },
  facade: {
    html: facade(),
    css: `.facade{display:grid;gap:var(--space-5)}
.house{display:grid;grid-template-columns:1.2fr .85fr 1fr;gap:3px;padding:3px;background:var(--ink);border-block-end:6px solid var(--ink)}
.roof{grid-column:1/-1;block-size:.75rem;margin:-3px -12px 0;background:var(--ink)}
.flat{display:grid;grid-template-columns:auto 1fr;gap:0 var(--space-3);align-items:baseline;justify-items:start;min-block-size:5.25rem;align-content:center;padding:var(--space-3);border:0;background:var(--surface);color:var(--ink);font:inherit;text-align:start;cursor:pointer}
.flat b{font:var(--weight-heading) var(--text-xl)/1 var(--font-heading)}
.flat small{grid-column:1/-1;font-size:var(--text-sm)}
.flat-free:hover{background:var(--soft);color:var(--on-soft)}
.flat-sold{background:var(--sunken);color:var(--muted);cursor:default}
.flat-kept{background:repeating-linear-gradient(135deg,var(--surface) 0 8px,var(--sunken) 8px 12px)}
.flat-now{background:var(--accent);color:var(--on-accent)}
.flat:focus-visible{outline-offset:-6px;outline-color:currentColor}
@media (max-width:480px){.flat{padding:var(--space-2);grid-template-columns:minmax(0,1fr)}}`
  }
}

return Object.assign(e, { SIGNATURES }) })();
m[13] = (() => { const e = {};
const { FONTS } = m[9];
const { PAGES } = m[7];
const { PHOTOS } = m[5];
const { sections, sectionsCss } = m[11];
const { SIGNATURES } = m[12];
const { attr, esc } = m[4];
function fontsUrl(s) {
  const families = new Map([
    [s.type.heading.family, [s.type.heading.weight]],
    [s.type.body.family, []],
    [s.type.mono, []]
  ])
  families.get(s.type.body.family).push(s.type.body.weight, s.type.body.bold)
  families.get(s.type.mono).push(400, 600)
  const query = [...families].map(([family, weights]) => {
    const axes = FONTS[family].axes
    const range = /wght (\d+)\.\.(\d+)/.exec(axes)
    const width = /wdth ([\d.]+)\.\.([\d.]+)/.exec(axes)
    const name = `family=${encodeURIComponent(family).replace(/%20/g, '+')}`
    if (!range) {
      const cuts = axes.split(' ').filter((n) => /^\d+$/.test(n))
      return cuts.length < 2 ? name : `${name}:wght@${cuts.join(';')}`
    }
    const wanted = weights.map((w) => Math.min(Number(range[2]), Math.max(Number(range[1]), w)))
    const [least, most] = [Math.min(...wanted), Math.max(...wanted)]
    const span = least === most ? least : `${least}..${most}`
    return width && family === s.type.heading.family && s.type.heading.width ? `${name}:wdth,wght@${width[1]}..${width[2]},${span}` : `${name}:wght@${span}`
  })
  return `https://fonts.googleapis.com/css2?${query.join('&')}&display=swap`
}

function layoutCss(s, frame) {
  const { shape } = s.style
  const center = shape.align === 'center'
  const flat = frame.app
  return `.wrap { inline-size: min(76rem, 100% - 2 * var(--gutter)); margin-inline: auto; }
:root { --gutter: clamp(1rem, 4vw, 3rem); }
.strip { --strip-back: #101113; --strip-text: #f2f3f4; --strip-edge: #8a8f98; --strip-ring: #ffd54a; display: flex; flex-wrap: wrap; gap: var(--space-2) var(--space-4); align-items: center; padding: var(--space-2) var(--gutter); background: var(--strip-back); color: var(--strip-text); font: 500 0.875rem/1.4 system-ui, sans-serif; }
.strip p { margin: 0 auto 0 0; }
.strip button { min-block-size: 2rem; padding: 0 var(--space-3); border: 1px solid var(--strip-edge); border-radius: 4px; background: none; color: inherit; font: inherit; cursor: pointer; }
.strip button[aria-pressed="true"] { background: var(--strip-text); color: var(--strip-back); }
.strip button:focus-visible { outline: 3px solid var(--strip-ring); }
.skip { position: absolute; inset: 0 auto auto 0; transform: translateY(-120%); background: var(--surface); color: var(--ink); padding: var(--space-3) var(--space-4); z-index: 1; }
.skip:focus { transform: none; }

.site-nav ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 0 var(--space-5); }
.site-nav a { display: inline-flex; align-items: center; min-block-size: var(--target); color: inherit; text-decoration: none; font-weight: 500; }
.site-nav a:hover { text-decoration: underline; text-decoration-thickness: 2px; }
.site-nav a[aria-current] { text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 0.4em; text-decoration-color: ${shape.nav === 'band' ? 'currentColor' : 'var(--accent-ink)'}; }
.brand { font-family: var(--font-heading); font-weight: var(--weight-heading); font-size: var(--text-xl); letter-spacing: var(--tracking-heading); line-height: 1.1; margin: 0; }
${
  flat
    ? `.app { display: grid; grid-template-columns: 14rem minmax(0, 1fr); }
.site-head { ${shape.nav === 'band' || s.palette.page !== 'dark' ? 'background: var(--band); color: var(--on-band);' : 'background: var(--sunken);'} padding: var(--space-5) var(--space-4); }
.site-head .brand { margin: 0 var(--space-3) var(--space-5); }
.site-nav ul { display: grid; gap: 2px; }
.site-nav a { display: flex; padding-inline: var(--space-3); border-radius: var(--control-small); }
.site-nav a[aria-current] { background: var(--paper); color: var(--ink); text-decoration: none; }
.site-head :focus-visible { outline-color: ${shape.nav === 'band' || s.palette.page !== 'dark' ? 'var(--band-focus)' : 'var(--focus)'}; }
.app main { padding: var(--space-6) var(--gutter) var(--space-7); display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--space-6); }
.app main .wrap { inline-size: 100%; }
.hero { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--space-5); }
.hero-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: var(--space-4); }
.hero h1 { font-size: var(--text-3xl); margin: 0 0 var(--space-1); }
.hero p { margin: 0; }
.foot { grid-column: 1 / -1; }
@media (max-width: 860px) { .app { grid-template-columns: minmax(0, 1fr); } .site-nav ul { display: flex; flex-wrap: wrap; } .site-head .brand { margin-block-end: var(--space-2); } .site-head { padding-block: var(--space-3); } }`
    : `${
        shape.nav === 'masthead'
          ? `.site-head .wrap { padding-block: var(--space-5) 0; text-align: center; }
.site-head .brand { font-size: var(--text-3xl); margin-block-end: var(--space-4); }
.site-nav { border-block: 1px solid var(--ink); }
.site-nav ul { justify-content: center; }`
          : `.site-head${shape.nav === 'band' ? ' { background: var(--band); color: var(--on-band); }\n.site-head :focus-visible { outline-color: var(--band-focus); }\n.site-head' : ''} .wrap { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: var(--space-2) var(--space-6); padding-block: var(--space-4); }`
      }
${shape.motif === 'stripe' ? '.site-head { border-block-end: 8px solid var(--spark); }' : ''}
.hero { padding-block: var(--space-7); }
.hero h1 { font-size: var(--text-display); margin: 0; overflow-wrap: break-word; }
.lead { font-size: var(--text-lg); max-inline-size: 46ch; margin: var(--space-4) 0 var(--space-5); }
${HERO[shape.hero]}
${shape.hero === 'split' && shape.card === 'fill' ? BANDED : ''}
${center && shape.hero !== 'index' ? '.hero-text { text-align: center; display: grid; justify-items: center; }\n.hero-text .actions { justify-content: center; }' : ''}
${shape.motif === 'grid' ? '.hero { background-image: linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px); background-size: 40px 40px; background-position: center top; }\n.hero-text { background: var(--paper); padding: var(--space-5); margin: calc(var(--space-5) * -1) max(var(--space-5) * -1, var(--gutter) * -1); }' : ''}
${shape.motif === 'ticks' ? '.signature { border-block-start: 3px dashed var(--edge); padding-block-start: var(--space-6); }' : ''}
${shape.motif === 'numbers' ? 'main { counter-reset: part; }\n.part h2, .ask h2 { counter-increment: part; }\n.part h2::before, .ask h2::before { content: counter(part) " "; color: var(--muted); font-weight: 400; }' : ''}`
}
.cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-5); }
${sectionsCss(flat)}
.foot { background: var(--band); color: var(--on-band); padding-block: var(--space-6); }
.foot .wrap { display: flex; flex-wrap: wrap; justify-content: space-between; gap: var(--space-4) var(--space-7); }
.foot p { margin: 0; }
.foot .muted { color: var(--band-muted); }
@media (max-width: 760px) { .cards { grid-template-columns: minmax(0, 1fr) !important; } }

.system { padding-block: var(--space-7); border-block-start: 1px solid var(--line); }
.system h2 { font-size: var(--text-2xl); margin: 0 0 var(--space-4); }
.system h3.small { font-size: var(--text-base); font-family: var(--font-body); font-weight: var(--weight-bold); letter-spacing: 0; font-stretch: normal; text-transform: none; margin: 0 0 var(--space-3); }
.system section { margin-block-end: var(--space-7); }
.states { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-6); }
.dialog-shown { background: var(--scrim); padding: var(--space-6); display: grid; place-items: center; border-radius: var(--radius); }
.dialog-shown .dialog { position: static; margin: 0; }
.swatches { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(10rem, 1fr)); gap: var(--space-3); }
.swatches li { display: grid; align-content: space-between; min-block-size: 7rem; padding: var(--space-3); border: 1px solid var(--line); border-radius: var(--control-small); font-size: var(--text-sm); line-height: 1.35; }
.swatches b { display: block; }
.specimen { display: grid; gap: var(--space-4); margin: 0; }
.specimen div { display: grid; grid-template-columns: 9rem minmax(0, 1fr); gap: var(--space-4); align-items: baseline; }
.specimen dt { font-size: var(--text-sm); color: var(--muted); }
.specimen dd { margin: 0; overflow-wrap: anywhere; }
.scale { display: flex; flex-wrap: wrap; gap: var(--space-4); align-items: end; list-style: none; margin: 0; padding: 0; font-size: var(--text-sm); }
.scale i { display: block; background: var(--accent); margin-block-end: var(--space-1); }
@media (max-width: 760px) { .states { grid-template-columns: minmax(0, 1fr); } .specimen div { grid-template-columns: minmax(0, 1fr); gap: 0; } .dialog-shown { padding: var(--space-3); } }`
}

const BANDED = `.hero { background: var(--band); }
.hero-text { color: var(--on-band); }
.hero-text .button-quiet { color: var(--on-band); border-color: currentColor; }
.hero-text :focus-visible { outline-color: var(--band-focus); }`

const HERO = {
  split: `.hero .wrap { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); gap: var(--space-7); align-items: start; }
.hero h1 { font-size: min(var(--text-display), 4rem); }
@media (max-width: 960px) { .hero .wrap { grid-template-columns: minmax(0, 1fr); gap: var(--space-6); } }`,
  stack: `.hero .wrap { display: grid; gap: var(--space-7); }
.hero h1 { max-inline-size: 16ch; }`,
  panel: `.hero { padding-block-start: var(--space-4); }
.hero-text { background: var(--band); color: var(--on-band); border-radius: var(--radius); padding: var(--space-7) var(--space-6) calc(var(--space-7) + 2rem); }
.hero-text .button-quiet { background: transparent; color: var(--on-band); border-color: currentColor; }
.hero-text .button-quiet:hover { background: var(--on-band); color: var(--band); }
.hero-text .button:not(.button-quiet) { background: var(--on-band); color: var(--band); border-color: var(--on-band); }
.hero-text :focus-visible { outline-color: var(--band-focus); }
.hero h1 { max-inline-size: 18ch; }
.signature { background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); padding: var(--space-5); margin: -2rem var(--space-6) 0; }
@media (max-width: 760px) { .hero-text { padding: var(--space-6) var(--space-4) var(--space-7); } .signature { margin-inline: 0; padding: var(--space-4); margin-block-start: var(--space-4); } }`,
  poster: `.hero { padding-block: var(--space-6); }
.hero h1 { line-height: 0.95; padding-block-end: var(--space-5); border-block-end: var(--border-strong) solid var(--ink); }
.hero-more { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: 0 var(--space-6); }
.hero-more .actions { margin-block-end: var(--space-5); }
.signature { margin-block-start: var(--space-6); }`,
  index: `.hero .wrap { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 3fr); gap: var(--space-5) var(--space-6); }
.hero-text { display: contents; }
.hero h1 { grid-column: 1 / -1; max-inline-size: 22ch; }
.hero-more { grid-column: 1; }
.lead { margin-block-start: 0; font-size: var(--text-base); }
@media (max-width: 860px) { .hero .wrap { grid-template-columns: minmax(0, 1fr); } }`,
  plain: `.hero .wrap { display: grid; gap: var(--space-6); }
.hero h1 { font-size: min(var(--text-display), 3.5rem); max-inline-size: 24ch; }
.lead { max-inline-size: 58ch; margin-block: var(--space-3) var(--space-4); }`
}

function table(t) {
  const klass = (i) => (t.num.includes(i) ? ' class="num"' : '')
  const cell = (value, i) => {
    if (t.state?.[0] === i && t.state[1][value]) return `<span class="state state-${t.state[1][value]}">${esc(value)}</span>`
    return t.code?.includes(i) ? `<code>${esc(value)}</code>` : esc(value)
  }
  const row = (r) => `<tr>${r.map((v, i) => (i ? `<td${klass(i)}>${cell(v, i)}</td>` : `<th scope="row"${klass(i)}>${cell(v, i)}</th>`)).join('')}</tr>`
  return `<div class="scroll" tabindex="0" role="group" aria-label="${attr(t.title)}"><table>
<thead><tr>${t.head.map((h, i) => `<th scope="col"${klass(i)}>${esc(h)}</th>`).join('')}</tr></thead>
<tbody>
${t.rows.map(row).join('\n')}
</tbody>${t.sum ? `\n<tfoot>${row(t.sum)}</tfoot>` : ''}</table></div>`
}

function field([id, label, type, autocomplete, hint, value, error]) {
  const ids = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean)
  const shared = `class="input" id="${id}" name="${id}"${autocomplete ? ` autocomplete="${autocomplete}"` : ''}${ids.length ? ` aria-describedby="${ids.join(' ')}"` : ''}${error ? ' aria-invalid="true"' : ''}`
  const control =
    type === 'textarea'
      ? `<textarea ${shared} rows="3">${esc(value)}</textarea>`
      : type === 'select'
        ? `<select ${shared}>${value
            .split('|')
            .map((o) => `<option>${esc(o)}</option>`)
            .join('')}</select>`
        : `<input ${shared} type="${type}" value="${attr(value)}">`
  return `<div class="field"><label for="${id}">${esc(label)}</label>${hint ? `<span class="hint" id="${id}-hint">${esc(hint)}</span>` : ''}${control}${error ? `<p class="field-error" id="${id}-error">${esc(error)}</p>` : ''}</div>`
}

const form = (f) => `<form novalidate>
${f.fields.map((x) => field(x[6] ? [...x.slice(0, 5), ''] : x)).join('\n')}
<button type="submit" class="button">${esc(f.submit)}</button>
</form>`

const dialog = (
  d,
  id,
  more = ''
) => `<dialog class="dialog" id="${id}" aria-labelledby="${id}-title"${more}><h2 id="${id}-title">${esc(d.title)}</h2><p>${esc(d.text)}</p>
<form method="dialog" class="actions"><button type="submit" class="button button-danger">${esc(d.yes)}</button><button type="submit" class="button button-quiet">${esc(d.no)}</button></form></dialog>`

const credits = (ids) => [...new Set(ids.map((id) => PHOTOS[id].by))].join(', ')

function page(s, app, url) {
  const { scene } = s
  const own = PAGES[s.reading.product]
  const nav = `<header class="site-head"><div class="wrap"><p class="brand">${esc(s.name)}</p>
<nav class="site-nav" aria-label="Main"><ul>${scene.nav.map((n, i) => `<li><a href="#main"${i === 0 ? ' aria-current="page"' : ''}>${esc(n)}</a></li>`).join('')}</ul></nav></div></header>`
  const actions = `<p class="actions"><a class="button" href="#form">${esc(scene.action)}</a> <a class="button button-quiet" href="#table">${esc(scene.second)}</a></p>`
  const block = SIGNATURES[scene.signature]?.html
  const hero = app
    ? `<section class="hero"><div class="hero-head"><div><h1>${esc(scene.title)}</h1><p class="muted">${esc(scene.lead)}</p></div>${actions}</div>
<div class="signature">${block}</div></section>`
    : `<section class="hero"><div class="wrap"><div class="hero-text"><h1>${esc(scene.title)}</h1>
<div class="hero-more"><p class="lead">${esc(scene.lead)}</p>
${actions}</div></div>
<div class="signature">${block}</div></div></section>`
  const foot = `<footer class="foot"><div class="wrap"><p class="brand">${esc(s.name)}</p><p class="muted">Sample content. Names, prices and numbers are invented.${own ? ` Photographs: ${credits(own.photos)}, from Unsplash.` : ''}</p></div></footer>`
  const inside = own
    ? own.html(s, url, { signature: block, rows: (rows) => sections(scene, s.reading.product, { table, form, rows }) }).replace('@form', () => form(scene.form))
    : `${hero}
${sections(scene, s.reading.product, { table, form })}`
  const main = `<main id="main" tabindex="-1">${inside}</main>`
  return app ? `<div class="app">${nav}\n${main}\n${foot}</div>` : `${nav}\n${main}\n${foot}`
}

const SHOWN = [
  ['paper', 'ink'],
  ['surface', 'ink'],
  ['sunken', 'muted'],
  ['band', 'on-band'],
  ['accent', 'on-accent'],
  ['soft', 'on-soft'],
  ['spark', 'on-spark'],
  ['danger-soft', 'danger'],
  ['warning-soft', 'warning'],
  ['success-soft', 'success']
]

function system(s) {
  const { scene } = s
  const ratio = (theme, text, back) => s.checked.find((c) => c.theme === theme && c.text === text && c.back === back)
  const shown = (n) => (Math.floor(n * 10) / 10).toFixed(1)
  const { steps } = s.size
  const px = (name) => steps.find((t) => t.name === name).px
  return `<div class="system"><div class="wrap">
<section aria-labelledby="states-title"><h2 id="states-title">The same page, when things go differently</h2>
<div class="states">
<div><h3 class="small">Nothing yet</h3><div class="empty"><h3>${esc(scene.empty[0])}</h3><p>${esc(scene.empty[1])}</p><a class="button" href="#main">${esc(scene.empty[2])}</a></div></div>
<div><h3 class="small">An error</h3><div class="notice notice-danger"><h3>${esc(scene.error[0])}</h3><p>${esc(scene.error[1])}</p><p><button type="button" class="button button-quiet">${esc(scene.error[2])}</button></p></div></div>
<div><h3 class="small">Loading</h3><p class="muted" style="margin-block-start:0">${esc(scene.loading)}</p><div class="skeleton" aria-hidden="true"><span></span><span></span><span></span></div></div>
<div><h3 class="small">A field with a mistake</h3>${field(['wrong', ...scene.form.fields.find((x) => x[6]).slice(1)])}</div>
<div><h3 class="small">Done</h3><p class="notice notice-success" style="margin:0">${esc(scene.success)}</p></div>
<div><h3 class="small">Before something is lost</h3><div class="dialog-shown">${dialog(scene.dialog, 'shown', ' open')}</div><p class="actions" style="margin-block-start:var(--space-4)"><button type="button" class="button button-quiet" data-open="ask">Open it as a window</button></p></div>
</div></section>
<section aria-labelledby="colour-title"><h2 id="colour-title">Colours: ${esc(s.palette.name)}</h2>
<ul class="swatches">${SHOWN.map(([back, text]) => {
    const [l, d] = [ratio('light', text, back), ratio('dark', text, back)]
    return `<li style="background:var(--${back});color:var(--${text})"><span><b>${back}</b>${text}</span><span class="num">${shown(l.ratio)}:1 light<br>${shown(d.ratio)}:1 dark</span></li>`
  }).join('')}</ul></section>
<section aria-labelledby="type-title"><h2 id="type-title">Type: ${esc(s.type.heading.family)}${s.type.heading.family === s.type.body.family ? '' : ` and ${esc(s.type.body.family)}`}</h2>
<dl class="specimen">
<div><dt>Display, ${px('display')} px</dt><dd style="font:var(--weight-heading) var(--text-display)/1.05 var(--font-heading);letter-spacing:var(--tracking-heading)${s.type.heading.width ? `;font-stretch:${s.type.heading.width}%` : ''}${s.type.heading.upper ? ';text-transform:uppercase' : ''}">Zażółć gęślą</dd></div>
<div><dt>Heading, ${px('2xl')} px</dt><dd style="font:var(--weight-heading) var(--text-2xl)/1.15 var(--font-heading);letter-spacing:var(--tracking-heading)${s.type.heading.width ? `;font-stretch:${s.type.heading.width}%` : ''}${s.type.heading.upper ? ';text-transform:uppercase' : ''}">${esc(scene.cards.items[0][0])}</dd></div>
<div><dt>Text, ${px('base')} px</dt><dd style="max-inline-size:var(--measure)">${esc(scene.dialog.text)} ${esc(scene.empty[1])}</dd></div>
<div><dt>Small, ${px('sm')} px</dt><dd style="font-size:var(--text-sm)">${esc(scene.form.note)}</dd></div>
<div><dt>Figures</dt><dd class="num" style="font-family:var(--font-mono)">0123456789 1,204.50 14:05</dd></div>
</dl></section>
<section aria-labelledby="space-title"><h2 id="space-title">Space and controls</h2>
<ul class="scale">${s.space.map((x) => `<li><i style="inline-size:var(--space-${x.name});block-size:var(--space-${x.name})"></i>${x.px}</li>`).join('')}</ul>
<p class="actions" style="margin-block-start:var(--space-5)"><button type="button" class="button">Main action</button> <button type="button" class="button button-quiet">Other action</button> <button type="button" class="button button-danger">Dangerous action</button> <span class="tag" style="align-self:center">Tag</span> <span class="tag tag-spark" style="align-self:center">Mark</span></p></section>
</div></div>`
}

function pageCss(s) {
  const own = PAGES[s.reading.product]
  const block = SIGNATURES[s.scene.signature]?.css
  if (!own) return block
  return own.keeps ? `${block}\n${own.css(s)}` : own.css(s)
}

function previewHtml(s, { tokens, components, webFonts = false, photos = (id) => `photos/${id}.avif` }) {
  const app = s.scene.kind === 'app'
  const fonts = fontsUrl(s)
  const start = s.scheme
  return `<!doctype html>
<html lang="en"${s.reading.scheme ? ` data-theme="${start}"` : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(s.name)}: design preview</title>
<meta name="description" content="${attr(`Preview of a design system for: ${s.brief}`)}">
<meta name="robots" content="noindex">
${webFonts ? `<link rel="stylesheet" href="${attr(fonts)}">\n` : ''}<style>
${tokens}
${components}
${layoutCss(s, { app })}
${pageCss(s)}
</style>
</head>
<body>
<a class="skip" href="#main">Skip to the content</a>
<aside class="strip" aria-label="Preview controls"><p>Preview: ${esc(s.brief)}</p>
<button type="button" data-theme-to="light" aria-pressed="${start === 'light'}">Light</button><button type="button" data-theme-to="dark" aria-pressed="${start === 'dark'}">Dark</button>${webFonts ? '' : '<button type="button" data-fonts>Load the web fonts</button>'}</aside>
${page(s, app, photos)}
${system(s)}
${dialog(s.scene.dialog, 'ask')}
<script>
const root = document.documentElement
const buttons = document.querySelectorAll('[data-theme-to]')
const show = (theme) => {
  root.dataset.theme = theme
  for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.themeTo === theme))
}
for (const b of buttons) b.addEventListener('click', () => show(b.dataset.themeTo))
if (!root.dataset.theme && matchMedia('(prefers-color-scheme: ${start === 'dark' ? 'light' : 'dark'})').matches) show('${start === 'dark' ? 'light' : 'dark'}')
document.querySelector('[data-fonts]')?.addEventListener('click', (event) => {
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = '${fonts.replace(/'/g, '%27')}'
  document.head.append(link)
  event.currentTarget.remove()
})
for (const b of document.querySelectorAll('[data-open]')) b.addEventListener('click', () => document.getElementById(b.dataset.open).showModal())
for (const f of document.querySelectorAll('form:not([method])')) f.addEventListener('submit', (event) => event.preventDefault())
</script>
</body>
</html>
`
}

return Object.assign(e, { fontsUrl, previewHtml }) })();
m[14] = (() => { const e = {};
const REACT = `/* Components of the design system for React 19. Import "./components.css" once, next to "./tokens.css". */
import { type ComponentProps, type ReactNode, useEffect, useId, useRef } from 'react'

const join = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(' ')

type ButtonProps = ComponentProps<'button'> & { look?: 'main' | 'quiet' | 'danger' }

export function Button({ look = 'main', type = 'button', className, ...rest }: ButtonProps) {
  return <button type={type} className={join('button', look !== 'main' && \`button-\${look}\`, className)} {...rest} />
}

type FieldProps = ComponentProps<'input'> & { label: string; hint?: string; error?: string }

export function Field({ label, hint, error, id, className, ...rest }: FieldProps) {
  const own = useId()
  const field = id ?? own
  const described = join(hint && \`\${field}-hint\`, error && \`\${field}-error\`)
  return (
    <div className="field">
      <label htmlFor={field}>{label}</label>
      {hint ? (
        <span className="hint" id={\`\${field}-hint\`}>
          {hint}
        </span>
      ) : null}
      <input id={field} className={join('input', className)} aria-invalid={error ? true : undefined} aria-describedby={described || undefined} {...rest} />
      {error ? (
        <p className="field-error" id={\`\${field}-error\`}>
          {error}
        </p>
      ) : null}
    </div>
  )
}

type DialogProps = { open: boolean; title: string; children: ReactNode; actions: ReactNode; onClose: () => void }

export function Dialog({ open, title, children, actions, onClose }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const id = useId()
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])
  return (
    <dialog ref={ref} className="dialog" aria-labelledby={id} onClose={onClose}>
      <h2 id={id}>{title}</h2>
      {children}
      <div className="actions">{actions}</div>
    </dialog>
  )
}

export function Empty({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="empty">
      <h3>{title}</h3>
      <p>{children}</p>
      {action}
    </div>
  )
}

export function ErrorNotice({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="notice notice-danger" role="alert">
      <h3>{title}</h3>
      <p>{children}</p>
      {action}
    </div>
  )
}

export function State({ kind, children }: { kind: 'ok' | 'wait' | 'bad' | 'now'; children: ReactNode }) {
  return <span className={\`state state-\${kind}\`}>{children}</span>
}
`

const VUE = {
  'BaseButton.vue': `<script setup lang="ts">
withDefaults(defineProps<{ look?: 'main' | 'quiet' | 'danger'; type?: 'button' | 'submit' }>(), { look: 'main', type: 'button' })
</script>

<template>
  <button :type="type" class="button" :class="look !== 'main' && \`button-\${look}\`"><slot /></button>
</template>
`,
  'BaseField.vue': `<script setup lang="ts">
import { computed, useId } from 'vue'

defineOptions({ inheritAttrs: false })
const props = defineProps<{ label: string; hint?: string; error?: string }>()
const model = defineModel<string>()
const id = useId()
const described = computed(() => [props.hint && \`\${id}-hint\`, props.error && \`\${id}-error\`].filter(Boolean).join(' ') || undefined)
</script>

<template>
  <div class="field">
    <label :for="id">{{ label }}</label>
    <span v-if="hint" :id="\`\${id}-hint\`" class="hint">{{ hint }}</span>
    <input :id="id" v-model="model" class="input" :aria-invalid="error ? true : undefined" :aria-describedby="described" v-bind="$attrs">
    <p v-if="error" :id="\`\${id}-error\`" class="field-error">{{ error }}</p>
  </div>
</template>
`,
  'BaseDialog.vue': `<script setup lang="ts">
import { useId, useTemplateRef, watchPostEffect } from 'vue'

defineProps<{ title: string }>()
const open = defineModel<boolean>('open', { default: false })
const dialog = useTemplateRef<HTMLDialogElement>('dialog')
const id = useId()

watchPostEffect(() => {
  const el = dialog.value
  if (!el) return
  if (open.value && !el.open) el.showModal()
  if (!open.value && el.open) el.close()
})
</script>

<template>
  <dialog ref="dialog" class="dialog" :aria-labelledby="id" @close="open = false">
    <h2 :id="id">{{ title }}</h2>
    <slot />
    <div class="actions"><slot name="actions" /></div>
  </dialog>
</template>
`,
  'EmptyState.vue': `<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<template>
  <div class="empty">
    <h3>{{ title }}</h3>
    <p><slot /></p>
    <slot name="action" />
  </div>
</template>
`,
  'ErrorNotice.vue': `<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<template>
  <div class="notice notice-danger" role="alert">
    <h3>{{ title }}</h3>
    <p><slot /></p>
    <slot name="action" />
  </div>
</template>
`
}

const STACKS = ['css', 'react', 'vue']

function stackFiles(stack) {
  if (stack === 'react') return { 'components.tsx': REACT }
  return stack === 'vue' ? VUE : {}
}

return Object.assign(e, { STACKS, stackFiles }) })();
m[15] = (() => { const e = {};
const c = (id, name, question, use, limit, label, instead, words) => ({ id, name, question, use, limit, label, instead, words })

const CHARTS = [
  c(
    'number',
    'One number',
    'How much is it now?',
    'A single value people know how to judge.',
    'One value; more than four side by side compete.',
    'Unit, period, and the change against a named period.',
    'A gauge or a ring.',
    'kpi metric value total'
  ),
  c(
    'line',
    'Line',
    'How did it change over time?',
    'A continuous measure over at least six moments.',
    'Four lines; after that, small multiples.',
    'Name each line at its end instead of in a legend; mark the last value.',
    'An area chart, which suggests a sum.',
    'trend time series'
  ),
  c(
    'bar',
    'Horizontal bars',
    'Which is larger?',
    'Names with values, sorted.',
    'About 15 bars; then show the top and "other".',
    'The value at the end of the bar; the axis starts at zero.',
    'A pie.',
    'compare ranking category top'
  ),
  c(
    'column',
    'Columns',
    'How much per period?',
    'Counts in few, equal periods: months, weekdays.',
    'About 12 columns.',
    'Zero line, and every period named.',
    'A line through values that are not continuous.',
    'month week period count'
  ),
  c(
    'stacked-bar',
    'Stacked bar',
    'What does the whole consist of, for several wholes?',
    'Two to four parts whose order has meaning.',
    'Four parts; only the first and the last are easy to compare.',
    'Parts named directly on the first bar.',
    'Several pies side by side.',
    'part whole composition share'
  ),
  c(
    'share-bar',
    'One divided bar',
    'What share does each part have?',
    'Parts of one whole.',
    'Five parts.',
    'Name and per cent on each part; the sum is 100.',
    'A ring chart.',
    'share percentage budget split'
  ),
  c(
    'small-multiples',
    'Small multiples',
    'Do the groups behave alike?',
    'The same chart for 4 to 20 groups, on the same scale.',
    'A shared axis, or say loudly that it differs.',
    'The name of the group above each; one reference line in all.',
    'Ten lines in one chart.',
    'compare groups regions panels'
  ),
  c(
    'slope',
    'Slope',
    'Who rose and who fell between two moments?',
    'Two moments, up to twelve names.',
    'Only two moments.',
    'Names and values at both ends; grey for those that matter less.',
    'Two bar charts to compare by eye.',
    'before after change two'
  ),
  c(
    'dot-range',
    'Dots with a range',
    'How wide is the spread?',
    'Minimum, middle and maximum per group.',
    '15 rows.',
    'Say what the ends are: extremes or percentiles.',
    'An average alone.',
    'range spread percentile latency'
  ),
  c(
    'histogram',
    'Histogram',
    'How are the values distributed?',
    'Many single measurements.',
    'Choose 10 to 30 equal steps.',
    'Middle value and the number of measurements.',
    'A mean without the shape.',
    'distribution frequency response time'
  ),
  c(
    'scatter',
    'Scatter',
    'Are two measures related?',
    'Pairs of values for many things.',
    'Up to a few hundred points; then use density.',
    'Names of the outliers, both axes with units, no cause claimed.',
    'Two lines on two axes.',
    'correlation relation outlier'
  ),
  c(
    'heatmap',
    'Heat map',
    'When or where is it busiest?',
    'Two orders, such as weekday and hour.',
    'Five to seven steps of one hue.',
    'Values in the cells or a table beside; a legend with numbers.',
    'A 3D surface.',
    'hour weekday density calendar activity'
  ),
  c(
    'waterfall',
    'Waterfall',
    'What led from the first sum to the last?',
    'A start, additions, subtractions and an end.',
    '10 steps.',
    'Sign and value on each step, not only colour.',
    'A stacked bar.',
    'profit budget change cashflow'
  ),
  c(
    'timeline',
    'Bars on a time axis',
    'What overlaps, and what waits?',
    'Tasks, requests or shifts with a start and an end.',
    '30 rows before grouping.',
    'Now as a line; the length in words for the longest.',
    'A list of dates.',
    'gantt schedule trace shift project'
  ),
  c(
    'bullet',
    'Bar with a target',
    'Are we where we planned to be?',
    'One measure with a target and a tolerable range.',
    'One target per bar.',
    'Value, target and difference in words.',
    'A speedometer.',
    'target goal plan progress'
  ),
  c(
    'progress',
    'Progress',
    'How much is done?',
    'A task with a known end.',
    'One task; never for a level or a score.',
    '"4 of 9 lessons", then the bar.',
    'A ring with a per cent inside.',
    'done remaining steps completion'
  ),
  c(
    'spark',
    'Line in a row',
    'Roughly, where is it going?',
    'A hint in a table with many rows.',
    'No axis, so no reading of values: the value stands beside it.',
    'The last value, and a text for screen readers.',
    'A full chart per row.',
    'sparkline table inline trend'
  ),
  c(
    'map-areas',
    'Coloured areas',
    'Where is the rate higher?',
    'Rates per area, never raw counts.',
    'Five steps; large areas look more important than they are.',
    'A list of the top areas beside the map.',
    'A map for data where place does not matter.',
    'map region choropleth country'
  ),
  c(
    'map-points',
    'Points on a map',
    'Where are they?',
    'Places people will visit or manage.',
    'Group above about 50 points.',
    'The same places as a list with addresses.',
    'A map as the only way to choose.',
    'map places stores branches location'
  ),
  c(
    'table',
    'A table',
    'What exactly is the value?',
    'Exact figures, several units, or fewer than about ten values.',
    'Five to seven columns on a laptop.',
    'Units in the header, numbers aligned right.',
    'A chart that people read back into numbers.',
    'exact values list lookup'
  )
]

return Object.assign(e, { CHARTS }) })();
m[16] = (() => { const e = {};
const PALETTES = [
  {
    id: 'linden',
    name: 'Linden',
    page: 'tinted',
    light: ['0.982 0.012 118', '0.26 0.03 150', '0.46 0.1 146', '0.9 0.06 118', '0.72 0.15 68'],
    dark: ['0.205 0.018 150', '0.8 0.12 140', '0.3 0.045 145'],
    tags: 'calm natural friendly readable',
    fits: 'health stay cause course',
    why: 'Leaf green on a page with a breath of yellow: calm without the hospital blue everybody uses.',
    avoid: 'Products where green already means "success" on every row.'
  },
  {
    id: 'harbour-morning',
    name: 'Harbour morning',
    page: 'tinted',
    light: ['0.975 0.01 225', '0.25 0.035 245', '0.45 0.105 240', '0.87 0.05 222', '0.7 0.16 42'],
    dark: ['0.2 0.025 245', '0.79 0.1 230', '0.31 0.055 240'],
    tags: 'calm trust cool readable',
    fits: 'health civic money stay',
    why: 'Blue-grey paper with a signal orange used once per screen, like a buoy.',
    avoid: 'A brand that must look warm at first sight.'
  },
  {
    id: 'bottle',
    name: 'Bottle glass',
    page: 'plain',
    light: ['0.99 0.003 160', '0.22 0.025 165', '0.38 0.085 162', '0.32 0.07 163', '0.84 0.15 98'],
    dark: ['0.185 0.02 165', '0.77 0.12 160', '0.33 0.07 163'],
    tags: 'serious trust premium natural',
    fits: 'money property shop stay',
    why: 'A deep green band carries the brand, the page stays white and the numbers stay black.',
    avoid: 'Children, games and anything that has to shout.'
  },
  {
    id: 'salt-marsh',
    name: 'Salt marsh',
    page: 'tinted',
    light: ['0.965 0.012 150', '0.27 0.022 190', '0.44 0.07 195', '0.83 0.045 165', '0.66 0.14 25'],
    dark: ['0.215 0.018 190', '0.78 0.08 190', '0.32 0.04 185'],
    tags: 'calm natural minimal cool',
    fits: 'stay health editorial cause',
    why: 'Grey-green water, a page that is visibly not white, one coral mark.',
    avoid: 'Dense tables: the tint takes away some of the range for row states.'
  },
  {
    id: 'rowan',
    name: 'Rowan berry',
    page: 'plain',
    light: ['0.985 0.003 250', '0.23 0.015 260', '0.53 0.2 27', '0.24 0.02 260', '0.6 0.09 155'],
    dark: ['0.185 0.01 260', '0.74 0.16 27', '0.28 0.018 260'],
    tags: 'bold serious fast',
    fits: 'editorial event sport media',
    why: 'Red against cool grey reads as news, not as an error, because errors get an icon and a deeper tone.',
    avoid: 'Forms with many validation messages.'
  },
  {
    id: 'tram-yellow',
    name: 'Tram yellow',
    page: 'coloured',
    light: ['0.885 0.17 95', '0.2 0.02 95', '0.24 0.02 95', '0.2 0.02 95', '0.55 0.2 28'],
    dark: ['0.2 0.02 95', '0.87 0.17 95', '0.87 0.17 95'],
    tags: 'loud bold young fast',
    fits: 'event launch portfolio freight sport',
    why: 'The page is the colour. Black on yellow has a ratio above 13:1, so loud and readable go together.',
    avoid: 'Reading for longer than a few minutes, and photography.'
  },
  {
    id: 'carbon-lime',
    name: 'Carbon and lime',
    page: 'dark',
    light: ['0.97 0.004 130', '0.2 0.008 130', '0.24 0.01 130', '0.2 0.01 130', '0.86 0.21 125'],
    dark: ['0.165 0.006 130', '0.87 0.21 125', '0.225 0.008 130'],
    tags: 'technical dark fast bold',
    fits: 'devtool sport dashboard media',
    why: 'Near-black with one lime signal; in the light theme the button turns black and lime becomes the mark.',
    avoid: 'Trust-heavy services such as clinics and banks.'
  },
  {
    id: 'blueprint',
    name: 'Blueprint',
    page: 'dark',
    light: ['0.965 0.014 250', '0.28 0.09 262', '0.42 0.15 262', '0.36 0.13 262', '0.86 0.12 95'],
    dark: ['0.29 0.095 262', '0.88 0.09 95', '0.35 0.11 262'],
    tags: 'technical precise industrial',
    fits: 'property docs devtool freight',
    why: 'The dark theme is the drawing sheet itself: a real blue page with chalk lines.',
    avoid: 'Brands that already own a corporate blue.'
  },
  {
    id: 'newsprint',
    name: 'Newsprint',
    page: 'tinted',
    light: ['0.955 0.008 100', '0.19 0.005 100', '0.19 0.005 100', '0.19 0.005 100', '0.5 0.19 28'],
    dark: ['0.175 0.004 100', '0.93 0.008 100', '0.24 0.005 100'],
    tags: 'editorial serious minimal retro',
    fits: 'editorial media portfolio',
    why: 'Ink on grey paper. The only colour is a red for what is live or corrected.',
    avoid: 'Interfaces where people must find the button by colour.'
  },
  {
    id: 'rye',
    name: 'Rye field',
    page: 'tinted',
    light: ['0.94 0.045 98', '0.27 0.03 75', '0.38 0.07 135', '0.84 0.09 94', '0.58 0.13 45'],
    dark: ['0.215 0.015 85', '0.82 0.11 100', '0.31 0.035 95'],
    tags: 'natural warm friendly readable',
    fits: 'restaurant shop cause stay',
    why: 'Grain and field green: warm, but the action is green, so it does not fall into beige with rust.',
    avoid: 'Technical products.'
  },
  {
    id: 'beetroot',
    name: 'Beetroot',
    page: 'tinted',
    light: ['0.975 0.012 350', '0.25 0.05 355', '0.42 0.16 2', '0.33 0.12 2', '0.76 0.13 80'],
    dark: ['0.2 0.03 355', '0.78 0.12 0', '0.32 0.1 2'],
    tags: 'warm bold elegant festive',
    fits: 'restaurant event shop media',
    why: 'A food colour few sites use; dark enough for white text at any size.',
    avoid: 'Finance: large red areas look like losses.'
  },
  {
    id: 'milk-and-cobalt',
    name: 'Milk and cobalt',
    page: 'plain',
    light: ['0.992 0.002 260', '0.22 0.03 265', '0.45 0.21 263', '0.45 0.21 263', '0.8 0.16 75'],
    dark: ['0.18 0.02 265', '0.74 0.13 262', '0.38 0.17 263'],
    tags: 'precise trust fresh minimal',
    fits: 'launch docs course civic dashboard',
    why: 'One saturated cobalt on white, used flat. No gradient, so it stays a colour and not an effect.',
    avoid: 'A page with many links in running text; it gets busy.'
  },
  {
    id: 'graphite',
    name: 'Graphite',
    page: 'plain',
    light: ['0.985 0.001 260', '0.2 0.005 260', '0.27 0.008 260', '0.94 0.003 260', '0.62 0.17 252'],
    dark: ['0.175 0.004 260', '0.93 0.004 260', '0.23 0.005 260'],
    tags: 'minimal precise serious dense',
    fits: 'admin dashboard docs devtool',
    why: 'Colour is kept for data and states; the interface itself is grey.',
    avoid: 'Consumer pages that need a face.'
  },
  {
    id: 'spruce-paper',
    name: 'Spruce paper',
    page: 'plain',
    light: ['0.985 0.006 175', '0.24 0.02 190', '0.43 0.08 185', '0.92 0.025 178', '0.63 0.17 35'],
    dark: ['0.195 0.015 190', '0.8 0.1 182', '0.29 0.035 186'],
    tags: 'calm precise trust readable',
    fits: 'admin health money dashboard',
    why: 'Teal that keeps distance from both the green of success and the blue of links.',
    avoid: 'Brands with a strong blue logo next to it.'
  },
  {
    id: 'plum-stone',
    name: 'Plum stone',
    page: 'plain',
    light: ['0.985 0.004 330', '0.24 0.03 330', '0.4 0.12 335', '0.28 0.08 335', '0.8 0.12 85'],
    dark: ['0.195 0.02 330', '0.8 0.1 335', '0.3 0.07 335'],
    tags: 'elegant premium serious',
    fits: 'shop media event stay',
    why: 'Plum is far enough from the violet of generated pages and close enough to feel dressed up.',
    avoid: 'Tools for daily work.'
  },
  {
    id: 'glacier',
    name: 'Glacier',
    page: 'tinted',
    light: ['0.968 0.016 215', '0.24 0.03 235', '0.47 0.1 225', '0.8 0.075 215', '0.62 0.2 15'],
    dark: ['0.21 0.025 235', '0.84 0.085 215', '0.33 0.05 228'],
    tags: 'cool fresh minimal fast',
    fits: 'sport stay launch dashboard',
    why: 'Cold blue with visible tint; a raspberry spark keeps it from looking like software.',
    avoid: 'Food.'
  },
  {
    id: 'brick-court',
    name: 'Brick court',
    page: 'plain',
    light: ['0.975 0.004 230', '0.24 0.02 240', '0.5 0.14 38', '0.86 0.025 230', '0.45 0.08 235'],
    dark: ['0.2 0.012 240', '0.77 0.12 42', '0.28 0.02 238'],
    tags: 'industrial warm serious',
    fits: 'property freight portfolio admin',
    why: 'Brick on concrete grey. The cool page keeps the warm accent from turning rustic.',
    avoid: 'Cosmetics and fashion.'
  },
  {
    id: 'mint-ledger',
    name: 'Mint ledger',
    page: 'tinted',
    light: ['0.97 0.022 165', '0.23 0.03 170', '0.4 0.09 168', '0.88 0.075 165', '0.55 0.17 305'],
    dark: ['0.205 0.022 170', '0.83 0.12 166', '0.3 0.05 168'],
    tags: 'fresh trust friendly precise',
    fits: 'money course health',
    why: 'The green of old account books, bright enough for a phone in the sun.',
    avoid: 'Interfaces full of green "paid" labels.'
  },
  {
    id: 'night-desk',
    name: 'Night desk',
    page: 'dark',
    light: ['0.97 0.004 250', '0.23 0.02 255', '0.42 0.09 235', '0.25 0.03 250', '0.78 0.13 65'],
    dark: ['0.19 0.018 252', '0.82 0.09 215', '0.24 0.024 250'],
    tags: 'dark dense serious technical',
    fits: 'dashboard admin freight money',
    why: 'Blue-black for screens that stay open all night; the warm spark marks what needs a person.',
    avoid: 'Marketing pages read in daylight.'
  },
  {
    id: 'poppy',
    name: 'Poppy',
    page: 'coloured',
    light: ['0.725 0.17 38', '0.17 0.03 30', '0.17 0.03 30', '0.17 0.03 30', '0.94 0.08 95'],
    dark: ['0.19 0.025 30', '0.74 0.18 34', '0.68 0.2 32'],
    tags: 'loud bold festive young',
    fits: 'event media portfolio',
    why: 'A whole page of orange-red with black type, for something that happens once.',
    avoid: 'Anything with errors, alerts or long text.'
  },
  {
    id: 'pistachio',
    name: 'Pistachio',
    page: 'coloured',
    light: ['0.89 0.085 128', '0.24 0.045 145', '0.33 0.075 150', '0.33 0.075 150', '0.6 0.19 10'],
    dark: ['0.225 0.035 148', '0.86 0.11 128', '0.32 0.06 148'],
    tags: 'fresh friendly young natural',
    fits: 'restaurant shop launch course',
    why: 'A soft green page with bottle-green type: noticeable and still easy on the eye.',
    avoid: 'Photo galleries; the page tints everything next to it.'
  },
  {
    id: 'slate-and-coral',
    name: 'Slate and coral',
    page: 'plain',
    light: ['0.98 0.004 240', '0.28 0.03 245', '0.56 0.17 22', '0.36 0.035 245', '0.75 0.1 195'],
    dark: ['0.22 0.02 245', '0.77 0.13 24', '0.31 0.03 245'],
    tags: 'friendly warm trust',
    fits: 'cause launch health course',
    why: 'Slate does the serious part, coral asks for the click.',
    avoid: 'Alarm systems, where coral competes with danger.'
  },
  {
    id: 'ochre-ink',
    name: 'Ochre and ink',
    page: 'plain',
    light: ['0.988 0.004 95', '0.23 0.03 265', '0.31 0.075 265', '0.78 0.135 82', '0.78 0.135 82'],
    dark: ['0.195 0.025 265', '0.83 0.13 84', '0.29 0.055 265'],
    tags: 'elegant warm trust editorial',
    fits: 'course editorial property civic',
    why: 'Ink-blue actions, ochre blocks: the pair of old atlases.',
    avoid: 'Warning-heavy screens; ochre is the colour of caution.'
  },
  {
    id: 'signal-mono',
    name: 'Signal mono',
    page: 'plain',
    light: ['1 0 0', '0.15 0 0', '0.15 0 0', '0.15 0 0', '0.63 0.24 27'],
    dark: ['0.15 0 0', '0.97 0 0', '0.22 0 0'],
    tags: 'minimal bold precise fast',
    fits: 'portfolio launch event editorial',
    why: 'Pure black and white with one red mark; everything depends on type and space.',
    avoid: 'Teams that will not keep the discipline: a second colour ruins it.'
  },
  {
    id: 'fern-night',
    name: 'Fern at night',
    page: 'dark',
    light: ['0.975 0.008 140', '0.22 0.03 155', '0.4 0.09 150', '0.24 0.04 158', '0.85 0.12 110'],
    dark: ['0.2 0.03 160', '0.84 0.13 135', '0.265 0.042 158'],
    tags: 'dark natural calm premium',
    fits: 'stay restaurant media sport',
    why: 'Forest instead of black; dark pages stop looking like developer tools.',
    avoid: 'Dense tables with status colours.'
  },
  {
    id: 'chalkboard',
    name: 'Chalkboard',
    page: 'dark',
    light: ['0.97 0.008 170', '0.25 0.025 175', '0.42 0.075 172', '0.31 0.035 175', '0.88 0.11 98'],
    dark: ['0.275 0.028 172', '0.9 0.1 98', '0.335 0.034 172'],
    tags: 'friendly handmade retro warm',
    fits: 'course restaurant cause',
    why: 'A green-grey board with yellow chalk. Softer than black, easy for long evenings.',
    avoid: 'Luxury.'
  },
  {
    id: 'porcelain-blue',
    name: 'Porcelain blue',
    page: 'plain',
    light: ['0.985 0.006 245', '0.27 0.07 262', '0.38 0.12 262', '0.91 0.035 250', '0.62 0.15 40'],
    dark: ['0.2 0.035 262', '0.82 0.08 252', '0.29 0.06 260'],
    tags: 'elegant calm trust handmade',
    fits: 'shop health stay civic',
    why: 'The text itself is blue, as on painted china, so the page has a voice without a hero image.',
    avoid: 'Pages with blue links that must differ from the text by colour; keep them underlined.'
  },
  {
    id: 'apricot-steel',
    name: 'Apricot and steel',
    page: 'tinted',
    light: ['0.968 0.02 62', '0.27 0.025 245', '0.4 0.06 242', '0.87 0.075 60', '0.62 0.16 45'],
    dark: ['0.21 0.015 245', '0.85 0.09 62', '0.29 0.03 243'],
    tags: 'warm friendly calm readable',
    fits: 'health course cause stay',
    why: 'Warm page, cool actions: friendly without looking like a bakery.',
    avoid: 'Dark photographs edge to edge.'
  },
  {
    id: 'moss-and-lilac',
    name: 'Moss and lilac',
    page: 'tinted',
    light: ['0.955 0.022 310', '0.28 0.04 140', '0.4 0.085 138', '0.83 0.07 308', '0.55 0.13 310'],
    dark: ['0.215 0.02 145', '0.84 0.09 308', '0.31 0.05 142'],
    tags: 'playful fresh elegant young',
    fits: 'shop event media portfolio',
    why: 'Green type on pale lilac: two colours that rarely meet, both quiet.',
    avoid: 'Institutions.'
  },
  {
    id: 'rust-belt',
    name: 'Workshop grey',
    page: 'tinted',
    light: ['0.92 0.004 90', '0.22 0.008 80', '0.26 0.01 80', '0.8 0.006 85', '0.63 0.2 45'],
    dark: ['0.225 0.006 80', '0.77 0.17 52', '0.3 0.008 80'],
    tags: 'industrial precise bold',
    fits: 'freight admin devtool property',
    why: 'The grey of machine housings with a safety-orange mark.',
    avoid: 'Emotional products.'
  },
  {
    id: 'alpine-hut',
    name: 'Alpine hut',
    page: 'plain',
    light: ['0.982 0.006 80', '0.25 0.03 30', '0.44 0.15 25', '0.34 0.06 155', '0.8 0.12 90'],
    dark: ['0.2 0.018 40', '0.78 0.13 28', '0.31 0.05 155'],
    tags: 'warm cosy natural handmade',
    fits: 'stay restaurant shop',
    why: 'Shutter red and fir green, balanced by a lot of plain page.',
    avoid: 'December: it turns into Christmas.'
  },
  {
    id: 'library-green',
    name: 'Library lamp',
    page: 'plain',
    light: ['0.985 0.006 110', '0.23 0.02 120', '0.41 0.095 150', '0.88 0.055 145', '0.56 0.11 75'],
    dark: ['0.19 0.012 130', '0.81 0.13 148', '0.27 0.035 148'],
    tags: 'editorial calm serious readable',
    fits: 'docs editorial course civic',
    why: 'The green of a reading lamp for pages made of text.',
    avoid: 'Short, loud campaigns.'
  },
  {
    id: 'flamingo-navy',
    name: 'Flamingo and navy',
    page: 'coloured',
    light: ['0.87 0.07 5', '0.25 0.08 265', '0.3 0.11 265', '0.3 0.11 265', '0.62 0.21 20'],
    dark: ['0.215 0.055 265', '0.84 0.09 5', '0.3 0.09 265'],
    tags: 'playful bold young festive',
    fits: 'event shop launch media',
    why: 'Navy on pink works like two-colour print: strong contrast, no black at all.',
    avoid: 'Medical and legal pages.'
  },
  {
    id: 'sky-sign',
    name: 'Sky sign',
    page: 'coloured',
    light: ['0.86 0.08 228', '0.22 0.05 255', '0.26 0.06 255', '0.26 0.06 255', '0.87 0.17 97'],
    dark: ['0.22 0.045 252', '0.86 0.09 226', '0.3 0.06 250'],
    tags: 'fresh friendly loud young',
    fits: 'launch course stay event',
    why: 'A flat sky page with a yellow mark: road signs, not clouds.',
    avoid: 'Products beside other blue products in a suite.'
  },
  {
    id: 'terrazzo',
    name: 'Terrazzo',
    page: 'plain',
    light: ['0.965 0.003 80', '0.25 0.012 60', '0.43 0.09 170', '0.9 0.006 80', '0.66 0.13 30'],
    dark: ['0.215 0.008 70', '0.8 0.1 172', '0.285 0.012 70'],
    tags: 'retro friendly minimal cosy',
    fits: 'restaurant property shop portfolio',
    why: 'Stone grey with two chips of colour that never touch each other.',
    avoid: 'Screens with charts in many colours.'
  },
  {
    id: 'ultramarine-page',
    name: 'Ultramarine page',
    page: 'coloured',
    light: ['0.42 0.19 264', '0.98 0.01 260', '0.98 0.01 260', '0.3 0.14 265', '0.87 0.16 92'],
    dark: ['0.22 0.09 266', '0.88 0.15 92', '0.42 0.19 264'],
    tags: 'bold loud premium',
    fits: 'portfolio event launch',
    why: 'White type on a full blue page, one blue, no fade to violet.',
    avoid: 'Long forms and tables; use it for the cover and plain paper inside.'
  },
  {
    id: 'oat-and-ink',
    name: 'Oat and petrol',
    page: 'tinted',
    light: ['0.945 0.012 88', '0.25 0.03 220', '0.36 0.06 220', '0.27 0.045 220', '0.68 0.13 65'],
    dark: ['0.2 0.022 220', '0.86 0.05 90', '0.27 0.038 220'],
    tags: 'premium calm elegant warm',
    fits: 'property stay money shop',
    why: 'Petrol does the work that terracotta does elsewhere, so the warm page keeps its dignity.',
    avoid: 'Youth brands.'
  },
  {
    id: 'courtroom',
    name: 'Oak and burgundy',
    page: 'plain',
    light: ['0.985 0.004 70', '0.22 0.02 20', '0.36 0.12 15', '0.26 0.05 20', '0.67 0.1 75'],
    dark: ['0.19 0.015 20', '0.79 0.09 15', '0.29 0.055 18'],
    tags: 'serious elegant trust retro',
    fits: 'civic property money editorial',
    why: 'Burgundy that is too dark to be mistaken for an error.',
    avoid: 'Light, quick services.'
  },
  {
    id: 'kiosk',
    name: 'Kiosk',
    page: 'plain',
    light: ['0.99 0.002 100', '0.18 0.01 100', '0.5 0.19 260', '0.88 0.17 95', '0.6 0.22 28'],
    dark: ['0.17 0.008 100', '0.76 0.13 255', '0.86 0.16 95'],
    tags: 'loud fast friendly retro',
    fits: 'shop event sport media',
    why: 'Three clear colours in fixed jobs: yellow for offers, blue for actions, red for the end of a deal.',
    avoid: 'Anywhere the jobs of the three colours would mix.'
  },
  {
    id: 'cinder-rose',
    name: 'Cinder rose',
    page: 'tinted',
    light: ['0.962 0.012 24', '0.25 0.025 10', '0.31 0.05 12', '0.79 0.07 22', '0.5 0.09 200'],
    dark: ['0.22 0.01 10', '0.85 0.05 18', '0.3 0.02 12'],
    tags: 'warm handmade elegant calm',
    fits: 'shop portfolio stay health',
    why: 'The pink of raw clay with dark brown actions: warm, but neither cream nor terracotta.',
    avoid: 'Bright product photos.'
  },
  {
    id: 'tidal-dark',
    name: 'Low tide',
    page: 'dark',
    light: ['0.97 0.008 200', '0.23 0.025 210', '0.42 0.075 205', '0.27 0.035 208', '0.76 0.15 48'],
    dark: ['0.215 0.022 208', '0.83 0.095 195', '0.275 0.03 206'],
    tags: 'dark calm technical cool',
    fits: 'dashboard freight devtool media',
    why: 'Teal-black with orange for the one thing out of range.',
    avoid: 'Brands that need daylight.'
  },
  {
    id: 'paper-violet',
    name: 'Violet pencil',
    page: 'plain',
    light: ['0.988 0.004 300', '0.23 0.03 295', '0.46 0.19 298', '0.93 0.025 300', '0.72 0.15 150'],
    dark: ['0.185 0.018 295', '0.78 0.12 300', '0.27 0.05 297'],
    tags: 'young playful precise',
    fits: 'course media launch',
    why: 'One flat violet for a brand that asks for it. It is chosen only when the brief names the colour.',
    avoid: 'Any brief that does not ask for violet: it is the stock look of generated pages.',
    onRequest: 'violet'
  },
  {
    id: 'saffron-slate',
    name: 'Saffron and slate',
    page: 'plain',
    light: ['0.982 0.003 230', '0.25 0.02 235', '0.29 0.03 235', '0.91 0.008 230', '0.79 0.16 72'],
    dark: ['0.21 0.015 235', '0.82 0.15 75', '0.28 0.02 235'],
    tags: 'industrial warm precise dense',
    fits: 'freight admin dashboard property',
    why: 'Dark slate buttons, saffron for progress and position, never for text.',
    avoid: 'Products with many warnings.'
  },
  {
    id: 'hopper',
    name: 'Late diner',
    page: 'plain',
    light: ['0.97 0.012 105', '0.24 0.04 190', '0.42 0.08 185', '0.33 0.06 188', '0.6 0.19 25'],
    dark: ['0.2 0.03 190', '0.85 0.09 100', '0.32 0.055 187'],
    tags: 'retro cosy warm bold',
    fits: 'restaurant media stay',
    why: 'Sea green, lit window, one red sign.',
    avoid: 'Clean medical or tax services.'
  },
  {
    id: 'citrus-clinic',
    name: 'Lemon balm',
    page: 'plain',
    light: ['0.99 0.006 130', '0.25 0.025 200', '0.42 0.08 200', '0.93 0.07 115', '0.75 0.15 60'],
    dark: ['0.2 0.018 200', '0.82 0.09 195', '0.29 0.04 180'],
    tags: 'fresh friendly calm readable',
    fits: 'health sport course cause',
    why: 'Blue-green actions on white with a lemon band: clean, but not cold.',
    avoid: 'Serious financial products.'
  },
  {
    id: 'asphalt',
    name: 'Asphalt',
    page: 'dark',
    light: ['0.955 0.002 260', '0.19 0.004 260', '0.23 0.006 260', '0.23 0.006 260', '0.86 0.18 95'],
    dark: ['0.23 0.004 260', '0.88 0.17 95', '0.3 0.005 260'],
    tags: 'industrial bold fast dark',
    fits: 'sport freight event devtool',
    why: 'Road grey and lane yellow. The dark page is grey, not black, so shadows still work.',
    avoid: 'Quiet, private subjects.'
  },
  {
    id: 'lichen',
    name: 'Lichen on stone',
    page: 'tinted',
    light: ['0.935 0.008 140', '0.24 0.015 150', '0.35 0.045 150', '0.8 0.07 125', '0.7 0.14 95'],
    dark: ['0.21 0.012 150', '0.85 0.1 125', '0.29 0.025 148'],
    tags: 'natural minimal calm serious',
    fits: 'portfolio stay property editorial',
    why: 'A stone page you notice, a grey-green that does not say "eco".',
    avoid: 'Cheap phones outdoors: the range between page and surface is small.'
  },
  {
    id: 'ruby-glass',
    name: 'Cinema',
    page: 'dark',
    light: ['0.98 0.004 10', '0.21 0.02 10', '0.45 0.17 18', '0.22 0.04 12', '0.82 0.1 85'],
    dark: ['0.17 0.018 12', '0.76 0.14 20', '0.25 0.07 15'],
    tags: 'dark premium festive elegant',
    fits: 'media event restaurant',
    why: 'Curtain red on a warm black; the light theme stays plain so programmes can be printed.',
    avoid: 'Error-prone forms.'
  },
  {
    id: 'cartography',
    name: 'Map sheet',
    page: 'tinted',
    light: ['0.965 0.018 105', '0.26 0.03 240', '0.43 0.1 245', '0.88 0.06 135', '0.6 0.15 45'],
    dark: ['0.22 0.02 240', '0.8 0.09 235', '0.3 0.04 160'],
    tags: 'natural precise friendly retro',
    fits: 'stay civic cause freight',
    why: 'Land, water, contour: three soft colours with a meaning each.',
    avoid: 'Pages without any place or route in them.'
  },
  {
    id: 'ink-blot',
    name: 'Blue-black ink',
    page: 'plain',
    light: ['0.978 0.004 250', '0.22 0.045 262', '0.28 0.07 262', '0.22 0.045 262', '0.72 0.12 200'],
    dark: ['0.175 0.03 262', '0.85 0.06 240', '0.24 0.045 262'],
    tags: 'serious trust precise editorial',
    fits: 'money civic docs admin',
    why: 'One ink for text, buttons and band; it looks written, not branded.',
    avoid: 'Playful products.'
  },
  {
    id: 'papaya',
    name: 'Papaya',
    page: 'plain',
    light: ['0.988 0.005 50', '0.24 0.03 35', '0.55 0.17 38', '0.91 0.05 55', '0.5 0.1 165'],
    dark: ['0.2 0.018 40', '0.78 0.14 45', '0.3 0.045 45'],
    tags: 'warm friendly young fresh',
    fits: 'restaurant launch course sport',
    why: 'Orange deep enough for white labels, with leaf green as its counterweight.',
    avoid: 'Warning-heavy tools.'
  },
  {
    id: 'aubergine',
    name: 'Aubergine and lime',
    page: 'tinted',
    light: ['0.965 0.01 330', '0.25 0.05 325', '0.33 0.09 325', '0.28 0.075 325', '0.86 0.17 118'],
    dark: ['0.205 0.035 325', '0.88 0.16 118', '0.28 0.06 325'],
    tags: 'bold young festive playful',
    fits: 'event media launch portfolio',
    why: 'Dark aubergine with an acid mark: a night programme that still prints well.',
    avoid: 'Quiet services.'
  },
  {
    id: 'zinc-sun',
    name: 'Zinc and sun',
    page: 'plain',
    light: ['0.975 0.003 240', '0.26 0.012 240', '0.44 0.11 248', '0.89 0.012 240', '0.83 0.16 88'],
    dark: ['0.205 0.008 240', '0.79 0.1 245', '0.275 0.014 240'],
    tags: 'precise dense trust readable',
    fits: 'admin civic freight dashboard',
    why: 'A calm working grey; yellow marks the selected row, so selection never looks like a link.',
    avoid: 'Brand-led pages.'
  },
  {
    id: 'peat',
    name: 'Peat and heather',
    page: 'tinted',
    light: ['0.945 0.01 60', '0.24 0.025 50', '0.32 0.045 45', '0.79 0.05 340', '0.5 0.12 340'],
    dark: ['0.205 0.015 50', '0.83 0.07 340', '0.28 0.025 45'],
    tags: 'cosy handmade premium natural',
    fits: 'shop restaurant stay',
    why: 'Peat brown actions with heather, for things made slowly.',
    avoid: 'Speed, technology, sport.'
  },
  {
    id: 'swimming-pool',
    name: 'Swimming pool',
    page: 'coloured',
    light: ['0.84 0.09 195', '0.22 0.05 225', '0.28 0.07 230', '0.28 0.07 230', '0.68 0.2 35'],
    dark: ['0.23 0.045 222', '0.84 0.1 195', '0.31 0.06 220'],
    tags: 'fresh loud young fast',
    fits: 'sport event launch',
    why: 'Tile turquoise edge to edge with lane-rope orange.',
    avoid: 'Text-heavy pages.'
  },
  {
    id: 'vellum',
    name: 'Vellum',
    page: 'plain',
    light: ['0.992 0.004 100', '0.25 0.015 80', '0.38 0.075 250', '0.955 0.01 95', '0.55 0.17 28'],
    dark: ['0.195 0.008 80', '0.83 0.07 245', '0.255 0.012 80'],
    tags: 'editorial readable elegant minimal',
    fits: 'editorial docs portfolio course',
    why: 'Brown-black text, blue links, a red for corrections: what a well-printed book uses.',
    avoid: 'Products with a strong brand colour.'
  },
  {
    id: 'control-green',
    name: 'Control room',
    page: 'dark',
    light: ['0.96 0.006 190', '0.22 0.02 200', '0.38 0.06 190', '0.26 0.025 200', '0.8 0.15 75'],
    dark: ['0.245 0.016 200', '0.86 0.1 170', '0.3 0.02 198'],
    tags: 'technical dense industrial dark',
    fits: 'freight dashboard devtool admin',
    why: 'Panel grey-green, pale lamps. States are told apart by shape first, colour second.',
    avoid: 'Consumer apps.'
  },
  {
    id: 'raspberry-cream',
    name: 'Raspberry and mint',
    page: 'plain',
    light: ['0.988 0.005 170', '0.25 0.03 350', '0.48 0.18 355', '0.92 0.04 170', '0.5 0.09 172'],
    dark: ['0.2 0.02 350', '0.79 0.12 355', '0.3 0.035 172'],
    tags: 'playful fresh friendly festive',
    fits: 'restaurant shop course event',
    why: 'Raspberry buttons on mint blocks; cheerful and still 4.5:1.',
    avoid: 'Industrial and legal subjects.'
  },
  {
    id: 'granite-pine',
    name: 'Granite and pine',
    page: 'tinted',
    light: ['0.95 0.003 250', '0.23 0.01 250', '0.36 0.07 158', '0.31 0.055 160', '0.75 0.13 85'],
    dark: ['0.205 0.007 250', '0.8 0.11 155', '0.285 0.04 160'],
    tags: 'serious natural industrial trust',
    fits: 'civic property cause money',
    why: 'Public-building grey with pine; it looks maintained rather than designed.',
    avoid: 'Fashion.'
  },
  {
    id: 'school-map',
    name: 'Crayon box',
    page: 'plain',
    light: ['0.992 0.006 95', '0.26 0.04 260', '0.47 0.15 255', '0.89 0.13 92', '0.62 0.2 25'],
    dark: ['0.21 0.03 260', '0.79 0.11 250', '0.33 0.07 255'],
    tags: 'playful friendly loud readable',
    fits: 'course cause event',
    why: 'Three crayons and a lot of white, for children and the adults who help them.',
    avoid: 'Teenagers, who notice at once.'
  }
]

return Object.assign(e, { PALETTES }) })();
m[17] = (() => { const e = {};
const p = (id, name, kind, fits, parts, why, avoid, check, rules) => ({ id, name, kind, fits, parts, why, avoid, check, rules })

const PATTERNS = [
  p(
    'slot-picker',
    'Slot picker',
    'section',
    'health restaurant sport civic',
    [
      'Who or what the visit is for',
      'Days as a row, with weekday and date',
      'Free times under each day',
      'The next free slot, named in words',
      'What happens after choosing'
    ],
    'People choose a day first and a time second; showing both at once saves a screen.',
    'A month calendar where most days are empty, and times that look free until the last step.',
    'Can the first free slot be found in five seconds without scrolling?',
    ['a11y/target-size', 'ux/current-location']
  ),
  p(
    'visit-summary',
    'Visit summary',
    'page',
    'health stay event restaurant',
    ['Date, time and place in one block', 'What to bring', 'Change or cancel, with the deadline', 'Add to calendar', 'Contact for questions'],
    'After booking people come back for one thing: when and where.',
    'A thank-you page without the data, and cancelling only by phone.',
    'Does a printed copy hold everything needed on the day?',
    ['ux/confirm-destructive']
  ),
  p(
    'product-shelf',
    'Product shelf',
    'page',
    'shop',
    [
      'Category name and number of goods',
      'Filters with the number behind each option',
      'Goods: picture, name, price, one difference',
      'Load more, with the count so far'
    ],
    'Comparing needs equal pictures, equal text lengths and the price in the same place.',
    'Endless scroll that hides the footer, and prices that appear on hover.',
    'After opening a product and going back, is the place in the list kept?',
    ['ux/refresh-in-place', 'perf/img-dimensions']
  ),
  p(
    'product-page',
    'Product page',
    'page',
    'shop',
    [
      'Pictures at useful angles, one with a sense of scale',
      'Name, price, delivery date',
      'Choice of size or colour, with what is out of stock',
      'Add to basket',
      'Measurements, material, care',
      'Returns in one sentence'
    ],
    'The questions come in this order: is it the one, what does it cost, when does it arrive.',
    'A price without delivery, and a size choice that only says "unavailable" after pressing.',
    'Can someone answer "will it fit and when will it come" without opening a tab?',
    ['seo/jsonld-required', 'a11y/form-errors']
  ),
  p(
    'basket',
    'Basket',
    'section',
    'shop restaurant',
    ['Lines with quantity to type or step', 'Remove, with undo', 'Delivery cost or the way to know it', 'Sum with tax', 'One action to pay'],
    'Surprises in the sum are why people leave.',
    'A voucher field above the total, which sends people away to look for one.',
    'Is the final sum visible before any personal data is asked for?',
    ['ux/review-before-submit']
  ),
  p(
    'checkout',
    'Checkout',
    'page',
    'shop event stay',
    ['Contact', 'Delivery', 'Payment', 'Check and pay', 'The order beside every step'],
    'Guest first; an account is offered after payment, when the data is already there.',
    'Forced registration, and one long page without a sense of the end.',
    'Can the order be finished with autofill and one hand?',
    ['a11y/autocomplete-valid', 'ux/current-location']
  ),
  p(
    'kpi-with-reason',
    'Number with its reason',
    'section',
    'dashboard money admin sport',
    ['The number with unit and period', 'Change against a named period', 'The largest part of the change', 'Link to the rows behind it'],
    'A number alone asks a question; the reason beside it answers one.',
    'Eight equal tiles, and arrows without saying "against what".',
    'Can a reader say what to do next after reading the block?',
    ['design/one-primary']
  ),
  p(
    'overview-dashboard',
    'Overview',
    'page',
    'dashboard freight admin',
    ['What needs a person now', 'One main trend with the target', 'Two or three breakdowns', 'Recent changes', 'Time of the data'],
    'Exceptions first, trend second, details on demand.',
    'A wall of charts in equal sizes.',
    'With everything normal, is the page calm?',
    ['a11y/no-color-only', 'ux/loading-state']
  ),
  p(
    'filter-table',
    'Table with filters',
    'page',
    'admin dashboard money freight',
    [
      'Search and saved filters',
      'Active filters as removable words',
      'Table with sort in the header',
      'Row actions at the end of the row',
      'Count, page size, pages'
    ],
    'Daily work happens here; the filter state must survive a reload, so it lives in the URL.',
    'Actions that appear only on hover, and filters that reset after an edit.',
    'Does the address, sent to a colleague, show the same rows?',
    ['a11y/table-headers', 'ux/filters-visible']
  ),
  p(
    'record-page',
    'Record',
    'page',
    'admin money freight property',
    ['Name, state and the main action', 'Facts in a list of terms', 'What happened, newest first', 'Related records', 'Dangerous actions at the end'],
    'One place for one thing: state first, history last.',
    'Tabs that hide the one field people need.',
    'Can the state be told from the first line?',
    ['a11y/list-children']
  ),
  p(
    'bulk-edit',
    'Edit many',
    'section',
    'admin shop',
    ['Select rows, or all that match', 'How many are selected', 'The actions that apply', 'Preview of the change', 'Undo'],
    'The number of rows is the risk, so it is always visible.',
    '"Select all" that means only this page.',
    'Before pressing, is it clear how many records change?',
    ['ux/confirm-destructive']
  ),
  p(
    'docs-article',
    'Reference page',
    'page',
    'docs devtool',
    ['What it does in one sentence', 'The shortest working example', 'Options in a table', 'Errors and what they mean', 'Related pages'],
    'Readers copy first and read second.',
    'A history of the feature before the example.',
    'Does the first example run when pasted as it is?',
    ['a11y/heading-order', 'a11y/scrollable-region-focusable']
  ),
  p(
    'docs-home',
    'Documentation home',
    'page',
    'docs devtool',
    ['Search', 'Start here, in three steps', 'Tasks, named with verbs', 'Reference', 'What changed'],
    'New readers need a path, returning readers need search.',
    'A grid of icons that repeats the menu.',
    'Can a newcomer reach a running example in two clicks?',
    ['a11y/landmarks']
  ),
  p(
    'live-cover',
    'Cover with the real thing',
    'section',
    'launch devtool course',
    ['One sentence: what it does for whom', 'The product itself, working or drawn from real data', 'One action', 'What it costs or that it is free'],
    'The product explains itself faster than an abstract picture.',
    'A gradient, a badge "new", two equal buttons and a screenshot in perspective.',
    'Hide the logo: is it still clear what the page sells?',
    ['design/own-direction', 'design/one-primary']
  ),
  p(
    'how-it-works',
    'Three moments',
    'section',
    'launch money course health',
    ['Before: the situation the reader knows', 'The step they take', 'What they have afterwards', 'How long it takes'],
    'A real sequence with times and results, not three icons.',
    'Numbered circles for things that are not steps.',
    'Does each step name something the reader can see or hold?',
    ['design/own-direction']
  ),
  p(
    'price-table',
    'Prices',
    'section',
    'launch money course sport',
    ['What everybody gets', 'Plans by who they are for', 'Price with tax and period', 'Limits in numbers', 'How to leave'],
    'Differences go in rows, so the eye compares across.',
    '"Most popular" without data and "contact us" as a price.',
    'Can the yearly cost for one concrete user be worked out?',
    ['ux/review-before-submit']
  ),
  p(
    'questions',
    'Real questions',
    'section',
    'launch health civic shop event',
    ['Questions people asked, in their words', 'The answer in the first sentence', 'A link when there is more'],
    'It takes load off support when the questions are real.',
    'Advertising written as questions.',
    'Did a customer really ask it?',
    ['html/details-summary']
  ),
  p(
    'date-range',
    'Stay from and to',
    'section',
    'stay property',
    ['Two dates with nights counted', 'Month with prices or free days', 'Guests', 'Total with all fees', 'Cancellation in one line'],
    'Price depends on dates, so both are seen together.',
    'A price "from" that no date gives.',
    'Is the total the same on the next page?',
    ['ux/review-before-submit', 'html/input-type']
  ),
  p(
    'place-page',
    'Place',
    'page',
    'stay restaurant property event',
    ['Where it is, in words and on a map', 'What it is like, with real pictures', 'Facts: size, access, hours', 'How to get there without a car', 'Booking'],
    'People check if it suits them before they check the price.',
    'Pictures without captions, and a map as the only address.',
    'Would a wheelchair user know whether they can get in?',
    ['seo/jsonld-required']
  ),
  p(
    'lead-story',
    'Front page',
    'page',
    'editorial media',
    ['One lead', 'Three to five seconds, smaller', 'Sections with their own lead', 'Most recent, by time', 'Corrections'],
    'Size says what matters today.',
    'Twelve equal cards.',
    'Squint: is there one first thing?',
    ['a11y/heading-order']
  ),
  p(
    'long-read',
    'Long read',
    'page',
    'editorial docs cause',
    [
      'Heading, summary, author, date, reading time',
      'Text in one column',
      'Notes and sources beside the text',
      'Figures with a sentence on what they show',
      'What to read next'
    ],
    'The page should be forgotten while reading.',
    'Bars that follow the scroll and boxes between paragraphs.',
    'Is the line between 45 and 75 characters on a laptop?',
    ['design/measure', 'a11y/text-spacing']
  ),
  p(
    'project-index',
    'Index of work',
    'page',
    'portfolio',
    ['Name, year, role, client or kind', 'One line about the result', 'A picture on the project page, not in the list', 'Contact as text'],
    'A list shows range at once and loads fast.',
    'A mosaic of pictures without names.',
    'Can a visitor find the project closest to theirs in ten seconds?',
    ['a11y/link-text']
  ),
  p(
    'case-page',
    'One project',
    'page',
    'portfolio launch',
    ['The problem in two sentences', 'What was made, large', 'Decisions with reasons', 'Result with numbers and their source', 'Who did what'],
    'Decisions show skill better than pictures.',
    'Mock-ups on marble.',
    'Is any number there without a source? Remove it.',
    ['design/placeholder-copy']
  ),
  p(
    'menu-card',
    'Menu',
    'page',
    'restaurant',
    ['Hours and whether it is open now', 'Dishes by course, with prices', 'Allergens as words or numbers with a key', 'Booking or a phone number', 'Address'],
    'It is read on a phone, in the street, often in the sun.',
    'A PDF.',
    'Can the price of a dish be found with one thumb in three seconds?',
    ['seo/jsonld-required', 'a11y/contrast-literal']
  ),
  p(
    'lesson',
    'Lesson',
    'page',
    'course',
    ['Goal in one sentence', 'One idea', 'An exercise with an answer at once', 'What was wrong and why', 'Next, and where you are'],
    'An answer within seconds teaches more than a longer text.',
    'Points and flames that reward opening the app.',
    'After an error, does the learner know what to try?',
    ['a11y/status-message-live', 'ux/error-recovery']
  ),
  p(
    'course-path',
    'Path of a course',
    'section',
    'course docs',
    ['Where you are', 'What is done', 'The next lesson with its length', 'What is locked and why'],
    'The next step is bigger than the past ones.',
    'A map of badges.',
    'Can the learner continue with one press from the first screen?',
    ['a11y/no-color-only']
  ),
  p(
    'account-overview',
    'Account',
    'page',
    'money',
    ['Balance and what is available', 'What will leave soon', 'Latest transactions by day', 'Transfer and other main tasks'],
    'People open it to answer: can I pay for this?',
    'Offers above the balance.',
    'Are positive and negative amounts told apart without colour?',
    ['a11y/no-color-only', 'i18n/intl-format']
  ),
  p(
    'money-form',
    'Send money',
    'section',
    'money cause',
    ['To whom, with recent names', 'How much, with the fee', 'When it arrives', 'Check, with the name of the receiver', 'Receipt'],
    'The check step repeats the amount and the name in large type.',
    'A confirmation that only says "Are you sure?".',
    'Would a wrong digit be noticed before sending?',
    ['ux/confirm-destructive', 'ux/review-before-submit']
  ),
  p(
    'give',
    'Donation',
    'section',
    'cause',
    ['What one amount does, concretely', 'Three amounts and a free one', 'Once or monthly, with no default for monthly', 'Where the money goes, as a table'],
    'A concrete effect beats a sad picture.',
    'A monthly gift chosen in advance.',
    'Is the way to stop a monthly gift written before paying?',
    ['ux/review-before-submit']
  ),
  p(
    'programme',
    'Programme',
    'page',
    'event media',
    ['Days', 'Hours down, rooms across', 'What is on now', 'My choice, kept on the device', 'Changes, with the time of the change'],
    'Conflicts between rooms are only visible in a grid; on a phone it becomes a list by hour.',
    'Speakers in a grid of circles and times in a PDF.',
    'At 14:10, can a guest find the next talk in one look?',
    ['a11y/table-headers', 'a11y/scrollable-region-focusable']
  ),
  p(
    'ticket-choice',
    'Tickets',
    'section',
    'event sport media',
    ['Kinds with price and what they include', 'How many are left, only if true', 'Quantity', 'Sum with fees'],
    'All fees are in the first price.',
    'A timer in the basket without need.',
    'Is the first price also the last?',
    ['ux/review-before-submit']
  ),
  p(
    'service-start',
    'Start of a service',
    'page',
    'civic health money',
    ['What the service is for', 'Who can use it', 'What you need at hand', 'How long it takes', 'Start'],
    'It stops people who would fail at step six.',
    'A login as the first screen.',
    'Can someone tell in 20 seconds if this is for them?',
    ['ux/plain-errors']
  ),
  p(
    'one-question',
    'One question per page',
    'section',
    'civic health money course',
    ['The question as the heading', 'Help directly below', 'The answer', 'Continue', 'Back that keeps the answer'],
    'It works on small screens, with zoom and with stress.',
    'Progress bars that jump.',
    'Is the answer kept after going back?',
    ['a11y/input-label', 'ux/keep-input']
  ),
  p(
    'check-answers',
    'Check your answers',
    'page',
    'civic shop money health',
    ['Answers as question and answer', 'Change beside each', 'What happens after sending', 'Send'],
    'Mistakes are cheaper here than after.',
    'A form that is only greyed out.',
    'Does "change" return to the check, not through all steps?',
    ['ux/review-before-submit']
  ),
  p(
    'shipment-trail',
    'Trail of a shipment',
    'section',
    'freight shop',
    ['Where it is now, in words', 'Expected arrival with a range', 'Stops with times', 'What to do when late'],
    'The next event is more useful than the past.',
    'A map with a moving truck and no time.',
    'Does the first line answer "when"?',
    ['a11y/no-color-only']
  ),
  p(
    'board',
    'Status board',
    'page',
    'freight event sport admin',
    ['Rows ordered by time', 'State as a word and a shape', 'Late and changed rows marked', 'Time of the last update'],
    'It is read from three metres.',
    'Pages that turn by themselves.',
    'Can a late row be found in a black-and-white print?',
    ['a11y/no-color-only', 'a11y/pause-auto-motion']
  ),
  p(
    'trace',
    'Trace of a request',
    'section',
    'devtool',
    ['Total time', 'Steps as bars on one time axis', 'The slowest step marked', 'Input and output of a step'],
    'Length is time, so the slow part is seen before it is read.',
    'A list of durations without a common axis.',
    'Is the cause visible without opening a step?',
    ['a11y/chart-alternative']
  ),
  p(
    'plan-and-facts',
    'Plan with facts',
    'section',
    'property stay',
    ['Floor plan with sizes', 'Area, floor, year, energy class', 'Price and monthly costs', 'What is not included'],
    'A plan answers more than twenty pictures.',
    'Pictures from corners with a wide lens.',
    'Can a buyer tell if their table fits?',
    ['a11y/img-alt']
  ),
  p(
    'training-week',
    'Week of training',
    'section',
    'sport health',
    ['Seven days with planned and done', 'Today, large', 'Change against last week', 'Rest is a plan too'],
    'A week is the unit people plan in.',
    'Rings that punish a day off.',
    'Does a missed day show what to do now?',
    ['a11y/no-color-only']
  ),
  p(
    'episode-list',
    'Episodes',
    'page',
    'media editorial course',
    ['Latest, with play', 'Title, length, date, one sentence', 'Transcript', 'Where else to listen'],
    'Length decides what fits the bus ride.',
    'A player that starts by itself.',
    'Is there a transcript for every episode?',
    ['a11y/media-alternative', 'a11y/no-autoplay-audio']
  ),
  p(
    'sign-in',
    'Sign in',
    'page',
    'admin money course shop dashboard',
    ['Email and password that a manager can fill', 'Passkey', 'Forgotten password', 'Create an account, as a link'],
    'The shortest page of the product.',
    'Blocking paste, and "wrong data" without saying what to do.',
    'Does a password manager fill it at once?',
    ['a11y/autocomplete-valid', 'html/password-autocomplete']
  ),
  p(
    'settings',
    'Settings',
    'page',
    'admin dashboard money media launch',
    ['Groups named like the user thinks', 'Each setting with its effect', 'Saved at once, or one save per group', 'Export and delete account'],
    'Search beats a deep tree.',
    'Mixing settings that save at once with some that need a button.',
    'Is it always clear whether a change is saved?',
    ['ux/confirm-destructive']
  ),
  p(
    'first-run',
    'First run',
    'section',
    'launch admin dashboard devtool',
    ['One example the user can touch', 'Three tasks at most', 'What is ready and what is missing', 'A way to skip'],
    'An example with data teaches more than a tour.',
    'Eight tooltips in a row.',
    'Can it be skipped and found again?',
    ['ux/empty-state']
  ),
  p(
    'site-footer',
    'Footer that works',
    'section',
    'shop launch cause civic restaurant event stay editorial property',
    ['Contact with hours', 'What people look for at the end: returns, access, jobs', 'Legal links', 'Language'],
    'People scroll down on purpose to find contact and conditions.',
    'Forty links in five columns that repeat the menu.',
    'Is there a phone number or an address a person answers?',
    ['a11y/landmarks']
  )
]

return Object.assign(e, { PATTERNS }) })();
m[18] = (() => { const e = {};
const s = (radius, control, border, shadow, density, nav, hero, card, button, label, table, motif, align = 'start') => ({
  radius,
  control,
  border,
  shadow,
  density,
  nav,
  hero,
  card,
  button,
  label,
  table,
  motif,
  align
})

const STYLES = [
  {
    id: 'quiet-care',
    name: 'Quiet care',
    tags: 'calm friendly readable trust',
    fits: 'health civic cause course',
    pages: 'tinted plain',
    type: 'humanist geometric flared serif',
    shape: s(14, 10, 1, 'none', 1.2, 'bar', 'split', 'fill', 'solid', 'plain', 'rows', 'none'),
    use: 'People arrive worried, tired or unsure. One question at a time, a lot of room, no surprise.',
    not: 'Experts who do the same task fifty times a day.',
    do: ['Give every screen one obvious next step.', 'Keep controls at least 48 px high.', 'Say what happens next under the button.'],
    dont: ['Do not hide help behind an icon.', 'Do not use countdowns.']
  },
  {
    id: 'swiss-grid',
    name: 'Grid and air',
    tags: 'minimal precise bold editorial',
    fits: 'portfolio launch event editorial',
    pages: 'plain coloured',
    type: 'grotesque',
    shape: s(0, 0, 0, 'none', 1.25, 'bar', 'index', 'rule', 'solid', 'plain', 'rows', 'none'),
    use: 'The content is strong and there is not much of it. The grid is visible through alignment, not lines.',
    not: 'Teams that add a box whenever something feels empty.',
    do: ['Align every block to one of twelve columns.', 'Use two text sizes and one large size.', 'Let white space separate groups.'],
    dont: ['No shadows and no rounded corners.', 'Do not centre anything.']
  },
  {
    id: 'ledger',
    name: 'Ledger',
    tags: 'precise trust serious dense',
    fits: 'money admin property dashboard',
    pages: 'plain tinted',
    type: 'serif grotesque slab',
    shape: s(4, 4, 1, 'none', 0.95, 'bar', 'split', 'outline', 'solid', 'caps', 'ledger', 'none'),
    use: 'Numbers are the subject. Columns line up, sums have a double rule, notes stay small.',
    not: 'Pages without figures; it becomes an empty form.',
    do: ['Set figures with tabular numerals, aligned right.', 'Put the unit in the header, not in every cell.', 'Mark totals with a rule, not with colour.'],
    dont: ['Do not colour negative numbers only; add the minus.', 'Do not round without saying so.']
  },
  {
    id: 'broadsheet',
    name: 'Broadsheet',
    tags: 'editorial serious retro trust',
    fits: 'editorial media civic',
    pages: 'tinted plain',
    type: 'serif grotesque',
    shape: s(0, 2, 0, 'none', 1.05, 'masthead', 'index', 'rule', 'outline', 'caps', 'rows', 'none', 'center'),
    use: 'Many pieces of text compete for the front page. Rules and column widths rank them.',
    not: 'Single-purpose pages.',
    do: ['Rank stories by size and column width.', 'Separate columns with thin rules.', 'Keep lines between 45 and 75 characters.'],
    dont: ['Do not put stories in cards.', 'Do not use more than one picture per screen height.']
  },
  {
    id: 'control-room',
    name: 'Control room',
    tags: 'technical dense dark precise',
    fits: 'dashboard freight devtool admin',
    pages: 'dark plain',
    type: 'grotesque mono',
    shape: s(6, 4, 1, 'none', 0.8, 'side', 'plain', 'outline', 'solid', 'mono', 'grid', 'none'),
    use: 'A screen that stays open all day and must show the one thing out of range.',
    not: 'First-time visitors.',
    do: ['Normal is grey; only exceptions have colour.', 'Show the time of the last update.', 'Give each state a shape and a word besides the colour.'],
    dont: ['No gauges for values that have no limit.', 'Do not animate numbers.']
  },
  {
    id: 'timetable',
    name: 'Timetable',
    tags: 'fast precise industrial readable',
    fits: 'freight event sport civic stay',
    pages: 'coloured plain dark',
    type: 'condensed grotesque',
    shape: s(2, 2, 2, 'none', 0.95, 'band', 'plain', 'divided', 'solid', 'plain', 'zebra', 'stripe'),
    use: 'People look for one row: a time, a place, a number. The row is the design.',
    not: 'Stories and persuasion.',
    do: ['Start every row with the value people search for.', 'Make times larger than names.', 'Keep past rows visible but quiet.'],
    dont: ['Do not hide columns on a phone; stack them with labels.', 'Do not centre columns.']
  },
  {
    id: 'poster',
    name: 'Poster',
    tags: 'loud bold festive young',
    fits: 'event media launch portfolio',
    pages: 'coloured dark',
    type: 'condensed wide grotesque',
    shape: s(0, 0, 3, 'none', 1.1, 'bar', 'poster', 'divided', 'outline', 'plain', 'grid', 'none'),
    use: 'One event, one date, one action. Read from across the street.',
    not: 'Anything people must fill in for longer than a minute.',
    do: ['Let the heading fill the width.', 'Repeat date and place next to the action.', 'Use heavy rules, 3 px or more.'],
    dont: ['Do not add a second typeface for effect.', 'No shadows.']
  },
  {
    id: 'museum-label',
    name: 'Museum label',
    tags: 'elegant calm minimal premium',
    fits: 'portfolio shop stay media',
    pages: 'plain tinted',
    type: 'serif didone flared',
    shape: s(0, 0, 0, 'none', 1.4, 'bar', 'stack', 'divided', 'outline', 'plain', 'rows', 'none'),
    use: 'Objects speak for themselves; the text is a small label beside them.',
    not: 'Catalogues with hundreds of items.',
    do: ['Give one object the whole width.', 'Set captions small, but never under 14 px.', 'Leave more space than feels right.'],
    dont: ['No badges on objects.', 'Do not write "discover".']
  },
  {
    id: 'shop-counter',
    name: 'Shop counter',
    tags: 'friendly fresh fast',
    fits: 'shop restaurant launch',
    pages: 'plain tinted coloured',
    type: 'geometric grotesque rounded wide',
    shape: s(18, 999, 0, 'none', 1, 'bar', 'panel', 'fill', 'pill', 'plain', 'rows', 'none'),
    use: 'Goods with price and one button; tinted blocks hold pictures of any shape.',
    not: 'Long reading.',
    do: ['Show the price at the first glance.', 'Keep the basket in the same corner on every page.', 'Use one shape for everything that can be pressed.'],
    dont: ['No carousels.', 'Do not crop products to hide their shape.']
  },
  {
    id: 'market-stall',
    name: 'Market stall',
    tags: 'handmade warm cosy retro',
    fits: 'restaurant shop cause',
    pages: 'tinted coloured',
    type: 'slab serif hand',
    shape: s(3, 3, 2, 'none', 1.05, 'masthead', 'stack', 'outline', 'solid', 'plain', 'ledger', 'none', 'center'),
    use: 'Small producers with a changing offer. Price lists, chalk, stamps.',
    not: 'Large, anonymous catalogues.',
    do: ['Write the date of the offer.', 'Let prices line up on dotted leaders.', 'Name the people and places behind the goods.'],
    dont: ['No fake paper texture.', 'No handwriting for prices.']
  },
  {
    id: 'soft-square',
    name: 'Soft square',
    tags: 'friendly young fresh playful',
    fits: 'course launch money shop',
    pages: 'plain coloured tinted',
    type: 'rounded geometric wide',
    shape: s(24, 14, 0, 'none', 1.1, 'bar', 'panel', 'fill', 'solid', 'plain', 'rows', 'none'),
    use: 'A light product with short tasks. Big flat shapes, thick controls, few words.',
    not: 'Dense tools: the corners eat the space.',
    do: ['Use one radius for blocks and a smaller one inside.', 'Fill blocks with flat colour.', 'Celebrate a finished task with words.'],
    dont: ['No outlines and fills together.', 'No shadows under tinted blocks.']
  },
  {
    id: 'index-card',
    name: 'Index card',
    tags: 'retro friendly precise handmade',
    fits: 'course docs cause admin',
    pages: 'tinted plain',
    type: 'slab mono grotesque',
    shape: s(6, 4, 1, 'edge', 1, 'bar', 'split', 'tab', 'solid', 'mono', 'ledger', 'none'),
    use: 'Knowledge in small units that can be sorted: notes, exercises, recipes, cases.',
    not: 'One long story.',
    do: ['Give each card a tab with its category.', 'Keep one idea per card.', 'Show the number of cards in a stack.'],
    dont: ['Do not nest cards.', 'Do not turn cards into buttons with several links.']
  },
  {
    id: 'blueprint-sheet',
    name: 'Drawing sheet',
    tags: 'technical precise industrial',
    fits: 'property devtool docs freight',
    pages: 'dark plain',
    type: 'mono grotesque',
    shape: s(0, 0, 1, 'none', 1, 'bar', 'split', 'outline', 'outline', 'mono', 'grid', 'grid'),
    use: 'Plans, parts and measurements. A fine grid and dimension lines carry the look.',
    not: 'Warm, personal subjects.',
    do: ['Label drawings with real dimensions.', 'Number figures and refer to the numbers.', 'Keep all lines at one or two weights.'],
    dont: ['Do not use the grid behind running text.', 'No decorative coordinates that mean nothing.']
  },
  {
    id: 'civic-form',
    name: 'Public counter',
    tags: 'readable trust serious civic',
    fits: 'civic health money cause',
    pages: 'plain',
    type: 'grotesque humanist serif',
    shape: s(0, 0, 2, 'none', 1.1, 'band', 'plain', 'divided', 'solid', 'plain', 'rows', 'none'),
    use: 'Everybody has to use it, once, on any device. Plain words and thick borders.',
    not: 'Brands that sell a feeling.',
    do: ['Ask one thing per page.', 'Say who can use the service before the first field.', 'Repeat all answers before sending.'],
    dont: ['Do not use placeholder text as a label.', 'Do not split a form into columns.']
  },
  {
    id: 'field-guide',
    name: 'Field guide',
    tags: 'natural calm editorial friendly',
    fits: 'stay cause course civic',
    pages: 'tinted plain',
    type: 'serif slab humanist',
    shape: s(8, 6, 0, 'none', 1.15, 'bar', 'split', 'rule', 'solid', 'plain', 'rows', 'none'),
    use: 'Places, plants, routes: things to recognise and compare outdoors.',
    not: 'Software.',
    do: ['Pair each picture with a name and one fact.', 'Use the same order of facts everywhere.', 'Write distances and times, not adjectives.'],
    dont: ['No stock landscapes as decoration.', 'Do not put text on pictures.']
  },
  {
    id: 'parts-catalogue',
    name: 'Parts catalogue',
    tags: 'dense industrial precise retro',
    fits: 'shop admin freight devtool',
    pages: 'plain tinted',
    type: 'grotesque condensed mono',
    shape: s(0, 2, 1, 'none', 0.85, 'band', 'plain', 'divided', 'solid', 'mono', 'grid', 'numbers'),
    use: 'Buyers know the code. Small pictures, exact data, order from the list.',
    not: 'Gifts and inspiration.',
    do: ['Show code, size, stock and price in the list.', 'Let quantity be typed.', 'Keep filters beside the results.'],
    dont: ['Do not hide stock until the basket.', 'No full-width pictures.']
  },
  {
    id: 'big-type',
    name: 'Big type',
    tags: 'bold elegant young minimal',
    fits: 'portfolio launch media event',
    pages: 'plain coloured dark',
    type: 'wide grotesque didone serif',
    shape: s(0, 999, 1, 'none', 1.3, 'bar', 'poster', 'rule', 'pill', 'plain', 'rows', 'none'),
    use: 'There are no pictures, or they come later. The sentence is the picture.',
    not: 'Languages with long words, unless the size drops on phones.',
    do: ['Write the heading first and design around it.', 'Break lines by sense.', 'Drop to a small text size at once; skip the middle.'],
    dont: ['Do not animate letters.', 'Do not set more than two lines in the largest size.']
  },
  {
    id: 'console',
    name: 'Console',
    tags: 'technical fast dark minimal',
    fits: 'devtool docs dashboard',
    pages: 'dark plain',
    type: 'mono grotesque',
    shape: s(4, 4, 1, 'none', 0.95, 'bar', 'stack', 'outline', 'solid', 'mono', 'rows', 'none'),
    use: 'The reader will copy a command before reading a sentence.',
    not: 'People who fear a command line.',
    do: ['Put a command that works above everything else.', 'Show real output.', 'Make every block of code copyable.'],
    dont: ['No blinking cursors.', 'Do not set paragraphs in mono.']
  },
  {
    id: 'ticket',
    name: 'Ticket',
    tags: 'festive retro playful fast',
    fits: 'event stay restaurant sport',
    pages: 'coloured tinted dark',
    type: 'condensed slab wide rounded',
    shape: s(12, 8, 0, 'none', 1, 'bar', 'panel', 'lift', 'solid', 'mono', 'ledger', 'ticks'),
    use: 'The result is a pass: a seat, a table, a time. Show it as one from the first screen.',
    not: 'Services without a moment in time.',
    do: [
      'Show date, time and place in the same order everywhere.',
      'Keep the pass readable without colour, for printing.',
      'Offer a calendar file after booking.'
    ],
    dont: ['Do not perforate every card.', 'No barcodes as decoration.']
  },
  {
    id: 'club-kit',
    name: 'Club kit',
    tags: 'fast bold loud young',
    fits: 'sport event media',
    pages: 'dark coloured plain',
    type: 'condensed grotesque wide',
    shape: s(4, 4, 0, 'none', 0.95, 'band', 'panel', 'fill', 'solid', 'caps', 'zebra', 'stripe'),
    use: 'Results, training, teams. Numbers are large and names are short.',
    not: 'Calm subjects.',
    do: ['Make the number the largest thing in a block.', 'Show the change against last time.', 'Keep team colours in one stripe.'],
    dont: ['No italics to suggest speed.', 'Do not cut blocks at an angle.']
  },
  {
    id: 'reading-room',
    name: 'Reading room',
    tags: 'calm editorial readable elegant',
    fits: 'editorial docs course portfolio',
    pages: 'plain tinted',
    type: 'serif humanist flared',
    shape: s(4, 6, 0, 'none', 1.2, 'bar', 'plain', 'rule', 'outline', 'plain', 'rows', 'none'),
    use: 'Text is the product. One column, notes in the margin, nothing that moves.',
    not: 'Comparison and choice.',
    do: ['Hold the measure near 65 characters.', 'Put notes beside the line they belong to.', 'Show how long the text is.'],
    dont: ['No sticky bars over the text.', 'No newsletter box in the middle of a sentence.']
  },
  {
    id: 'house-style',
    name: 'Brass plate',
    tags: 'premium serious elegant trust',
    fits: 'property money stay civic',
    pages: 'plain tinted dark',
    type: 'serif flared slab didone',
    shape: s(2, 2, 1, 'none', 1.25, 'bar', 'panel', 'divided', 'solid', 'caps', 'ledger', 'none'),
    use: 'A firm with an address, a history and expensive decisions.',
    not: 'Impulse purchases.',
    do: ['Name the person who answers.', 'Show fees in a table.', 'Keep one deep block of colour per page.'],
    dont: ['No gold gradients.', 'No quotation without a source.']
  },
  {
    id: 'workbench',
    name: 'Workbench',
    tags: 'dense friendly precise minimal',
    fits: 'admin dashboard launch devtool',
    pages: 'plain tinted',
    type: 'grotesque geometric humanist',
    shape: s(10, 8, 1, 'soft', 0.9, 'side', 'plain', 'outline', 'solid', 'plain', 'rows', 'none'),
    use: 'A daily tool for a mixed team. Familiar controls, tight but not cramped.',
    not: 'A campaign page.',
    do: ['Keep actions beside the thing they change.', 'Let people undo instead of asking twice.', 'Use shadow only for layers that float.'],
    dont: ['Do not frame every group.', 'No icon without a word in the side navigation.']
  },
  {
    id: 'block-print',
    name: 'Block print',
    tags: 'playful bold handmade loud',
    fits: 'cause event course restaurant',
    pages: 'coloured tinted plain',
    type: 'slab grotesque rounded hand',
    shape: s(8, 8, 2, 'hard', 1.05, 'bar', 'split', 'outline', 'block', 'plain', 'grid', 'none'),
    use: 'A group with energy and no budget: thick lines, solid shadow, flat colour.',
    not: 'Institutions that must look neutral. The look is known; use it with one colour, not five.',
    do: ['Use a single shadow direction and length.', 'Let buttons move into their shadow when pressed.', 'Keep text blocks plain between the loud ones.'],
    dont: ['Do not rotate cards.', 'Do not use five background colours.']
  }
]

return Object.assign(e, { STYLES }) })();
m[19] = (() => { const e = {};
const SCENES = {
  health: {
    kind: 'site',
    brand: 'Lipowa Clinic',
    nav: ['Book a visit', 'Doctors', 'Prices', 'Getting here'],
    title: 'See a doctor this week',
    lead: 'Choose a time below. You need no account, and you can move the visit until the evening before.',
    action: 'Book this time',
    second: 'Call 17 000 00 00',
    signature: 'slots',
    patterns: ['slot-picker', 'visit-summary', 'one-question', 'service-start'],
    charts: ['line', 'dot-range', 'table'],
    cards: {
      title: 'Doctors who see new patients',
      items: [
        ['Anna Wolska', 'Family doctor', 'Room 4, ground floor. Speaks Polish and English.'],
        ['Piotr Zając', 'Heart and blood pressure', 'Room 11, by the lift. ECG on the same day.'],
        ['Ewa Śliwa', 'Skin', 'Room 7. Bring photos of changes you noticed.']
      ]
    },
    table: {
      title: 'What a visit costs',
      head: ['Visit', 'Length', 'With insurance', 'Without'],
      rows: [
        ['First visit', '30 min', '0 zł', '190 zł'],
        ['Follow-up', '15 min', '0 zł', '120 zł'],
        ['ECG with description', '20 min', '0 zł', '80 zł'],
        ['Visit at home', '45 min', '60 zł', '260 zł']
      ],
      num: [1, 2, 3]
    },
    form: {
      title: 'Who is coming?',
      note: 'We use this only for this visit.',
      fields: [
        ['name', 'Name and surname', 'text', 'name', '', 'Janina Kowal'],
        ['phone', 'Phone', 'tel', 'tel', 'Only if the doctor is late', '600 00', 'Enter a phone number with 9 digits, like 600 000 000'],
        ['reason', 'What brings you in? (optional)', 'textarea', '', 'One sentence is enough', '']
      ],
      submit: 'Confirm the visit'
    },
    dialog: {
      open: 'Cancel a visit',
      title: 'Cancel the visit on Tuesday?',
      text: 'The time goes back to other patients at once. You can book a new one whenever you like.',
      yes: 'Cancel the visit',
      no: 'Keep the visit'
    },
    empty: ['You have no visits', 'Your next visit will be shown here, with the room and what to bring.', 'Book the first one'],
    error: ['The visit was not booked', 'Someone took 9:40 a moment ago. Your details are kept; choose another time.', 'Show free times'],
    loading: 'Loading free times',
    success: 'Visit booked for Tuesday, 9:40. We sent the address by text message.'
  },
  shop: {
    kind: 'site',
    brand: 'Glina & Dąb',
    nav: ['Shelf', 'Seconds', 'Workshop', 'Delivery', 'Basket (3)'],
    title: 'Stoneware for every day',
    lead: 'Thrown by hand in Rzeszów, in small firings. What you see is on the shelf and leaves within two days.',
    action: 'See the shelf',
    second: 'See the seconds',
    patterns: ['product-shelf', 'product-page', 'basket', 'checkout'],
    charts: ['bar', 'column', 'number'],
    cards: {
      title: 'Before you order',
      items: [
        ['Delivery', '14 zł, free from 250 zł', 'Two working days in Poland, up to six in the EU.'],
        ['Returns', '30 days', 'Send it back in any box. We pay for broken things.'],
        ['Seconds', 'From 40% less', 'A crooked rim or a bubble in the glaze. Shown on every picture.']
      ]
    },
    table: {
      title: 'Your basket',
      head: ['Thing', 'Maker', 'Quantity', 'Price'],
      rows: [
        ['Bowl, 14 cm, grey', 'Pracownia Ruda', '2', '118 zł'],
        ['Table lamp', 'Pracownia Ruda', '1', '280 zł'],
        ['Delivery', '', '', '0 zł']
      ],
      sum: ['Together, with tax', '', '3', '398 zł'],
      num: [2, 3]
    },
    form: {
      title: 'Where should it go?',
      note: 'No account needed.',
      fields: [
        ['email', 'Email', 'email', 'email', 'For the parcel number', 'ola@example.com'],
        ['postcode', 'Postcode', 'text', 'postal-code', '', '35-01', 'Enter the postcode as 5 digits, like 35-001'],
        ['delivery', 'Delivery', 'select', '', '', 'Parcel locker|Courier, 19 zł|Pick up in Rzeszów, free']
      ],
      submit: 'Go to payment'
    },
    dialog: {
      open: 'Empty the basket',
      title: 'Remove both things?',
      text: 'The bowl is one of the last three. We cannot hold it for you.',
      yes: 'Remove both',
      no: 'Keep them'
    },
    empty: ['Your basket is empty', 'Things you add stay here for a week, also without an account.', 'See what arrived today'],
    error: ['The payment was refused', 'Nothing was charged. The basket is kept; try another card or pay by transfer.', 'Choose another way to pay'],
    loading: 'Loading the shelf',
    success: 'Bowl added. Three things in the basket, 260 zł.'
  },
  dashboard: {
    kind: 'app',
    brand: 'Licznik',
    nav: ['Overview', 'Traffic', 'Orders', 'Customers', 'Reports', 'Settings'],
    title: 'Orders this month',
    lead: '1 to 28 January 2027, all shops. Updated at 14:05.',
    action: 'Share this view',
    second: 'Change period',
    signature: 'trend',
    patterns: ['overview-dashboard', 'kpi-with-reason', 'filter-table', 'settings'],
    charts: ['line', 'bar', 'number', 'heatmap', 'small-multiples'],
    cards: {
      title: 'Needs a person',
      items: [
        ['Refunds up in Gdańsk', '19 this week, 6 usual', 'All for the same lamp. The batch may be faulty.'],
        ['Card payments slower', '4.1 s, 1.8 s usual', 'Since 11:20, only on phones.'],
        ['Stock ends on Thursday', '14 bowls left', 'The next delivery is planned for Monday.']
      ]
    },
    table: {
      title: 'Orders by shop',
      head: ['Shop', 'Orders', 'Change', 'Mean value', 'State'],
      rows: [
        ['Warszawa', '1,204', '+8%', '186 zł', 'On plan'],
        ['Kraków', '877', '+3%', '174 zł', 'On plan'],
        ['Gdańsk', '512', '−11%', '169 zł', 'Below plan'],
        ['Rzeszów', '346', '+21%', '158 zł', 'Above plan']
      ],
      num: [1, 2, 3],
      state: [4, { 'On plan': 'ok', 'Above plan': 'ok', 'Below plan': 'bad' }]
    },
    form: {
      title: 'Tell me when it changes',
      note: 'One email per day at most.',
      fields: [
        ['measure', 'Measure', 'select', '', '', 'Orders per day|Refunds|Mean value'],
        ['limit', 'When it falls below', 'number', '', 'The mean of the last month is 98', '-5', 'Enter a number above 0'],
        ['email', 'Send to', 'email', 'email', '', 'maja@example.com']
      ],
      submit: 'Save the alert'
    },
    dialog: {
      open: 'Delete report',
      title: 'Delete "Winter sale"?',
      text: 'Three colleagues use this report. They will lose it too; the data stays.',
      yes: 'Delete report',
      no: 'Keep it'
    },
    empty: ['No saved reports', 'Save a view with its filters and it will wait here, ready to share.', 'Save this view'],
    error: ['Orders from Gdańsk are missing', 'The shop has not sent data since 11:20. The other three shops are complete.', 'Try again'],
    loading: 'Loading orders',
    success: 'Alert saved. We check it every day at 7:00.'
  },
  docs: {
    kind: 'site',
    brand: 'Paczka',
    nav: ['Guide', 'Reference', 'Examples', 'Changes'],
    title: 'Send your first parcel label',
    lead: 'One request makes a label. This page takes about five minutes and ends with a PDF on your disk.',
    action: 'Copy the command',
    second: 'Read the reference',
    signature: 'code',
    patterns: ['docs-article', 'docs-home', 'long-read'],
    charts: ['table', 'timeline', 'line'],
    cards: {
      title: 'After the first label',
      items: [
        ['Track a parcel', '3 minutes', 'Ask for the state, or let us call your address when it changes.'],
        ['Labels in bulk', '8 minutes', 'Send up to 500 addresses in one file.'],
        ['Handle errors', '5 minutes', 'What each code means and which ones are worth another try.']
      ]
    },
    table: {
      title: 'Fields of a label',
      head: ['Field', 'Type', 'Needed', 'Meaning'],
      rows: [
        ['to', 'address', 'yes', 'Who receives the parcel'],
        ['weight', 'number', 'yes', 'In grams, up to 30000'],
        ['format', 'text', 'no', '"a6" or "a4"; a6 when left out'],
        ['note', 'text', 'no', 'Printed under the address, 40 letters']
      ],
      num: [],
      code: [0, 1]
    },
    form: {
      title: 'Get a test key',
      note: 'Test labels cost nothing and are never sent.',
      fields: [
        ['email', 'Work email', 'email', 'email', '', 'jan@example.com'],
        ['project', 'Name of the project', 'text', '', 'Lower case, no spaces', 'My shop', 'Use lower case letters and hyphens, like my-shop']
      ],
      submit: 'Create the key'
    },
    dialog: {
      open: 'Revoke a key',
      title: 'Revoke the key "my-shop"?',
      text: 'Programs that use it stop working at once. This cannot be undone.',
      yes: 'Revoke the key',
      no: 'Keep the key'
    },
    empty: ['No page matches "webhok"', 'Did you mean webhook? You can also look in the reference by field name.', 'Search for webhook'],
    error: ['The example did not run', 'The key is missing. Set PACZKA_KEY and run it again.', 'Show how to set it'],
    loading: 'Loading the reference',
    success: 'Key created. It is shown only once, so copy it now.'
  },
  launch: {
    kind: 'site',
    brand: 'Zmiana',
    nav: ['How it works', 'Prices', 'Questions', 'Sign in'],
    title: 'The rota is ready before your coffee',
    lead: 'Zmiana plans shifts for cafés and shops with up to 40 people. It knows who asked for Friday off.',
    action: 'Plan your next week',
    second: 'Open the example',
    signature: 'roster',
    patterns: ['live-cover', 'how-it-works', 'price-table', 'questions', 'first-run'],
    charts: ['timeline', 'number', 'progress'],
    cards: {
      title: 'One Monday with Zmiana',
      items: [
        ['7:40', 'Kasia is ill', 'She presses one button. You see the hole in the week.'],
        ['7:41', 'Three people can come', 'We ask those who are free and under their hours.'],
        ['7:52', 'Olek takes it', 'The rota on the wall display changes by itself.']
      ]
    },
    table: {
      title: 'What it costs',
      head: ['Team', 'Per month', 'Places', 'History'],
      rows: [
        ['Up to 5 people', '0 zł', '1', '1 month'],
        ['Up to 15 people', '79 zł', '3', '1 year'],
        ['Up to 40 people', '149 zł', '10', 'All of it']
      ],
      price: 1,
      num: [1, 2]
    },
    form: {
      title: 'Start with your own team',
      note: 'Free for five people. No card.',
      fields: [
        ['place', 'Name of the place', 'text', 'organization', '', 'Kawa na Rynku'],
        ['people', 'How many people work there?', 'number', '', '', '0', 'Enter at least 1'],
        ['email', 'Your email', 'email', 'email', 'We send the first rota here', '']
      ],
      submit: 'Make the first rota'
    },
    dialog: {
      open: 'Clear the week',
      title: 'Clear next week?',
      text: '23 shifts go back to the list. People are told only when you publish again.',
      yes: 'Clear 23 shifts',
      no: 'Keep the week'
    },
    empty: ['No shifts yet', 'Say when you open and how many people you need. We fill the rest.', 'Set opening hours'],
    error: ['The rota was not published', 'Two shifts on Saturday have nobody. The draft is saved.', 'Show the two shifts'],
    loading: 'Planning 23 shifts',
    success: 'Rota published. 9 people got a message.'
  },
  stay: {
    kind: 'site',
    brand: 'Dwa Domy nad Rzeką',
    nav: ['Rooms', 'Getting here', 'Around', 'Contact'],
    title: 'Two wooden houses by the river',
    lead: 'Forty steps to the water, eleven kilometres to the nearest shop. We light the stove before you come.',
    action: 'Ask for these dates',
    second: 'See both houses',
    signature: 'month',
    patterns: ['date-range', 'place-page', 'visit-summary', 'site-footer'],
    charts: ['heatmap', 'column', 'table'],
    cards: {
      title: 'Within an hour',
      items: [
        ['Beaver path', '4 km, flat', 'Starts at the gate. Boots after rain.'],
        ['Canoe to Dynów', '3 hours', 'We bring you back by car, 60 zł for two.'],
        ['Narrow-gauge train', '25 min by car', 'Runs on weekends from May to September.']
      ]
    },
    table: {
      title: 'The two houses',
      head: ['House', 'Sleeps', 'Stove', 'Night, low season', 'Night, summer'],
      rows: [
        ['By the willow', '2', 'Wood', '260 zł', '340 zł'],
        ['Under the oak', '5', 'Wood and gas', '390 zł', '520 zł']
      ],
      num: [1, 3, 4]
    },
    form: {
      title: 'Write to us',
      note: 'Marta answers, usually the same evening.',
      fields: [
        ['name', 'Your name', 'text', 'name', '', 'Tomasz'],
        ['guests', 'How many of you?', 'number', '', 'The larger house sleeps five', '9', 'Up to 5 guests in one house. For more, take both'],
        ['note', 'Anything we should know? (optional)', 'textarea', '', 'A dog, a late arrival, a cot', '']
      ],
      submit: 'Send the question'
    },
    dialog: {
      open: 'Cancel the stay',
      title: 'Cancel 14 to 18 May?',
      text: 'You get back 680 zł of 1,360 zł, because it is less than 14 days before.',
      yes: 'Cancel the stay',
      no: 'Keep the dates'
    },
    empty: ['No free nights in July', 'June and the second half of August still have some.', 'Show June'],
    error: ['Your message was not sent', 'The connection broke. The text is still in the form.', 'Send again'],
    loading: 'Looking for free nights',
    success: 'Sent. Marta will answer to tomasz@example.com.'
  },
  editorial: {
    kind: 'site',
    brand: 'Brzeg',
    nav: ['Today', 'Rivers', 'Towns', 'Work', 'Letters'],
    title: 'The river rose forty centimetres in one night, and nobody was told',
    lead: 'The gauge at Przemyśl worked. The message went to an office that had moved in spring.',
    action: 'Read the story',
    second: 'Listen, 14 minutes',
    patterns: ['lead-story', 'long-read', 'site-footer'],
    charts: ['line', 'small-multiples', 'map-points', 'table'],
    cards: {
      title: 'Also today',
      items: [
        ['The last basket weaver has two students', 'Work', 'They came for a weekend in March and stayed.'],
        ['Why the new square is empty at noon', 'Towns', 'Stone, no shade, 41 degrees at the bench.'],
        ['You wrote to us about buses', 'Letters', 'Eleven answers, and one timetable we got wrong.']
      ]
    },
    table: {
      title: 'Water level on the San',
      head: ['Gauge', 'Monday', 'Tuesday', 'Warning from'],
      rows: [
        ['Lesko', '182 cm', '214 cm', '300 cm'],
        ['Dynów', '201 cm', '238 cm', '420 cm'],
        ['Przemyśl', '246 cm', '286 cm', '380 cm']
      ],
      num: [1, 2, 3]
    },
    form: {
      title: 'Write to the desk',
      note: 'We print some letters, always with your consent.',
      fields: [
        ['name', 'Name and town', 'text', 'name', '', 'Halina, Sanok'],
        ['email', 'Email', 'email', 'email', 'Not printed', 'halina.example.com', 'Enter an email with @, like name@example.com'],
        ['letter', 'Your letter', 'textarea', '', 'Up to 1,500 letters', '']
      ],
      submit: 'Send the letter'
    },
    dialog: {
      open: 'Stop the newsletter',
      title: 'Stop the morning letter?',
      text: 'The next one would come on Monday at 6:30. You can still read everything here.',
      yes: 'Stop it',
      no: 'Keep it'
    },
    empty: ['Nothing saved yet', 'Stories you save wait here, also without a connection.', 'See today’s front page'],
    error: ['The picture did not load', 'The text is complete. The picture shows the gauge at Przemyśl.', 'Load the picture'],
    loading: 'Loading the front page',
    success: 'Saved for later. You can read it offline.'
  },
  admin: {
    kind: 'app',
    brand: 'Zaplecze',
    nav: ['Requests', 'Orders', 'Stock', 'People', 'Reports', 'Settings'],
    title: 'Requests',
    lead: '14 open, 3 waiting longer than a day.',
    action: 'New request',
    second: 'Export these rows',
    signature: 'queue',
    patterns: ['filter-table', 'record-page', 'bulk-edit', 'sign-in'],
    charts: ['bar', 'number', 'column'],
    cards: {
      title: 'Your day',
      items: [
        ['Answer first', '3 requests', 'Waiting since yesterday morning.'],
        ['Return visits', '2 at 13:00', 'Lamp repair, entrance B.'],
        ['Low stock', '5 things', 'Order before Thursday noon.']
      ]
    },
    table: {
      title: 'Orders to pack',
      head: ['Order', 'Customer', 'Lines', 'Sum', 'State'],
      rows: [
        ['4821', 'Nowak, Ewa', '3', '286.00 zł', 'Paid'],
        ['4820', 'Hotel Orzeł', '18', '4,120.50 zł', 'Waiting for transfer'],
        ['4817', 'Lis, Adam', '1', '49.00 zł', 'Address missing'],
        ['4815', 'Szkoła nr 5', '7', '960.00 zł', 'Paid']
      ],
      num: [2, 3],
      state: [4, { Paid: 'ok', 'Waiting for transfer': 'wait', 'Address missing': 'bad' }]
    },
    form: {
      title: 'Edit order 4817',
      note: 'The customer gets an email when you save.',
      fields: [
        ['customer', 'Customer', 'text', '', '', 'Lis, Adam'],
        ['street', 'Street and number', 'text', '', '', '', 'Enter the street and number'],
        ['ship', 'Ship on', 'date', '', 'The courier comes at 15:00', '2027-01-14']
      ],
      submit: 'Save the order'
    },
    dialog: {
      open: 'Delete 3 orders',
      title: 'Delete 3 selected orders?',
      text: 'Orders 4817, 4820 and 4821. They stay in the archive for 30 days and can be restored.',
      yes: 'Delete 3 orders',
      no: 'Keep them'
    },
    empty: ['No open requests', 'Everything is answered. New requests appear here by themselves.', 'See closed requests'],
    error: ['Order 4817 was not saved', 'Olek changed it two minutes ago. Compare both versions before saving.', 'Compare versions'],
    loading: 'Loading requests',
    success: 'Order 4821 packed. Undo'
  },
  portfolio: {
    kind: 'site',
    brand: 'Ida Morawiec',
    nav: ['Work', 'About', 'Write to me'],
    title: 'Signs, maps and books for places people pass through',
    lead: 'Graphic designer in Rzeszów. Free from March.',
    action: 'Write to me',
    second: 'All work since 2016',
    patterns: ['project-index', 'case-page'],
    charts: ['timeline', 'table'],
    cards: {
      title: 'How a project goes',
      items: [
        ['Weeks 1–2', 'I walk the place', 'With somebody who works there and somebody lost.'],
        ['Weeks 3–6', 'Paper on walls', 'Real size, cheap print. We move it until it works.'],
        ['After that', 'Files and rules', 'Your own people can make the next sign.']
      ]
    },
    table: {
      title: 'What it costs',
      head: ['Work', 'Usual length', 'From'],
      rows: [
        ['Signs for one building', '8 weeks', '18,000 zł'],
        ['Map for print and web', '5 weeks', '9,500 zł'],
        ['Book, up to 200 pages', '10 weeks', '14,000 zł']
      ],
      num: [1, 2]
    },
    form: {
      title: 'Tell me about the place',
      note: 'I answer within two working days.',
      fields: [
        ['name', 'Your name', 'text', 'name', '', 'Bartek'],
        ['email', 'Email', 'email', 'email', '', 'bartek@', 'Enter the whole address, like name@example.com'],
        ['place', 'What is it, and who gets lost there?', 'textarea', '', '', '']
      ],
      submit: 'Send'
    },
    dialog: {
      open: 'Leave the letter',
      title: 'Your letter is not sent',
      text: 'You have written 84 words. They stay on this device for a day.',
      yes: 'Leave without sending',
      no: 'Go on writing'
    },
    empty: ['No film work yet', 'I would like to make titles for a film. If you have one, write to me.', 'See printed work'],
    error: ['The letter was not sent', 'The mail server did not answer. The text is kept in the form.', 'Send again'],
    loading: 'Loading the project',
    success: 'Sent. I answer within two working days.'
  },
  restaurant: {
    kind: 'site',
    brand: 'Pod Kasztanem',
    nav: ['Menu', 'Book a table', 'Where we are'],
    title: 'Open today until 22:00',
    lead: 'Kasztanowa 3, second yard. Twelve tables, a short menu that changes on Thursday.',
    action: 'Book a table',
    second: 'Call 17 000 00 00',
    signature: 'menu',
    patterns: ['menu-card', 'slot-picker', 'place-page', 'site-footer'],
    charts: ['heatmap', 'column', 'table'],
    cards: {
      title: 'Good to know',
      items: [
        ['With a pram or a wheelchair', 'Entrance from the yard', 'No step. The bell is at 90 cm.'],
        ['Allergies', 'Tell us when booking', 'We cook without nuts on request, not without gluten.'],
        ['Large tables', 'From 7 people', 'One menu for all, chosen two days before.']
      ]
    },
    table: {
      title: 'Hours',
      head: ['Day', 'Kitchen', 'Bar'],
      rows: [
        ['Monday', 'closed', 'closed'],
        ['Tuesday to Thursday', '12:00–21:00', '12:00–22:00'],
        ['Friday, Saturday', '12:00–22:30', '12:00–24:00'],
        ['Sunday', '12:00–19:00', '12:00–20:00']
      ],
      num: [1, 2]
    },
    form: {
      title: 'A table for tonight',
      note: 'We hold it for 15 minutes.',
      fields: [
        ['people', 'How many people?', 'number', '', '', '9', 'Up to 6 people online. For more, call us'],
        ['time', 'Time', 'select', '', '', '18:00|18:30|20:15|20:45'],
        ['name', 'Name', 'text', 'name', '', 'Ania']
      ],
      submit: 'Book the table'
    },
    dialog: {
      open: 'Cancel a table',
      title: 'Cancel the table at 20:15?',
      text: 'We give it to the next person on the list. No fee.',
      yes: 'Cancel the table',
      no: 'Keep the table'
    },
    empty: ['No free tables tonight', 'Tomorrow there are four, the first at 17:30.', 'Show tomorrow'],
    error: ['The table was not booked', '20:15 has just gone. Your name and number of people are kept.', 'Show other times'],
    loading: 'Looking for tables',
    success: 'Table for 4, today at 20:45. Ask for Ania.'
  },
  course: {
    kind: 'site',
    brand: 'Szlaczek',
    nav: ['My course', 'Practice', 'Words', 'For parents'],
    title: 'Fractions, lesson 5 of 9',
    lead: 'Today: which is more, one third or one quarter? About ten minutes.',
    action: 'Check the answer',
    second: 'Show me a picture',
    signature: 'lesson',
    patterns: ['lesson', 'course-path', 'one-question'],
    charts: ['progress', 'column', 'dot-range'],
    cards: {
      title: 'Practise something you got wrong',
      items: [
        ['Half and quarter', '4 tasks', 'Two were wrong on Monday.'],
        ['Reading a clock', '6 tasks', 'You mixed up quarter past and quarter to.'],
        ['Adding to 100', '5 tasks', 'Quick ones, all right last time.']
      ]
    },
    table: {
      title: 'This week',
      head: ['Lesson', 'Right', 'Time', 'State'],
      rows: [
        ['What is a part', '8 of 8', '9 min', 'Done'],
        ['Half and quarter', '5 of 7', '14 min', 'Try again'],
        ['Thirds', '7 of 8', '11 min', 'Done'],
        ['Which is more', '', '10 min', 'Today']
      ],
      num: [1, 2],
      state: [3, { Done: 'ok', 'Try again': 'wait', Today: 'now' }]
    },
    form: {
      title: 'Add a child',
      note: 'We need no surname and no photo.',
      fields: [
        ['nick', 'First name or nickname', 'text', '', 'Shown only to you', 'Zosia'],
        ['class', 'Class', 'select', '', '', 'First|Second|Third|Fourth'],
        ['email', 'Email of a parent', 'email', 'email', '', 'mama@example', 'Enter the whole address, like name@example.com']
      ],
      submit: 'Start the course'
    },
    dialog: {
      open: 'Start again',
      title: 'Start fractions from lesson 1?',
      text: 'The four lessons you finished stay in your history. The answers are cleared.',
      yes: 'Start again',
      no: 'Stay on lesson 5'
    },
    empty: ['No words to practise', 'Words you get wrong come here, so you can meet them again.', 'Go to lesson 5'],
    error: ['Your answer was not saved', 'There is no connection. Go on; we save when it is back.', 'Try to save now'],
    loading: 'Getting lesson 5',
    success: 'Right! One third is more, because the whole has fewer parts.'
  },
  money: {
    kind: 'site',
    brand: 'Skarbonka',
    nav: ['Account', 'Transfers', 'Savings', 'Cards', 'Help'],
    title: '2,418.60 zł to spend',
    lead: 'After the rent on Friday. The balance now is 4,218.60 zł.',
    action: 'Send money',
    second: 'Add an account',
    signature: 'account',
    patterns: ['account-overview', 'money-form', 'check-answers', 'sign-in'],
    charts: ['bar', 'waterfall', 'share-bar', 'line'],
    cards: {
      title: 'Put aside',
      items: [
        ['Holiday', '1,350 of 3,000 zł', '300 zł on the first of each month, ready in July.'],
        ['Winter tyres', '800 of 1,600 zł', 'You stopped it in December.'],
        ['Three months of bills', '7,200 zł', 'Reached. It earns 4.1% until 30 June.']
      ]
    },
    table: {
      title: 'Leaving soon',
      head: ['Date', 'To', 'How often', 'Amount'],
      rows: [
        ['Fri 15 Jan', 'Rent, Zielona 8', 'monthly', '−1,800.00 zł'],
        ['Mon 18 Jan', 'Electricity', 'every 2 months', '−212.40 zł'],
        ['Wed 20 Jan', 'Phone', 'monthly', '−45.00 zł']
      ],
      sum: ['Together', '', '', '−2,057.40 zł'],
      num: [3]
    },
    form: {
      title: 'Send money',
      note: 'You check everything once more before it goes.',
      fields: [
        ['to', 'To whom', 'text', '', 'Name, as on the account', 'Maria Lis'],
        ['account', 'Account number', 'text', '', '26 digits', '12 3456', 'Enter all 26 digits; you have 6'],
        ['amount', 'Amount in zł', 'text', '', 'Arrives today before 17:00', '150,00']
      ],
      submit: 'Check the transfer'
    },
    dialog: {
      open: 'Block the card',
      title: 'Block the card ending 4410?',
      text: 'It stops working at once, also in shops. You can unblock it here for 7 days.',
      yes: 'Block the card',
      no: 'Keep it active'
    },
    empty: ['No transfers planned', 'Regular payments wait here, with the day they leave.', 'Plan a transfer'],
    error: ['The transfer was not sent', 'The bank did not answer. No money left your account.', 'Try again'],
    loading: 'Loading transactions',
    success: '150.00 zł sent to Maria Lis. It arrives today.'
  },
  cause: {
    kind: 'site',
    brand: 'Ciepły Nos',
    nav: ['Give', 'Adopt', 'Help on Saturdays', 'Reports'],
    title: 'Heating for 62 dogs until March',
    lead: 'The boiler broke on 3 January. A new one is ordered; we still miss a third of the money.',
    action: 'Give 50 zł',
    second: 'Come and help',
    signature: 'give',
    patterns: ['give', 'long-read', 'site-footer', 'questions'],
    charts: ['progress', 'share-bar', 'bar'],
    cards: {
      title: 'Waiting for a home',
      items: [
        ['Figa', '9 years, 12 kg', 'Likes the sofa and one short walk.'],
        ['Baron', '3 years, 34 kg', 'Needs a garden and somebody at home.'],
        ['Mysza', '5 years, 18 kg', 'Shy for an hour, then your shadow.']
      ]
    },
    table: {
      title: 'Where the money went in 2026',
      head: ['For', 'Sum', 'Share'],
      rows: [
        ['Food', '148,200 zł', '41%'],
        ['Vet', '119,600 zł', '33%'],
        ['Building and heat', '65,100 zł', '18%'],
        ['Office', '28,900 zł', '8%']
      ],
      sum: ['Together', '361,800 zł', '100%'],
      num: [1, 2]
    },
    form: {
      title: 'Help on a Saturday',
      note: 'From 9 to 13. We lend boots.',
      fields: [
        ['name', 'Your name', 'text', 'name', '', 'Kuba'],
        ['phone', 'Phone', 'tel', 'tel', 'Only if we must cancel', '60', 'Enter a phone number with 9 digits'],
        ['day', 'Which Saturday?', 'select', '', '', '16 January, 4 places|23 January, 7 places|30 January, 2 places']
      ],
      submit: 'I will come'
    },
    dialog: {
      open: 'Stop monthly gift',
      title: 'Stop giving 30 zł a month?',
      text: 'The next payment on 1 February will not be taken. Thank you for the seven months.',
      yes: 'Stop the gift',
      no: 'Keep giving'
    },
    empty: ['No dogs under 5 kg now', 'Small dogs find a home within days. We can write to you when one comes.', 'Tell me when'],
    error: ['The gift did not go through', 'The bank refused the card. Nothing was taken.', 'Try another way'],
    loading: 'Loading dogs',
    success: 'Thank you. 50 zł heats the shelter for four hours.'
  },
  event: {
    kind: 'site',
    brand: 'Styk 27',
    nav: ['Programme', 'Tickets', 'Getting there', 'Archive'],
    title: 'Bring it broken',
    lead: 'Three days of repair in the old tram depot, Rzeszów, 14–16 May 2027. Talks, workshops and one very long table.',
    action: 'Buy a ticket, 240 zł',
    second: 'See the programme',
    patterns: ['programme', 'ticket-choice', 'live-cover', 'questions'],
    charts: ['timeline', 'heatmap', 'column'],
    cards: {
      title: 'Workshops with free places',
      items: [
        ['True a wheel', 'Fri 14:00, 6 places', 'Bring your own or take one of ours.'],
        ['Open a phone', 'Sat 10:00, 2 places', 'We have the small screwdrivers.'],
        ['Sharpen a plane', 'Sun 11:00, 11 places', 'For people who never held one.']
      ]
    },
    table: {
      title: 'Tickets',
      head: ['Ticket', 'What it includes', 'Until 31 March', 'After'],
      rows: [
        ['Three days', 'Talks and dinner at the long table', '240 zł', '320 zł'],
        ['One day', 'Talks', '110 zł', '140 zł'],
        ['Student', 'Three days, card at the door', '90 zł', '90 zł']
      ],
      price: 2,
      num: [2, 3]
    },
    form: {
      title: 'Your ticket',
      note: 'The price has all fees in it.',
      fields: [
        ['count', 'How many?', 'number', '', '', '0', 'Enter 1 or more'],
        ['email', 'Email', 'email', 'email', 'The ticket comes here', 'nina@example.com'],
        ['food', 'Dinner on Friday', 'select', '', '', 'With meat|Without meat|I will not come']
      ],
      submit: 'Go to payment'
    },
    dialog: {
      open: 'Return a ticket',
      title: 'Return the three-day ticket?',
      text: 'You get back 240 zł until 30 April. The number becomes free for somebody else.',
      yes: 'Return the ticket',
      no: 'Keep it'
    },
    empty: ['Nothing in your plan', 'Mark talks in the programme and they line up here by hour.', 'Open the programme'],
    error: ['The workshop is full', 'The last place went a minute ago. Two similar ones have room.', 'Show both'],
    loading: 'Loading the programme',
    success: 'In your plan: Friday 14:00, True a wheel.'
  },
  civic: {
    kind: 'site',
    brand: 'Town of Nowa Rzeka',
    nav: ['Services', 'News', 'Council', 'Contact'],
    title: 'Get a parking card for residents',
    lead: 'The card lets you park in your own zone for a year. It costs 60 zł.',
    action: 'Start now',
    second: 'Do it on paper',
    signature: 'service',
    patterns: ['service-start', 'one-question', 'check-answers', 'questions'],
    charts: ['bar', 'map-points', 'table', 'column'],
    cards: {
      title: 'Related services',
      items: [
        ['Visitor parking', 'For guests, up to 7 days', 'Free twice a year.'],
        ['Card for people with a disability', 'No fee', 'The decision takes up to 14 days.'],
        ['Report a blocked place', 'Any time', 'The town guard answers within an hour.']
      ]
    },
    table: {
      title: 'Zones and prices',
      head: ['Zone', 'Streets', 'First car', 'Second car'],
      rows: [
        ['A', 'Rynek, Kościelna, 3 Maja', '60 zł', '240 zł'],
        ['B', 'Słoneczna, Polna, Sadowa', '60 zł', '180 zł'],
        ['C', 'All other streets', '40 zł', '80 zł']
      ],
      num: [2, 3]
    },
    form: {
      title: 'Where do you live?',
      note: 'Question 1 of 4.',
      fields: [
        ['street', 'Street', 'text', 'address-line1', 'As in your registration', 'Sadowa'],
        ['number', 'House number', 'text', '', '', '', 'Enter the house number'],
        ['flat', 'Flat (optional)', 'text', '', '', '']
      ],
      submit: 'Continue'
    },
    dialog: {
      open: 'Leave the application',
      title: 'Leave without sending?',
      text: 'We keep your answers for 7 days. The number of the application is 2027/114.',
      yes: 'Leave',
      no: 'Go on'
    },
    empty: ['You have no applications', 'After you start one, you can follow it here.', 'See all services'],
    error: ['We could not find this address', 'Check the spelling, or choose the street from the list.', 'Choose from the list'],
    loading: 'Checking the address',
    success: 'Application 2027/114 received. You will have the card by 22 January.'
  },
  freight: {
    kind: 'app',
    brand: 'Rampa',
    nav: ['Today', 'Routes', 'Drivers', 'Docks', 'Costs', 'Settings'],
    title: 'Departures, Thursday 14 January',
    lead: '31 routes, 2 late. Updated at 14:05.',
    action: 'Add a route',
    second: 'Print the board',
    signature: 'board',
    patterns: ['board', 'shipment-trail', 'filter-table', 'overview-dashboard'],
    charts: ['timeline', 'bullet', 'map-points', 'dot-range'],
    cards: {
      title: 'Out of plan',
      items: [
        ['R-118 to Lublin', '40 min late', 'Closed road near Janów. The customer knows.'],
        ['Dock 3', 'Gate does not lift', 'Repair at 16:00. Use dock 5.'],
        ['Driver hours', 'Marek, 8 h 40 min', 'He must stop before 15:25.']
      ]
    },
    table: {
      title: 'Loads without a driver',
      head: ['Load', 'From', 'To', 'Weight', 'Ready'],
      rows: [
        ['L-2207', 'Rzeszów', 'Kielce', '8.4 t', '15:30'],
        ['L-2211', 'Stalowa Wola', 'Radom', '12.0 t', '16:00'],
        ['L-2214', 'Rzeszów', 'Košice', '3.1 t', 'Fri 06:00']
      ],
      num: [3, 4]
    },
    form: {
      title: 'Give a load to a driver',
      note: 'The driver gets it on the phone at once.',
      fields: [
        ['load', 'Load', 'text', '', '', 'L-2207'],
        ['driver', 'Driver', 'select', '', 'Free drivers first', 'Iwona, 3 h 10 min driven|Paweł, 5 h 05 min driven|Marek, no hours left'],
        ['start', 'Leaves at', 'time', '', '', '13:00', 'The load is ready at 15:30. Enter a later time']
      ],
      submit: 'Give the load'
    },
    dialog: {
      open: 'Cancel route R-118',
      title: 'Cancel route R-118?',
      text: 'Four deliveries go back to the list. The driver and two customers get a message.',
      yes: 'Cancel the route',
      no: 'Keep the route'
    },
    empty: ['No loads without a driver', 'All 31 routes are covered. New loads come here first.', 'See all routes'],
    error: ['No position from R-104', 'The last one came at 13:12 near Mielec. The driver answers the phone.', 'Call the driver'],
    loading: 'Loading positions',
    success: 'L-2207 given to Iwona. She leaves at 15:40.'
  },
  devtool: {
    kind: 'site',
    brand: 'sonda',
    nav: ['Docs', 'Examples', 'Changes', 'Source'],
    title: 'See why a request is slow',
    lead: 'One command records a request through all your services and shows where the time went.',
    action: 'Copy the command',
    second: 'Read the docs',
    signature: 'trace',
    patterns: ['live-cover', 'trace', 'docs-article', 'first-run'],
    charts: ['timeline', 'histogram', 'dot-range', 'line'],
    cards: {
      title: 'What it does not do',
      items: [
        ['No agent', 'One binary, 9 MB', 'It stops when you close the terminal.'],
        ['No account', 'Files on your disk', 'A recording is a JSON file you can attach to an issue.'],
        ['No guessing', 'Measured, not sampled', 'It records every request while it runs, and none after.']
      ]
    },
    table: {
      title: 'Slowest routes in this recording',
      head: ['Route', 'Requests', 'Median', '95th', 'State'],
      rows: [
        ['POST /orders', '212', '184 ms', '1,240 ms', 'Slow'],
        ['GET /orders/:id', '1,904', '22 ms', '61 ms', 'Fine'],
        ['GET /stock', '868', '9 ms', '18 ms', 'Fine']
      ],
      num: [1, 2, 3],
      code: [0],
      state: [4, { Slow: 'bad', Fine: 'ok' }]
    },
    form: {
      title: 'Hear about releases',
      note: 'Only releases, about six a year.',
      fields: [
        ['email', 'Email', 'email', 'email', '', 'dev@example', 'Enter the whole address, like name@example.com'],
        ['which', 'Which ones?', 'select', '', '', 'All releases|Only breaking changes']
      ],
      submit: 'Write to me'
    },
    dialog: {
      open: 'Delete recording',
      title: 'Delete orders-14-05.json?',
      text: '212 requests, 4.2 MB. The file is removed from this disk.',
      yes: 'Delete the file',
      no: 'Keep it'
    },
    empty: ['No recordings here', 'Run sonda record in this folder, then open your page once.', 'Copy the command'],
    error: ['Port 4317 is taken', 'Another program listens there: collector, process 8123.', 'Use another port'],
    loading: 'Reading 212 requests',
    success: 'Recorded 212 requests in 30 seconds.'
  },
  property: {
    kind: 'site',
    brand: 'Kamienica Zielona',
    nav: ['Flats', 'The house', 'Costs', 'Visit'],
    title: 'Flat 7: two rooms under the roof',
    lead: 'Third floor, windows to the yard. 58 m², free from 1 April.',
    action: 'Book a visit',
    second: 'Download the plan',
    patterns: ['plan-and-facts', 'place-page', 'slot-picker', 'site-footer'],
    charts: ['share-bar', 'bar', 'map-points', 'table'],
    cards: {
      title: 'Other flats in the house',
      items: [
        ['Flat 2', '41 m², ground floor', 'One room and a kitchen with a window. 2,100 zł.'],
        ['Flat 5', '72 m², second floor', 'Three rooms, balcony to the street. Free in June.'],
        ['Workshop', '35 m², yard', 'Own entrance, water, three-phase power. 1,500 zł.']
      ]
    },
    table: {
      title: 'What you pay each month',
      head: ['For', 'Sum', 'Note'],
      rows: [
        ['Rent', '2,600 zł', 'Fixed for a year'],
        ['House costs', '380 zł', 'Water for two, cleaning, lift'],
        ['Heating', '210 zł', 'Mean of the last winter']
      ],
      sum: ['Together', '3,190 zł', 'Electricity on your own contract'],
      num: [1]
    },
    form: {
      title: 'Come and see it',
      note: 'Adam shows the flat, about 20 minutes.',
      fields: [
        ['name', 'Your name', 'text', 'name', '', 'Karolina'],
        ['phone', 'Phone', 'tel', 'tel', '', '512', 'Enter a phone number with 9 digits'],
        ['when', 'When?', 'select', '', '', 'Tue 19 Jan, 17:00|Wed 20 Jan, 8:30|Sat 23 Jan, 11:00']
      ],
      submit: 'Book the visit'
    },
    dialog: {
      open: 'Give up the flat',
      title: 'Take back your application?',
      text: 'Flat 7 goes to the next person on the list. Your papers are deleted within a day.',
      yes: 'Take it back',
      no: 'Stay on the list'
    },
    empty: ['No flats under 2,000 zł', 'The cheapest is 2,100 zł. We can write when one becomes free.', 'Write to me'],
    error: ['The plan did not load', 'You can still see all sizes in the list below.', 'Load the plan'],
    loading: 'Loading flats',
    success: 'Visit booked: Saturday 23 January, 11:00, Zielona 8.'
  },
  sport: {
    kind: 'site',
    brand: 'Bieg Nocny',
    nav: ['Training', 'Races', 'Results', 'The club'],
    title: 'Thursday: 8 km, easy',
    lead: 'We meet at 19:00 by the bridge. Lamp on your head, talk all the way.',
    action: 'I am coming',
    second: 'Change my plan',
    signature: 'week',
    patterns: ['training-week', 'board', 'ticket-choice', 'kpi-with-reason'],
    charts: ['column', 'line', 'bullet', 'dot-range'],
    cards: {
      title: 'Groups tonight',
      items: [
        ['6:30 per km', '12 runners', 'Nina leads. Nobody is left behind.'],
        ['5:30 per km', '9 runners', 'Hills twice, by the old mill.'],
        ['4:45 per km', '4 runners', 'Track, 6 × 1,000 m.']
      ]
    },
    table: {
      title: 'Results, New Year run, 10 km',
      head: ['Place', 'Runner', 'Time', 'Against last year'],
      rows: [
        ['1', 'Ola Bąk', '38:12', '−0:41'],
        ['2', 'Michał Wrona', '38:50', '+0:12'],
        ['3', 'Iga Sroka', '39:05', 'first time'],
        ['4', 'Jan Kos', '39:31', '−1:20']
      ],
      num: [0, 2, 3]
    },
    form: {
      title: 'Try one training',
      note: 'The first month is free.',
      fields: [
        ['name', 'Name', 'text', 'name', '', 'Wojtek'],
        ['pace', 'How fast do you run 5 km?', 'select', '', 'A guess is fine', 'I have not tried|Over 35 minutes|25 to 35 minutes|Under 25 minutes'],
        ['phone', 'Phone of somebody close', 'tel', 'tel', 'In case you fall', '60', 'Enter a phone number with 9 digits']
      ],
      submit: 'Come on Thursday'
    },
    dialog: {
      open: 'Skip this week',
      title: 'Skip the rest of the week?',
      text: 'Two sessions move to next week. Your plan for the race in April still holds.',
      yes: 'Skip two sessions',
      no: 'Keep the plan'
    },
    empty: ['No results yet', 'After your first race the time will stand here, next to the goal.', 'Find a race'],
    error: ['Your watch did not send the run', 'The last one we have is from Tuesday. The run is still on the watch.', 'Try again'],
    loading: 'Loading the week',
    success: 'See you on Thursday at 19:00 by the bridge.'
  },
  media: {
    kind: 'site',
    brand: 'Radio Podwórko',
    nav: ['Listen', 'Programmes', 'Schedule', 'Support us'],
    title: 'The lift that knows everybody',
    lead: 'A block of flats in Mielec, five floors, one lift operator. Documentary, 28 minutes.',
    action: 'Play, 28 min',
    second: 'Read the transcript',
    signature: 'episodes',
    patterns: ['episode-list', 'programme', 'long-read', 'give'],
    charts: ['line', 'bar', 'heatmap'],
    cards: {
      title: 'Programmes',
      items: [
        ['Podwórko', 'Sundays, 28 min', 'One yard, one story.'],
        ['Taśma', 'First Friday, 50 min', 'Tapes people brought to us.'],
        ['Cisza', 'Every night, 23:55', 'Five minutes of one place without words.']
      ]
    },
    table: {
      title: 'Tonight on air',
      head: ['Hour', 'Programme', 'Length'],
      rows: [
        ['19:00', 'News from the county', '10 min'],
        ['19:10', 'Taśma: a wedding in 1974', '50 min'],
        ['20:00', 'Requests, live', '90 min'],
        ['23:55', 'Cisza: a sawmill at night', '5 min']
      ],
      num: [0, 2]
    },
    form: {
      title: 'Bring us a tape',
      note: 'We copy it for free and give it back.',
      fields: [
        ['name', 'Your name', 'text', 'name', '', 'Pani Stasia'],
        ['phone', 'Phone', 'tel', 'tel', '', '17', 'Enter a phone number with 9 digits'],
        ['what', 'What is on it?', 'textarea', '', 'A guess is enough', '']
      ],
      submit: 'Send it to the desk'
    },
    dialog: {
      open: 'Remove downloads',
      title: 'Remove 6 downloaded episodes?',
      text: 'It frees 214 MB. You can download them again.',
      yes: 'Remove 6 episodes',
      no: 'Keep them'
    },
    empty: ['Nothing to listen to offline', 'Download an episode and it plays without a connection.', 'Choose an episode'],
    error: ['The stream stopped', 'The connection is too slow for live radio. Recorded programmes still play.', 'Play the last episode'],
    loading: 'Loading episodes',
    success: 'Downloaded. 28 minutes, 31 MB.'
  },
  trading: {
    kind: 'app',
    brand: 'Notowania',
    nav: ['Market', 'Wallet', 'Orders', 'History', 'Alerts', 'Settings'],
    title: 'Market, Thursday 14 January',
    lead: 'Open until 17:00. Prices from 14:05:20.',
    action: 'New order',
    second: 'Pause all orders',
    signature: 'market',
    patterns: ['overview-dashboard', 'kpi-with-reason', 'filter-table', 'check-answers'],
    charts: ['line', 'number', 'small-multiples', 'table'],
    cards: {
      title: 'Worth a look',
      items: [
        ['Bieszczady Wood near your limit', '84.20 of 85.00', 'Your order to sell 40 starts at 85.00.'],
        ['San Energy moved a lot', '−6.3% since 9:00', 'It reported before the market opened.'],
        ['Margin is getting thin', '18% left', 'Below 15% we stop new orders and write to you.']
      ]
    },
    table: {
      title: 'Your wallet',
      head: ['Name', 'Pieces', 'Bought at', 'Now', 'Value', 'Result'],
      rows: [
        ['Bieszczady Wood', '40', '71.50', '84.20', '3,368.00 zł', '+508.00 zł'],
        ['San Energy', '120', '23.10', '21.45', '2,574.00 zł', '−198.00 zł'],
        ['Kolej Galicja', '15', '310.00', '318.40', '4,776.00 zł', '+126.00 zł'],
        ['Huta Nowa', '200', '8.02', '8.02', '1,604.00 zł', '0.00 zł']
      ],
      sum: ['Together', '', '', '', '12,322.00 zł', '+436.00 zł'],
      num: [1, 2, 3, 4, 5]
    },
    form: {
      title: 'Tell me at a price',
      note: 'A message to your phone, no order is placed.',
      fields: [
        ['paper', 'Name', 'select', '', '', 'Bieszczady Wood|San Energy|Kolej Galicja|Huta Nowa'],
        ['price', 'When it reaches', 'number', '', 'Now 84.20 zł', '-3', 'Enter a price above 0'],
        ['until', 'Until', 'select', '', '', 'End of today|End of January|I switch it off']
      ],
      submit: 'Save the alert'
    },
    dialog: {
      open: 'Cancel all orders',
      title: 'Cancel 3 waiting orders?',
      text: 'None of them has started. What you already bought stays in the wallet.',
      yes: 'Cancel 3 orders',
      no: 'Keep them'
    },
    empty: ['No waiting orders', 'An order that waits for its price is shown here until it starts or ends.', 'Write an order'],
    error: ['The order was not placed', 'The price moved from 84.20 to 84.95 while you were typing. Nothing was bought.', 'Look at the new price'],
    loading: 'Loading prices',
    success: 'Order placed: sell 40 Bieszczady Wood at 85.00 zł or more, until Friday.'
  },
  language: {
    kind: 'site',
    brand: 'Mówię',
    nav: ['Courses', 'Teachers', 'Prices', 'Sign in'],
    title: 'Order a coffee in Italian this Friday',
    lead: 'Small evening groups for adults. You speak from the first lesson, and nobody asks for the past tense.',
    action: 'Try one lesson',
    second: 'Find your level',
    signature: 'talk',
    patterns: ['lesson', 'course-path', 'live-cover', 'questions'],
    charts: ['bar', 'share-bar', 'number'],
    cards: {
      title: 'How a week goes',
      items: [
        ['Tuesday, 18:30', 'You learn one scene', 'At the bar, at the doctor, on the phone. Twelve sentences.'],
        ['In between', 'Ten minutes a day', 'You answer a recorded voice. The teacher listens and writes back.'],
        ['Thursday, 18:30', 'You play the scene', 'Without notes, in pairs, until it is easy.']
      ]
    },
    table: {
      title: 'Groups that start in February',
      head: ['Language', 'Level', 'When', 'Places', 'A month'],
      rows: [
        ['Italian', 'From zero', 'Tue and Thu, 18:30', '3', '260 zł'],
        ['Spanish', 'A little', 'Mon and Wed, 19:00', '1', '260 zł'],
        ['English', 'For work calls', 'Tue and Fri, 7:30', '4', '290 zł'],
        ['Czech', 'From zero', 'Sat, 10:00', '5', '180 zł']
      ],
      num: [3, 4]
    },
    form: {
      title: 'Come to one lesson',
      note: 'Sit in, say three sentences, decide afterwards.',
      fields: [
        ['name', 'First name', 'text', 'given-name', '', 'Marek'],
        ['group', 'Group', 'select', '', '', 'Italian, Tuesday 2 February|Spanish, Monday 1 February|English, Tuesday 2 February'],
        ['email', 'Email', 'email', 'email', 'We send the address and the way in', 'marek@example', 'Enter the whole address, like name@example.com']
      ],
      submit: 'Keep a chair for me'
    },
    dialog: {
      open: 'Leave the group',
      title: 'Leave the Italian group?',
      text: 'Your place goes to the next person. Your recordings stay with you for a year.',
      yes: 'Leave the group',
      no: 'Stay'
    },
    empty: ['No recordings yet', 'After the first lesson you find your twelve sentences here, read by the teacher.', 'Hear an example'],
    error: ['We did not hear you', 'The microphone is switched off for this page. Nothing was lost.', 'Switch it on'],
    loading: 'Getting your sentences',
    success: 'A chair is waiting: Tuesday 2 February, 18:30, Mickiewicza 4, second floor.'
  },
  sale: {
    kind: 'site',
    brand: 'Ogrodowa 14',
    nav: ['Flats', 'The house', 'Costs', 'Progress', 'Visit'],
    title: 'Twelve flats above a garden',
    lead: 'A small house on a side street, ready in October 2027. Five flats are still free.',
    action: 'Visit the building',
    second: 'All plans',
    signature: 'facade',
    patterns: ['plan-and-facts', 'place-page', 'slot-picker', 'questions'],
    charts: ['share-bar', 'map-points', 'table'],
    cards: {
      title: 'Ten minutes on foot',
      items: [
        ['Primary school no. 8', '6 min', 'Through the park, one crossing with lights.'],
        ['Tram 4 and 9', '4 min', 'Every eight minutes, to the station in eleven.'],
        ['Shop and pharmacy', '2 min', 'On the corner, open until 22:00.']
      ]
    },
    table: {
      title: 'The whole cost of flat 9',
      head: ['For', 'Sum', 'When'],
      rows: [
        ['Flat, 64 m²', '679,000 zł', 'In five parts, as the house grows'],
        ['Place in the garage', '42,000 zł', 'With the keys'],
        ['Notary and court', '6,200 zł', 'On the day of the deed']
      ],
      sum: ['Together', '727,200 zł', 'Kitchen and floors are yours to choose'],
      num: [1]
    },
    form: {
      title: 'Come up with us',
      note: 'Boots and a helmet are waiting. About 40 minutes.',
      fields: [
        ['name', 'Your name', 'text', 'name', '', 'Karolina'],
        ['phone', 'Phone', 'tel', 'tel', 'Only if the weather changes the plan', '512', 'Enter a phone number with 9 digits'],
        ['when', 'When?', 'select', '', '', 'Sat 16 Jan, 10:00|Sat 16 Jan, 11:30|Wed 20 Jan, 15:00']
      ],
      submit: 'Book the visit'
    },
    dialog: {
      open: 'Give up the reservation',
      title: 'Give up flat 9?',
      text: 'It is free for others at once. We return the 2,000 zł within three days.',
      yes: 'Give it up',
      no: 'Keep the reservation'
    },
    empty: ['No flats above 80 m²', 'The largest has 78 m². Two next to each other can be joined until March.', 'Ask about joining'],
    error: ['The flat was not reserved', 'Somebody reserved flat 9 a minute ago. Flat 12 has the same plan, one floor up.', 'See flat 12'],
    loading: 'Loading plans',
    success: 'Visit booked: Saturday 16 January, 10:00, gate from Ogrodowa.'
  }
}

return Object.assign(e, { SCENES }) })();
m[20] = (() => { const e = {};
const { parseColour, toHex } = m[0];
const { readBrief, weigh } = m[3];
const { CHARTS } = m[15];
const { COPY } = m[8];
const { PALETTES } = m[16];
const { PATTERNS } = m[17];
const { STYLES } = m[18];
const { FALLBACK, FONTS, PAIRINGS } = m[9];
const { hueWord, measure, paletteFromBrand, resolvePalette, supports } = m[1];
const { SCENES } = m[19];
const { css } = m[4];
const LIBRARY = { palette: PALETTES, type: PAIRINGS, style: STYLES, pattern: PATTERNS, chart: CHARTS, copy: COPY }

const PRODUCT_NAMES = {
  health: 'a clinic or a practice',
  shop: 'a shop',
  dashboard: 'a dashboard',
  trading: 'trading',
  docs: 'documentation',
  launch: 'a product page',
  stay: 'a place to stay',
  editorial: 'a magazine',
  admin: 'a back office',
  portfolio: 'a portfolio',
  restaurant: 'a restaurant',
  course: 'a course',
  language: 'a language course',
  money: 'money and accounts',
  cause: 'a charity',
  event: 'an event',
  civic: 'a public service',
  freight: 'transport',
  devtool: 'a developer tool',
  property: 'property',
  sale: 'homes for sale',
  sport: 'sport',
  media: 'audio and film'
}

const jitter = (text) => {
  let h = 2166136261
  for (const c of text) h = Math.imul(h ^ c.codePointAt(0), 16777619)
  return ((h >>> 0) % 1000) / 1000
}
const KIN = { trading: 'dashboard', language: 'course', sale: 'property' }
const LOUD = ['loud', 'bold', 'playful', 'festive', 'young', 'retro']
const has = (list, word) => list.split(' ').includes(word)

const suits = (fits, product) => has(fits, product) || has(fits, KIN[product])

const coloursOf = (p) => {
  const [paper, , accent, band, spark] = p.light
  return { strong: [hueWord(accent), hueWord(band), p.page === 'coloured' ? hueWord(paper) : hueWord(accent)], weak: [hueWord(spark), hueWord(paper)] }
}

function scoreStyle(s, r) {
  const { score, matched } = weigh(s.tags, r)
  return {
    score:
      score +
      (suits(s.fits, r.product) ? 3 : 0) +
      (r.scheme === 'dark' && has(s.pages, 'dark') ? 1.5 : 0) +
      (r.density === 'compact' ? (1 - s.shape.density) * 8 : 0),
    matched
  }
}

function scorePalette(p, r, style) {
  if (p.onRequest && !r.colours.includes(p.onRequest)) return null
  const { score, matched } = weigh(p.tags, r)
  const { strong, weak } = coloursOf(p)
  let total = score + (suits(p.fits, r.product) ? 2.5 : 0) + (has(style.pages, p.page) ? 1.5 : -1)
  if (r.scheme === 'dark') total += p.page === 'dark' ? 5 : -2
  if (r.scheme !== 'dark' && p.page === 'dark' && !has(style.pages, 'dark')) total -= 3
  if (p.page === 'coloured' && !r.colours.length && !LOUD.some((m) => r.asked.includes(m))) total -= 6
  for (const c of r.colours) total += strong.includes(c) ? 7 : weak.includes(c) ? 3 : 0
  for (const c of r.notColours) total -= strong.includes(c) || weak.includes(c) ? 10 : 0
  return { score: total, matched, asked: r.colours.filter((c) => strong.includes(c) || weak.includes(c)) }
}

function scoreType(t, r, style) {
  const { score, matched } = weigh(t.tags, r)
  return { score: score + (suits(t.fits, r.product) ? 2.5 : 0) + (has(style.type, FONTS[t.heading.family].kind) ? 2 : -1), matched }
}

const rank = (list, score, text) =>
  list
    .map((item) => ({ item, ...score(item) }))
    .filter((x) => x.score !== undefined)
    .map((x) => ({ ...x, score: x.score + jitter(text + x.item.id) }))
    .sort((a, b) => b.score - a.score)

const clean = (text, max) =>
  String(text)
    .replace(/[\p{Cc}\s*/`<>|[\]\\]+/gu, ' ')
    .trim()
    .slice(0, max)
    .trimEnd()

const byId = (list, id, what) => {
  const found = list.find((x) => x.id === id)
  if (!found) throw new Error(`there is no ${what} "${id}" in the library`)
  return found
}

function choose(reading, options = {}, count = 3) {
  const text = reading.text.toLowerCase()
  const level = reading.size === 'large' ? 'AAA' : 'AA'
  const styles = rank(options.style ? [byId(STYLES, options.style, 'style')] : STYLES, (s) => scoreStyle(s, reading), text)
  const own = options.brand ? paletteFromBrand(options.brand) : null
  if (options.brand && !own) throw new Error(`"${options.brand}" is not a colour the engine reads`)
  const used = new Set()
  const out = []
  for (const s of styles) {
    if (out.length === count) break
    const palettes = own
      ? [{ item: own, matched: [], asked: [] }]
      : options.palette
        ? [byId(PALETTES, options.palette, 'colour system')].map((item) => ({ item, matched: [], asked: [], ...scorePalette(item, reading, s.item) }))
        : rank(PALETTES, (p) => scorePalette(p, reading, s.item) || {}, text)
    const types = rank(options.type ? [byId(PAIRINGS, options.type, 'type pairing')] : PAIRINGS, (t) => scoreType(t, reading, s.item), text)
    const palette = palettes.find((p) => (own || options.palette || !used.has(p.item.id)) && (own || options.palette || supports(p.item, level)))
    const type = types.find((t) => options.type || !used.has(t.item.id))
    used.add(palette.item.id).add(type.item.id)
    out.push({ style: s, palette, type, level })
  }
  return out
}

const rem = (px) => `${Number((px / 16).toFixed(4))}rem`

function sizes(reading, scene, pairing, style) {
  const base = { large: 20, medium: 18 }[reading.size] || (reading.density === 'compact' || scene.kind === 'app' ? 15 : 17)
  const ratio = scene.kind === 'app' ? 1.2 : pairing.ratio
  const least = reading.size === 'large' ? 17 : 13
  const at = (power) => Math.round(base * ratio ** power)
  const fluid = (px) => {
    const low = Math.min(48, Math.max(base * 1.25, px * 0.62))
    const slope = ((px - low) / (1280 - 360)) * 100
    return `clamp(${rem(low)}, ${rem(low - (slope / 100) * 360)} + ${slope.toFixed(2)}vw, ${rem(px)})`
  }
  const poster = style.shape.hero === 'poster'
  const display = poster ? Math.min(150, at(7)) : Math.min(76, Math.max(54, at(4.8)))
  return {
    base,
    ratio,
    steps: [
      ['xs', Math.max(least, Math.round(base * 0.8))],
      ['sm', Math.max(least + 1, Math.round(base * 0.9))],
      ['base', base],
      ['lg', at(0.7)],
      ['xl', at(1.4)],
      ['2xl', at(2.5)],
      ['3xl', Math.min(56, at(3.6))],
      ['display', scene.kind === 'app' ? at(3.2) : display]
    ].map(([name, px]) => ({ name, px, css: px > base * 1.7 ? fluid(px) : rem(px) }))
  }
}

const list = (words) => (words.length < 2 ? words.join('') : `${words.slice(0, -1).join(', ')} and ${words.at(-1)}`)

function because(reading, pick, brand) {
  const product = PRODUCT_NAMES[reading.product]
  const said = new Set()
  const asked = (matched) => {
    const own = matched.filter((m) => reading.asked.includes(m))
    const words = own.length ? own : matched.slice(0, 2)
    if (words.every((m) => said.has(m))) return ''
    for (const m of words) said.add(m)
    return own.length ? `You asked for ${list(own)}.` : `It is ${list(words)}, which suits ${product}.`
  }
  const reasons = [
    { part: 'style', text: `${asked(pick.style.matched)} ${pick.style.item.use}`.trim() },
    {
      part: 'palette',
      text: brand
        ? pick.palette.item.why
        : `${pick.palette.asked?.length ? `You named ${list(pick.palette.asked)}.` : asked(pick.palette.matched)} ${pick.palette.item.why}`.trim()
    },
    { part: 'type', text: `${asked(pick.type.matched)} ${pick.type.item.why}`.trim() }
  ]
  if (reading.size === 'large')
    reasons.push({
      part: 'reading',
      text: 'For older or low-vision readers: text from 20 px, controls from 52 px, and 7:1 contrast for running text (WCAG AAA) instead of 4.5:1.'
    })
  if (reading.size === 'medium') reasons.push({ part: 'reading', text: 'For children: text from 18 px and controls from 48 px.' })
  if (reading.density === 'compact')
    reasons.push({ part: 'density', text: 'You asked for a dense screen: 15 px text and tighter spacing, but controls stay at least 36 px high.' })
  return reasons
}

function buildSystem(brief, options = {}) {
  const reading = readBrief(clean(brief, 300))
  if (options.scheme) reading.scheme = options.scheme
  const picks = options.pick ? [options.pick] : choose(reading, options, 1)
  const pick = picks[0]
  const [style, palette, type] = [pick.style.item, pick.palette.item, pick.type.item]
  const scene = SCENES[reading.product]
  const colours = resolvePalette(palette, pick.level)
  const compact = reading.density === 'compact' || scene.kind === 'app'
  const step = 4 * style.shape.density * (compact ? 0.9 : 1) * (reading.size === 'large' ? 1.1 : 1)
  const tight = style.shape.control > 100 ? 999 : style.shape.control
  const checked = Object.entries(colours).flatMap(([theme, roles]) => measure(roles, pick.level).map((m) => ({ theme, ...m })))
  return {
    name: clean(options.name || '', 60) || scene.brand,
    brief: reading.text,
    reading,
    scene,
    style,
    palette,
    type,
    level: pick.level,
    colours,
    hex: Object.fromEntries(
      Object.entries(colours).map(([theme, roles]) => [theme, Object.fromEntries(Object.entries(roles).map(([role, c]) => [role, toHex(parseColour(c))]))])
    ),
    scheme: reading.scheme || (palette.page === 'dark' ? 'dark' : 'light'),
    size: sizes(reading, scene, type, style),
    space: [1, 2, 3, 4, 6, 9, 14, 20].map((n, i) => ({ name: i + 1, px: Math.max(2, Math.round(n * step)) })),
    radius: style.shape.radius,
    control: tight,
    controlSmall: Math.min(tight, Math.max(2, Math.round(style.shape.radius * 0.5))),
    target: reading.size === 'large' ? 52 : reading.size === 'medium' ? 48 : compact ? 36 : 44,
    fonts: {
      heading: `${css(type.heading.family)}, ${FALLBACK[FONTS[type.heading.family].kind]}`,
      body: `${css(type.body.family)}, ${FALLBACK[FONTS[type.body.family].kind]}`,
      mono: `${css(type.mono)}, ${FALLBACK.mono}`
    },
    reasons: because(reading, pick, options.brand),
    checked,
    patterns: scene.patterns.map((id) => byId(PATTERNS, id, 'pattern')),
    charts: scene.charts.map((id) => byId(CHARTS, id, 'chart'))
  }
}

return Object.assign(e, { LIBRARY, choose, buildSystem }) })();
m[21] = (() => { const e = {};
const { FALLBACK, FONTS } = m[9];
const { ROLES } = m[1];
const family = (name) => [name, ...FALLBACK[FONTS[name].kind].split(',').map((f) => f.trim().replace(/^'|'$/g, ''))]
const px = (value) => ({ $value: { value, unit: 'px' } })

function tokensJson(s) {
  const colours = (theme) =>
    Object.fromEntries(
      Object.entries(s.colours[theme]).map(([role, value]) => [
        role,
        { $value: { colorSpace: 'oklch', components: value.slice(6, -1).split(' ').map(Number), alpha: 1, hex: s.hex[theme][role] }, $description: ROLES[role] }
      ])
    )
  const tokens = {
    $description: `${s.name}: written by frontend-skills design for "${s.brief}".`,
    color: { $type: 'color', light: colours('light'), dark: colours('dark') },
    font: {
      $type: 'fontFamily',
      heading: { $value: family(s.type.heading.family) },
      body: { $value: family(s.type.body.family) },
      mono: { $value: family(s.type.mono) }
    },
    weight: { $type: 'fontWeight', heading: { $value: s.type.heading.weight }, body: { $value: s.type.body.weight }, bold: { $value: s.type.body.bold } },
    text: { $type: 'dimension', ...Object.fromEntries(s.size.steps.map((t) => [t.name, px(t.px)])) },
    space: { $type: 'dimension', ...Object.fromEntries(s.space.map((x) => [x.name, px(x.px)])) },
    radius: { $type: 'dimension', block: px(s.radius), control: px(s.control), small: px(s.controlSmall) },
    target: { $type: 'dimension', $value: { value: s.target, unit: 'px' }, $description: 'The least height of a control.' },
    motion: { $type: 'duration', $value: { value: 160, unit: 'ms' } }
  }
  return `${JSON.stringify(tokens, null, 2)}\n`
}

return Object.assign(e, { tokensJson }) })();
m[22] = (() => { const e = {};
const { componentsCss, themeCss, tokensCss } = m[2];
const { readBrief } = m[3];
const { PAGES } = m[7];
const { designMd } = m[10];
const { previewHtml } = m[13];
const { stackFiles } = m[14];
const { buildSystem, choose } = m[20];
const { tokensJson } = m[21];
function designFiles(brief, options = {}) {
  const system = buildSystem(brief, options)
  const [tokens, components] = [tokensCss(system), componentsCss(system)]
  return {
    system,
    files: {
      'DESIGN.md': designMd(system),
      'tokens.css': tokens,
      'components.css': components,
      'theme.css': themeCss(system),
      'tokens.json': tokensJson(system),
      'preview.html': previewHtml(system, { tokens, components, webFonts: options.webFonts, photos: options.photos }),
      ...stackFiles(options.stack || 'css')
    },
    photos: PAGES[system.reading.product]?.photos ?? []
  }
}

const directions = (brief, options = {}, count = 3) => choose(readBrief(brief), options, count)

return Object.assign(e, { designFiles, directions }) })();
m[23] = (() => { const e = {};
const { parseColour, toHex } = m[0];
const { measure, resolvePalette } = m[1];
const { LIBRARY } = m[20];
const { FONTS } = m[9];
const ABOUT = {
  palette: (p) => [p.why, `${p.tags} ${p.fits} ${p.page}`],
  type: (t) => [t.why, `${t.tags} ${t.fits} ${t.heading.family} ${t.body.family} ${t.mono} ${FONTS[t.heading.family].kind} font`],
  style: (s) => [s.use, `${s.tags} ${s.fits}`],
  pattern: (p) => [p.why, `${p.kind} ${p.fits} ${p.parts.join(' ')}`],
  chart: (c) => [`${c.question} ${c.use}`, `chart ${c.words}`],
  copy: (c) => [`${c.good}`, `${c.state} message text ${c.says.join(' ')}`]
}

const ENTRIES = Object.entries(LIBRARY).flatMap(([kind, items]) =>
  items.map((item) => {
    const [about, words] = ABOUT[kind](item)
    return { id: `${kind}/${item.id}`, kind, name: item.name, words, about, item }
  })
)

const entry = (id) => ENTRIES.find((e) => e.id === id)

const words = (text) => text.split(' ').filter(Boolean).join(', ')
const bullets = (list) => list.map((x) => `- ${x}`).join('\n')

function paletteDetails(p) {
  const colours = resolvePalette(p)
  const hex = (theme, role) => toHex(parseColour(colours[theme][role]))
  const pairs = ['light', 'dark'].flatMap((theme) => measure(colours[theme]).map((m) => ({ theme, ...m })))
  const worst = pairs.reduce((a, b) => (b.ratio / b.min < a.ratio / a.min ? b : a))
  const roles = ['paper', 'surface', 'ink', 'muted', 'accent', 'on-accent', 'soft', 'band', 'on-band', 'spark', 'focus']
  return [
    ['Why', p.why],
    ['Fits', `${words(p.tags)}; ${words(p.fits)}`],
    ['Avoid', p.avoid],
    ['Colours (light, dark)', roles.map((r) => `${r.padEnd(10)} ${hex('light', r)}  ${hex('dark', r)}`).join('\n')],
    [
      'Contrast',
      `${pairs.length} pairs in two themes, all pass level AA; the closest is ${worst.text} on ${worst.back} (${worst.theme}) with ${worst.ratio.toFixed(2)}:1 where ${worst.min}:1 is needed.`
    ],
    ['Use it', `frontend-skills design "<brief>" --palette ${p.id}`]
  ]
}

const font = (family) => {
  const f = FONTS[family]
  return `${family}: ${f.kind}, SIL OFL 1.1, https://fonts.google.com/specimen/${family.replaceAll(' ', '+')}${f.note ? `\n  ${f.note}` : ''}`
}

const DETAILS = {
  palette: paletteDetails,
  type: (t) => [
    ['Why', t.why],
    ['Fits', `${words(t.tags)}; ${words(t.fits)}`],
    ['Avoid', t.avoid],
    [
      'Settings',
      `headings ${t.heading.family} ${t.heading.weight}, ${t.heading.tracking}em\ntext     ${t.body.family} ${t.body.weight}, bold ${t.body.bold}\ncode     ${t.mono}\nscale    ${t.ratio}`
    ],
    ['Fonts (all with the Polish signs)', [...new Set([t.heading.family, t.body.family, t.mono])].map(font).join('\n')],
    ['Use it', `frontend-skills design "<brief>" --type ${t.id}`]
  ],
  style: (s) => [
    ['When', s.use],
    ['When not', s.not],
    ['Fits', `${words(s.tags)}; ${words(s.fits)}`],
    ['Do', bullets(s.do)],
    ['Do not', bullets(s.dont)],
    ['Use it', `frontend-skills design "<brief>" --style ${s.id}`]
  ],
  pattern: (p) => [
    ['Parts, in this order', p.parts.map((x, i) => `${i + 1}. ${x}`).join('\n')],
    ['Why', p.why],
    ['Avoid', p.avoid],
    ['Check', p.check],
    ...(p.rules.length ? [['Rules', bullets(p.rules)]] : [])
  ],
  chart: (c) => [
    ['It answers', c.question],
    ['When', c.use],
    ['Limit', c.limit],
    ['Label', c.label],
    ['Not', c.instead]
  ],
  copy: (c) => [
    ['Say', bullets(c.says)],
    ['Like this', c.good],
    ['Not', c.bad],
    ['Why', c.why]
  ]
}

const details = ({ kind, item }) => DETAILS[kind](item)

return Object.assign(e, { ENTRIES, entry, details }) })();
const { designFiles, directions } = m[22];
const { details, ENTRIES } = m[23];
const { resolvePalette, paletteFromBrand } = m[1];
const { LIBRARY } = m[20];
const { STACKS } = m[14];
self.frontendDesign = { version: "1.1.0", designFiles, directions, details, ENTRIES, resolvePalette, paletteFromBrand, LIBRARY, STACKS };
})();
