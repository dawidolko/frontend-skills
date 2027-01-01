/*
 * `design "<brief>" [options]`: from a short brief to a design system. Reads the brief, takes a style, a colour system and a
 * type pairing from the library in design/, says why, and writes the files for the project and its agent: DESIGN.md, CSS
 * variables, design tokens as JSON, a Tailwind CSS 4 theme, component styles and preview.html with its photographs. No model, no network:
 * the same brief gives the same files. Without a brief it asks three questions on a terminal.
 * design.json keeps the brief, the choices and a SHA-256 of every file, so a later run (also without a brief) replaces
 * only what nobody has changed. One changed file stops the whole run: half of two systems is no system.
 * make: The directions for a brief and the system and files of one of them; what the brief or an option cannot give is a
 * UsageError. telling: What was chosen and why, as lines. The MCP server uses both.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { designFiles, directions } from '../../design/index.mjs'
import { STACKS } from '../../design/stacks.mjs'
import { detectStack } from '../lib/detect.mjs'
import { projectFile, sha256 } from '../lib/install.mjs'
import { ask, interactive, parseArgs, rootOf, UsageError } from '../lib/io.mjs'
import { complain, json, printable, say } from '../lib/text.mjs'

const PHOTOS = fileURLToPath(new URL('../../design/photos/', import.meta.url))
const RECORD = 'design.json'
const CHOICES = ['style', 'palette', 'type', 'brand', 'name', 'scheme', 'stack', 'web-fonts']
const HELP = `Usage: frontend-skills design "<brief>" [options]

A brief is one line: what it is, how it should feel, who it is for. English and Polish work.
  frontend-skills design "clinic booking, calm, for older people"

  --out <dir>          where to write, inside the project (default design-system)
  --stack <name>       components for ${STACKS.join(' | ')} (default: what the project uses)
  --pick <1-3>         take the second or third direction instead of the first
  --style <id>         fix the style; --palette <id> the colours, --type <id> the pairing
  --brand <colour>     build the colours around the colour of a brand, for example "#0b5fff"
  --scheme <name>      which theme comes first: light | dark (both are always written)
  --name <text>        the name on the preview page
  --web-fonts          link the fonts from Google Fonts in the preview (default: only after a click)
  --dry-run            show the directions and the files, write nothing
  --force              replace files that were changed by hand
  --json               print the result as JSON

Look into the library with: search palette warm, search style editorial, explain palette/spruce-paper
`

const quietly = (read) => {
  try {
    return read()
  } catch {
    return null
  }
}

async function questions() {
  say('Three short answers; the brief is made of them.')
  const parts = [
    await ask('What is it? (for example: a booking page of a clinic)'),
    await ask('How should it feel? (for example: calm, precise)'),
    await ask('Who uses it? (for example: older people)')
  ]
  return [parts[0], parts[1], parts[2] && !/^(for|dla)\b/i.test(parts[2]) ? `for ${parts[2]}` : parts[2]].filter(Boolean).join(', ')
}

export function stackOf(root) {
  const used = new Set(detectStack(root).stack)
  return ['react', 'vue'].find((s) => used.has(s)) || 'css'
}

const inside = (dir, name) => (dir === '.' ? name : `${dir}/${name}`)
const plural = (n, one) => `${n} ${one}${n === 1 ? '' : 's'}`
const lines = (d) => [`style/${d.style.item.id}`, `palette/${d.palette.item.id}`, `type/${d.type.item.id}`]

export function telling(system, picks, chosen) {
  const { reading } = system
  const out = [`${system.name}: ${system.style.name}, in ${system.palette.name}, set in ${system.type.name}`]
  for (const r of system.reasons) out.push(`  ${r.part.padEnd(8)} ${printable(r.text)}`)
  const worst = system.checked.reduce((a, b) => (b.ratio / b.min < a.ratio / a.min ? b : a))
  out.push(
    `  contrast ${system.checked.length} pairs of text and background measured in light and dark, all pass level ${system.level}; the closest is ${worst.ratio.toFixed(2)}:1 where ${worst.min}:1 is needed`
  )
  if (reading.guessed)
    out.push('  note     The brief does not name a kind of product, so this is a product page. Say what it is: a shop, a clinic, a dashboard…')
  if (reading.unknown.length) out.push(`  note     Not used from the brief: ${printable([...new Set(reading.unknown)].join(', '))}`)
  if (picks.length > 1) {
    out.push('\nDirections (take another with --pick):')
    picks.forEach((d, i) => {
      out.push(
        `  ${i + 1}${i === chosen ? ' *' : '  '} ${`${d.style.item.name}, ${d.palette.item.name}, ${d.type.item.name}`.padEnd(64)} ${lines(d).join(' ')}`
      )
    })
  }
  return out
}

export function make(brief, options, pick = 1) {
  try {
    const picks = directions(brief, options)
    if (!picks[pick - 1]) throw new Error('there is only one direction with the style fixed; leave out --pick or --style')
    return { picks, ...designFiles(brief, { ...options, pick: picks[pick - 1] }) }
  } catch (err) {
    if (err.constructor !== Error) throw err
    throw new UsageError(printable(err.message))
  }
}

function plan(root, dir, files, record, force) {
  const known = record?.files && typeof record.files === 'object' ? record.files : {}
  const res = { write: [], unchanged: [], changed: [] }
  for (const [name, text] of Object.entries(files)) {
    const rel = inside(dir, name)
    const file = projectFile(root, rel)
    const now = quietly(() => (Buffer.isBuffer(text) ? readFileSync(file) : readFileSync(file, 'utf8').replace(/\r\n/g, '\n')))
    if (now !== null && sha256(now) === sha256(text)) res.unchanged.push(rel)
    else if (now !== null && !force && sha256(now) !== known[name]) res.changed.push(rel)
    else res.write.push({ rel, file, text })
  }
  return res
}

export default async function design(argv) {
  const args = parseArgs(argv, ['json', 'help', 'dry-run', 'force', 'web-fonts'])
  if (args.help) {
    process.stdout.write(HELP)
    return 0
  }
  for (const key of ['out', 'stack', 'style', 'palette', 'type', 'brand', 'name', 'scheme', 'pick'])
    if (args[key] !== undefined && typeof args[key] !== 'string') throw new UsageError(`--${key} needs a value`)
  const root = rootOf(args)
  const dir = (args.out ?? 'design-system').replace(/\\/g, '/').replace(/^\.\//, '').replace(/\/+$/, '')
  if (path.isAbsolute(dir)) throw new UsageError('--out is a folder inside the project, for example design-system')
  const recordFile = projectFile(root, inside(dir, RECORD))
  const record = quietly(() => JSON.parse(readFileSync(recordFile, 'utf8')))
  const again = !args._.length && typeof record?.brief === 'string'
  const brief = args._.join(' ').trim() || (again ? record.brief : interactive() ? await questions() : '')
  if (!brief) throw new UsageError('say what it is, how it should feel and who it is for: design "clinic booking, calm, for older people"')
  const before = again && record.choices && typeof record.choices === 'object' ? record.choices : {}
  const given = Object.fromEntries(CHOICES.map((k) => [k, args[k] ?? before[k]]).filter(([, v]) => typeof v === 'string' || v === true))
  const stack = given.stack ?? stackOf(root)
  if (!STACKS.includes(stack)) throw new UsageError(`--stack must be one of ${STACKS.join(', ')}`)
  if (given.scheme && !['light', 'dark'].includes(given.scheme)) throw new UsageError('--scheme must be light or dark')
  const pick = Number(args.pick ?? 1)
  if (![1, 2, 3].includes(pick)) throw new UsageError('--pick must be 1, 2 or 3')
  const { system, files: texts, photos, picks } = make(brief, { ...given, stack, webFonts: Boolean(given['web-fonts']) }, pick)
  const files = { ...texts, ...Object.fromEntries(photos.map((id) => [`photos/${id}.avif`, readFileSync(path.join(PHOTOS, `${id}.avif`))])) }
  const chosen = picks[pick - 1]
  const res = plan(root, dir, files, record, args.force)
  const stopped = res.changed.length > 0
  if (!args['dry-run'] && !stopped) {
    for (const { file, text } of res.write) {
      mkdirSync(path.dirname(file), { recursive: true })
      writeFileSync(file, text)
    }
    const choices = { ...given, stack, style: chosen.style.item.id, type: chosen.type.item.id }
    if (!given.brand) choices.palette = chosen.palette.item.id
    writeFileSync(
      recordFile,
      `${JSON.stringify({ v: 1, brief, choices, files: Object.fromEntries(Object.entries(files).map(([name, text]) => [name, sha256(text)])) }, null, 2)}\n`
    )
  }
  const written = res.write.map((w) => w.rel)
  if (args.json)
    say(
      json({
        name: system.name,
        product: system.reading.product,
        moods: system.reading.asked,
        audience: system.reading.audience,
        notUsed: system.reading.unknown,
        level: system.level,
        pick: { style: chosen.style.item.id, palette: chosen.palette.item.id, type: chosen.type.item.id },
        why: Object.fromEntries(system.reasons.map((r) => [r.part, r.text])),
        directions: picks.map((d) => ({ style: d.style.item.id, palette: d.palette.item.id, type: d.type.item.id })),
        dryRun: Boolean(args['dry-run']),
        written: stopped ? [] : written,
        unchanged: res.unchanged,
        changedByHand: res.changed
      })
    )
  else {
    for (const line of telling(system, picks, pick - 1)) say(line)
    if (stopped) say('\nNothing was written.')
    else if (!written.length) say('\nNothing to write: every file is as this brief makes it.')
    else say(`\n${args['dry-run'] ? 'Would write' : 'Wrote'} ${plural(written.length, 'file')}: ${written.join(', ')}`)
    if (written.length && !stopped && !args['dry-run'])
      say(`Open ${inside(dir, 'preview.html')} in a browser, and tell your agent to read ${inside(dir, 'DESIGN.md')} before it builds a page.`)
  }
  if (stopped) complain(`Changed by hand or not written by this command: ${res.changed.join(', ')}. Use --force to replace, or --out for another folder.`)
  return stopped ? 1 : 0
}
