/*
 * Turns the seeds of a colour system (design/data/palettes.mjs, or one brand colour) into every role of a light and a dark
 * theme. Hue and chroma stay; a lightness moves in small steps only until the pair it belongs to reaches its WCAG 2 ratio,
 * and chroma drops only when sRGB cannot show the colour. The result is the text that goes into the CSS, so what the test
 * measures is what a browser paints.
 * ROLES: What each role is for, in one sentence.
 * pairs: The list of [text, background, ratio] that must hold, for a level: "AA" or "AAA" (running text at 7:1).
 * resolvePalette: { light, dark } with a colour per role as "oklch(...)".
 * paletteFromBrand: Seeds built around one colour a project already has.
 * supports: True when a system reaches every ratio of a level in both themes; pages in a strong middle tone cannot reach AAA.
 * measure: Every pair with its ratio, for tests, the report and the preview.
 * hueWord: The plain word for a colour, used to match a brief that names one.
 */
import { contrast, fromOklch, parseColour, toHex, toOklch } from '../engine/colour.mjs'

export const ROLES = {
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

export function pairs(level = 'AA') {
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

export function resolvePalette(p, level = 'AA') {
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

export function measure(roles, level = 'AA') {
  return pairs(level).map(([text, back, min]) => ({ text, back, min, ratio: contrast(parseColour(roles[text]), parseColour(roles[back])) }))
}

export function paletteFromBrand(text, name = 'Your colour') {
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

export function hueWord(text) {
  const { l, c, h } = seed(text)
  if (c < 0.03) return l < 0.35 ? 'black' : l > 0.93 ? 'white' : 'grey'
  if (l < 0.6 && c < 0.09 && h > 30 && h < 90) return 'brown'
  if (h < 32 && h > 10 && c > 0.1) return 'red'
  return HUES.find(([to]) => h < to)[1]
}

export const supports = (p, level) => Object.values(resolvePalette(p, level)).every((roles) => measure(roles, level).every((m) => m.ratio >= m.min))
