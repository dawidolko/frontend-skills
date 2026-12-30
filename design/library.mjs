/*
 * The design library as entries with one shape, for `search`, `explain`, the MCP server and the website. An entry is named
 * kind/id: palette/spruce-paper, type/hyperlegible, style/quiet-care, pattern/slot-picker, chart/line, copy/empty-first.
 * ENTRIES: Every part: { id, kind, name, words (moods and products), about (one sentence), item }.
 * entry: One of them by its full name, or undefined.
 * details: The entry as titled lines of plain text, with measured colours for a colour system.
 */
import { parseColour, toHex } from '../engine/colour.mjs'
import { measure, resolvePalette } from './palette.mjs'
import { LIBRARY } from './system.mjs'
import { FONTS } from './data/type.mjs'

const ABOUT = {
  palette: (p) => [p.why, `${p.tags} ${p.fits} ${p.page}`],
  type: (t) => [t.why, `${t.tags} ${t.fits} ${t.heading.family} ${t.body.family} ${t.mono} ${FONTS[t.heading.family].kind} font`],
  style: (s) => [s.use, `${s.tags} ${s.fits}`],
  pattern: (p) => [p.why, `${p.kind} ${p.fits} ${p.parts.join(' ')}`],
  chart: (c) => [`${c.question} ${c.use}`, `chart ${c.words}`],
  copy: (c) => [`${c.good}`, `${c.state} message text ${c.says.join(' ')}`]
}

export const ENTRIES = Object.entries(LIBRARY).flatMap(([kind, items]) =>
  items.map((item) => {
    const [about, words] = ABOUT[kind](item)
    return { id: `${kind}/${item.id}`, kind, name: item.name, words, about, item }
  })
)

export const entry = (id) => ENTRIES.find((e) => e.id === id)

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

export const details = ({ kind, item }) => DETAILS[kind](item)
