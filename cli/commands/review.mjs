/*
 * `review [path] [--json]`: takes stock of the look of a project. It counts the font sizes, distances, colours, radii,
 * shadows, layers, durations, breakpoints and typefaces the source uses (engine/inventory.mjs), names nearly equal
 * colours and the habits that make pages look alike, adds the findings of the design, ux and ui rules, and ends with
 * the questions only a person can answer. It reports and never fails: the exit code is 0 unless it cannot run.
 */
import { listFiles } from '../../engine/files.mjs'
import { readerOf } from '../../engine/index.mjs'
import { GROUPS, nearColours, takeInventory } from '../../engine/inventory.mjs'
import { loadRules } from '../lib/catalog.mjs'
import { parseArgs, rootOf, UsageError } from '../lib/io.mjs'
import { runProjectAudit } from './audit.mjs'
import { json, printable, say } from '../lib/text.mjs'

const LABELS = {
  fontSizes: 'Font sizes',
  distances: 'Distances',
  colours: 'Colours',
  radii: 'Corner radii',
  shadows: 'Shadows',
  layers: 'Layers (z-index)',
  durations: 'Durations',
  breakpoints: 'Breakpoints',
  fonts: 'Typefaces'
}
const AREAS = new Set(['design', 'ux', 'ui'])
const ALSO = new Set(['a11y/contrast-literal', 'css/design-tokens', 'css/token-typo', 'css/z-index-scale'])
const FIRST = [
  'design/own-direction',
  'design/one-primary',
  'design/type-scale',
  'design/spacing-scale',
  'ux/empty-state',
  'ux/loading-state',
  'ux/error-recovery',
  'ux/button-verb'
]

const HELP = `Usage: frontend-skills review [path] [--json]

  path      a file or folder to review (default: the whole project)
  --json    every value with its count and first place, for agents
`

const share = (g) => (g.uses + g.tokens ? `${Math.round((g.tokens / (g.uses + g.tokens)) * 100)}%` : '-')
const short = (value) => {
  const v = printable(value)
  return v.length > 60 ? `${v.slice(0, 57)}...` : v
}

function byRule(findings) {
  const out = new Map()
  for (const f of findings) {
    const r = out.get(f.id) || { id: f.id, uses: 0, at: `${f.file}:${f.line}`, message: f.message }
    r.uses++
    out.set(f.id, r)
  }
  return [...out.values()].sort((a, b) => b.uses - a.uses)
}

export default async function review(argv) {
  const args = parseArgs(argv, ['json', 'help'])
  const out = say
  if (args.help) {
    process.stdout.write(HELP)
    return 0
  }
  const root = rootOf(args)
  const scope = (args._[0] || '')
    .replace(/\\/g, '/')
    .replace(/^\.\/?/, '')
    .replace(/\/$/, '')
  const files = listFiles(root).filter((f) => !scope || f.path === scope || f.path.startsWith(`${scope}/`))
  if (!files.length) throw new UsageError(scope ? `no front-end files under "${printable(scope)}"` : 'no front-end files found here')
  const { groups, signals } = takeInventory({ files, read: readerOf(root) })
  const audit = await runProjectAudit(root, { scope: scope || null, baseline: false, failOn: 'none' })
  const findings = byRule(audit.findings.filter((f) => AREAS.has(f.id.split('/')[0]) || ALSO.has(f.id)))
  const near = nearColours(groups.colours.values)
  const looks = loadRules()
    .filter((r) => r.check === 'manual' && r.status === 'active' && !r.stack.length && /^(?:design|ux)\//.test(r.id))
    .sort((a, b) => (FIRST.indexOf(a.id) + 1 || 99) - (FIRST.indexOf(b.id) + 1 || 99) || (a.id < b.id ? -1 : 1))
  if (args.json) {
    out(json({ files: files.length, groups, nearColours: near, signals, findings, questions: looks.map((r) => ({ id: r.id, title: r.title })) }))
    return 0
  }

  out(`Design review of ${files.length} ${files.length === 1 ? 'file' : 'files'}. Styles written in JavaScript are not read.\n`)
  if (!GROUPS.some((g) => groups[g].uses + groups[g].tokens))
    out('No sizes, distances or colours are written in these files. Named classes, such as those of Tailwind, come from your theme and are not counted.')
  else {
    out(`  ${''.padEnd(18)}${'different'.padStart(9)}${'uses'.padStart(8)}${'by variable'.padStart(13)}`)
    for (const g of GROUPS)
      if (groups[g].uses + groups[g].tokens)
        out(`  ${LABELS[g].padEnd(18)}${String(groups[g].values.length).padStart(9)}${String(groups[g].uses).padStart(8)}${share(groups[g]).padStart(13)}`)
    out('')
  }
  for (const g of GROUPS) {
    const { values } = groups[g]
    if (!values.length) continue
    const often = values.filter((v) => v.uses > 1).slice(0, 10)
    const once = values.filter((v) => v.uses === 1)
    if (often.length) out(`${LABELS[g]}: ${often.map((v) => `${short(v.value)} (${v.uses})`).join(', ')}`)
    if (once.length)
      out(
        `${often.length ? '  used once' : `${LABELS[g]}, each used once`}: ${once
          .slice(0, 5)
          .map((v) => `${short(v.value)} at ${printable(v.at)}`)
          .join(', ')}${once.length > 5 ? `, and ${once.length - 5} more` : ''}`
      )
  }
  const off = groups.distances.values.filter((v) => Number.parseFloat(v.value) > 2 && Number.parseFloat(v.value) % 2)
  if (off.length)
    out(
      `\nDistances off a 2px step: ${off
        .slice(0, 8)
        .map((v) => `${short(v.value)} at ${printable(v.at)}`)
        .join(', ')}`
    )
  if (near.length) {
    out(`\nNearly the same colour (${near.length} pairs):`)
    for (const [a, b] of near.slice(0, 5)) out(`  ${printable(a)} and ${printable(b)}`)
  }
  out(signals.length ? '\nSignals of a stock look:' : '\nNo signals of a stock look.')
  for (const s of signals) out(`  ${printable(s.text)} ${s.uses}x, first at ${printable(s.at)}`)
  out(findings.length ? '\nFindings of the design, ux and ui rules:' : '\nNo findings of the design, ux and ui rules.')
  for (const f of findings.slice(0, 12)) out(`  ${f.id} ${f.uses}x, first at ${printable(f.at)}`)
  out(`\nLook at the page and answer (${looks.length} questions in all, see --json):`)
  for (const r of looks.slice(0, FIRST.length)) out(`  ${r.id.padEnd(26)} ${r.title}`)
  out('\nThe numbers do not judge. The skill fe-design-review says how to read them.')
  return 0
}
