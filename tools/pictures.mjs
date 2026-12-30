#!/usr/bin/env node
/*
 * Draws the two moving pictures of the README from the design engine, so every name, colour and count in them is real:
 * docs/media/banner.svg (one small page in five colour systems of the library) and docs/media/design.svg (three briefs,
 * what `design` chose for them, and screenshots of the previews it wrote, kept as docs/media/brief-<name>.webp).
 * CSS animates them; with reduced motion both stand still on their first scene. Run: node tools/pictures.mjs, or --check
 * to compare with the files.
 * miniPage: A page of 200 by 150 in the colours of one theme; the gallery of the website draws it too.
 * hexOf: The colours of a system of the library as { light, dark }, each role in hex.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { loadRules, loadSkills, PACKAGE_ROOT } from '../cli/lib/catalog.mjs'
import { designFiles } from '../design/index.mjs'
import { resolvePalette } from '../design/palette.mjs'
import { LIBRARY } from '../design/system.mjs'
import { parseColour, toHex } from '../engine/colour.mjs'

const MEDIA = path.join(PACKAGE_ROOT, 'docs', 'media')
const NIGHT = { ground: '#0d0d0f', line: '#3a3442', ink: '#f0f0f0', quiet: '#c4bdcb', accent: '#d77cf6' }
const SANS = '"Open Sans","Segoe UI",system-ui,-apple-system,Helvetica,Arial,sans-serif'
const MONO = 'ui-monospace,SFMono-Regular,Menlo,Consolas,"Liberation Mono",monospace'
const esc = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')

export const hexOf = (item) =>
  Object.fromEntries(
    Object.entries(resolvePalette(item)).map(([theme, roles]) => [theme, Object.fromEntries(Object.entries(roles).map(([r, c]) => [r, toHex(parseColour(c))]))])
  )

export function miniPage(c, x) {
  const bar = (dx, dy, w, h, fill, r = 0) => `<rect x="${x + dx}" y="${dy}" width="${w}" height="${h}" ${r ? `rx="${r}" ` : ''}fill="${fill}"/>`
  const box = (dx, dy, w, h, fill, stroke) => `<rect x="${x + dx + 0.5}" y="${dy + 0.5}" width="${w}" height="${h}" rx="3" fill="${fill}" stroke="${stroke}"/>`
  return [
    bar(0, 0, 200, 150, c.paper),
    bar(0, 0, 200, 20, c.band),
    bar(12, 7, 34, 6, c['on-band'], 1),
    bar(134, 8, 22, 4, c['on-band'], 1),
    bar(164, 8, 22, 4, c['on-band'], 1),
    bar(12, 34, 104, 10, c.ink, 1),
    bar(12, 50, 76, 4, c.muted, 1),
    bar(12, 58, 60, 4, c.muted, 1),
    bar(12, 72, 46, 16, c.accent, 3),
    bar(20, 78, 30, 4, c['on-accent'], 1),
    box(64, 72, 45, 15, 'none', c.edge),
    bar(72, 78, 30, 4, c.ink, 1),
    bar(130, 34, 58, 54, c.soft, 3),
    bar(138, 42, 28, 5, c['on-soft'], 1),
    bar(138, 72, 24, 8, c.spark, 2),
    box(12, 102, 84, 36, c.surface, c.line),
    box(103, 102, 84, 36, c.surface, c.line),
    bar(20, 112, 40, 5, c.ink, 1),
    bar(20, 123, 58, 4, c.muted, 1),
    bar(111, 112, 34, 5, c['accent-ink'], 1),
    bar(111, 123, 50, 4, c.muted, 1)
  ].join('')
}

/* A scene is seen from start to end (seconds) of a loop of length total; the first one is what stands still. */
function seen(name, start, end, total, still) {
  const at = (s) => `${Number(((s / total) * 100).toFixed(2))}%`
  const [on, off] = ['opacity:1', 'opacity:0']
  const steps = [
    start > 0 ? `0%,${at(start)}{${off}}` : `0%{${off}}`,
    `${at(start + 0.35)},${at(end - 0.25)}{${on}}`,
    end < total ? `${at(end)},100%{${off}}` : `100%{${off}}`
  ]
  return `@keyframes ${name}{${steps.join('')}}.${name}{${still ? on : off};animation:${name} ${total}s linear infinite}`
}

const frame = (
  w,
  h,
  label,
  css,
  body
) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">
<title>${esc(label)}</title>
<style>
.sans{font-family:${SANS}}
.mono{font-family:${MONO}}
${css}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
<rect width="${w}" height="${h}" rx="16" fill="${NIGHT.ground}"/>
${body}
</svg>
`

const MARK = `<rect width="32" height="32" rx="8" fill="${NIGHT.accent}"/><path d="M12.5 10 7 16l5.5 6M19.5 10 25 16l-5.5 6" fill="none" stroke="${NIGHT.ground}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`

const BANNER = [
  ['spruce-paper', 'light'],
  ['tram-yellow', 'light'],
  ['control-green', 'dark'],
  ['cinder-rose', 'light'],
  ['blueprint', 'dark']
]

export function banner() {
  const [skills, rules] = [loadSkills().length, loadRules().length]
  const total = BANNER.length * 3
  const css = BANNER.map((_, i) => seen(`p${i}`, i * 3, (i + 1) * 3, total, i === 0)).join('\n')
  const pages = BANNER.map(([id, theme], i) => {
    const item = LIBRARY.palette.find((p) => p.id === id)
    return `<g class="p${i}"><g transform="translate(792 48) scale(2.12)" clip-path="url(#page)">${miniPage(hexOf(item)[theme], 0)}</g><text x="792" y="${48 + 318 + 34}" font-size="23" fill="${NIGHT.quiet}">${esc(item.name)}, ${theme}</text></g>`
  }).join('\n')
  const line = (y, text, fill = NIGHT.quiet, size = 27) => `<text x="64" y="${y}" font-size="${size}" fill="${fill}">${text}</text>`
  return frame(
    1280,
    440,
    `Frontend Skills: design systems, ${skills} skills and ${rules} rules for coding agents that write front-end code`,
    css,
    `<clipPath id="page"><rect width="200" height="150" rx="4"/></clipPath>
<g class="sans">
<g transform="translate(64 60) scale(2.25)">${MARK}</g>
<text x="156" y="113" font-size="54" font-weight="800" letter-spacing="-1" fill="${NIGHT.ink}">Frontend Skills</text>
${line(194, 'Write one sentence. Your coding agent gets a design,', NIGHT.ink)}
${line(232, 'the skills to build it and an audit that checks it.', NIGHT.ink)}
${line(308, `${skills} skills and ${rules} rules with a source`)}
${line(344, `${LIBRARY.palette.length} colour systems and ${LIBRARY.type.length} type pairings`)}
${line(380, 'Free, no dependencies, nothing leaves your machine')}
${pages}
</g>`
  )
}

const FILM = [
  ['clinic', 'clinic booking, calm, for older people'],
  ['freight', 'dispatch board for a transport company, dark, dense'],
  ['event', 'repair festival, loud, yellow']
]
const SCENE = 7

function wrap(text, max) {
  const out = ['']
  for (const word of text.split(' ')) {
    if (`${out.at(-1)} ${word}`.trim().length > max) out.push('')
    out[out.length - 1] = `${out.at(-1)} ${word}`.trim()
  }
  return out
}

export function film() {
  const total = FILM.length * SCENE
  const css = []
  const scenes = FILM.map(([name, brief], i) => {
    const start = i * SCENE
    const end = start + SCENE
    const { system: s, files } = designFiles(brief)
    const c = s.hex[s.scheme]
    const typed = wrap(`"${brief}"`, 25)
    css.push(seen(`s${i}`, start, end, total, i === 0), seen(`r${i}`, start + 1.9, end, total, i === 0), seen(`v${i}`, start + 2.4, end, total, i === 0))
    const words = typed
      .map((line, k) => {
        const from = start + 0.35 + (k * 1.4) / typed.length
        const to = from + 1.3 / typed.length
        const at = (t) => `${Number(((t / total) * 100).toFixed(2))}%`
        const width = Math.round(line.length * 16.2)
        css.push(
          `@keyframes t${i}${k}{0%,${at(from)}{transform:none;animation-timing-function:steps(${line.length})}${at(to)},100%{transform:translateX(${width + 4}px)}}.t${i}${k}{transform:translateX(${width + 4}px);animation:t${i}${k} ${total}s linear infinite}`
        )
        const y = 168 + k * 38
        return `<text class="mono" x="48" y="${y}" font-size="27" textLength="${width}" lengthAdjust="spacingAndGlyphs" fill="${NIGHT.ink}">${esc(line)}</text><rect class="t${i}${k}" x="46" y="${y - 28}" width="${width + 4}" height="38" fill="${NIGHT.ground}"/>`
      })
      .join('')
    const row = (y, label, value) =>
      `<text x="48" y="${y}" font-size="21" fill="${NIGHT.quiet}">${label}</text><text x="48" y="${y + 30}" font-size="25" font-weight="700" fill="${NIGHT.ink}">${esc(value)}</text>`
    const strip = [c.paper, c.surface, c.soft, c.accent, c.band, c.spark, c.ink]
      .map((hex, k) => `<rect x="${48 + k * 52}" y="452" width="52" height="30" fill="${hex}"/>`)
      .join('')
    const picture = readFileSync(path.join(MEDIA, `brief-${name}.webp`)).toString('base64')
    return `<g class="s${i}">${words}
<g class="r${i} sans">${row(302, 'Style', s.style.name)}${row(388, 'Colours', s.palette.name)}${strip}${row(524, 'Type', s.type.heading.family)}
<text x="48" y="612" font-size="21" fill="${NIGHT.quiet}">${s.checked.length} pairs of colours pass level ${s.level}</text><text x="48" y="642" font-size="21" fill="${NIGHT.quiet}">${Object.keys(files).length} files written</text></g>
<g class="v${i}"><image x="488" y="76" width="760" height="528" preserveAspectRatio="xMidYMin slice" clip-path="url(#shot)" href="data:image/webp;base64,${picture}"/></g></g>`
  }).join('\n')
  return frame(
    1280,
    680,
    `Three briefs become three design systems: ${FILM.map(([, b]) => b).join('; ')}`,
    css.join('\n'),
    `<clipPath id="shot"><rect x="488" y="76" width="760" height="528" rx="8"/></clipPath>
<rect x="488" y="76" width="760" height="528" rx="8" fill="none" stroke="${NIGHT.line}"/>
<text class="mono" x="48" y="104" font-size="21" fill="${NIGHT.accent}">frontend-skills design</text>
${scenes}`
  )
}

const isMain = process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url
if (isMain) {
  const check = process.argv.includes('--check')
  for (const [name, draw] of [
    ['banner.svg', banner],
    ['design.svg', film]
  ]) {
    const file = path.join(MEDIA, name)
    const text = draw()
    if (!check) writeFileSync(file, text)
    else if (readFileSync(file, 'utf8') !== text) {
      process.stderr.write(`docs/media/${name}: out of date, run node tools/pictures.mjs\n`)
      process.exitCode = 1
    }
    process.stdout.write(`docs/media/${name}: ${(text.length / 1024).toFixed(0)} KiB\n`)
  }
}
