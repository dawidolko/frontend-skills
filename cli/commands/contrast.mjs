/*
 * `contrast <text> <background> [--json]`: the WCAG 2 contrast ratio of two colours, what it is enough for, and the
 * nearest colours of the same hue that pass. A text colour with alpha is laid over the background first. Exit code 1
 * when the pair is below 4.5:1, or below the ratio given with --min.
 * measure: The same answer as { data, text } for the MCP server; throws a UsageError for what is not a colour.
 */
import { contrast, nearestPassing, parseColour, toHex } from '../../engine/colour.mjs'
import { parseArgs, UsageError } from '../lib/io.mjs'
import { json, printable, say } from '../lib/text.mjs'

const HELP = `Usage: frontend-skills contrast <text colour> <background colour> [options]

  --min <ratio>   the ratio to reach (default 4.5; use 3 for large text, icons and borders)
  --json          print the result as JSON

Colours: hex, names, rgb(), hsl(), hwb(), oklab(), oklch(). Put quotes around them: "#777" "oklch(0.98 0 0)"
`
const USES = [
  [7, 'text, level AAA'],
  [4.5, 'text, level AA'],
  [3, 'large text (24px, or 18.66px and bold), icons and borders of controls']
]

export function measure(a, b, min = 4.5) {
  const [text, back] = [parseColour(a), parseColour(b)]
  if (!text || !back) throw new UsageError(`"${printable(text ? b : a)}" is not a colour this command reads (hex, name, rgb, hsl, hwb, oklab, oklch)`)
  if (back.a < 1) throw new UsageError('the background needs a colour without transparency; the result depends on what lies behind it')
  if (!(min >= 1 && min <= 21)) throw new UsageError('--min must be a number from 1 to 21')
  const ratio = contrast(text, back)
  const shown = Math.floor(ratio * 100) / 100
  const passes = ratio >= min
  const near = passes ? null : { text: nearestPassing(text, back, min), background: text.a === 1 ? nearestPassing(back, text, min, 0.35) : null }
  const out = [`${printable(a)} on ${printable(b)}: ${shown}:1`]
  for (const [r, use] of USES) out.push(`  ${ratio >= r ? 'passes' : 'fails '} ${String(r).padStart(3)}:1  ${use}`)
  if (near?.text) out.push(`Nearest text colour that reaches ${min}:1: ${near.text}`)
  if (near?.background) out.push(`Nearest background that reaches ${min}:1: ${near.background}`)
  const enoughFor = USES.filter(([r]) => ratio >= r).map(([, u]) => u)
  return { data: { text: toHex(text), background: toHex(back), ratio: shown, min, passes, enoughFor, near }, text: out.join('\n') }
}

export default async function contrastCommand(argv) {
  const args = parseArgs(argv, ['json', 'help'])
  if (args.help) {
    process.stdout.write(HELP)
    return 0
  }
  if (args._.length !== 2) throw new UsageError('name two colours, for example: contrast "#777" "#fff" (quote them, or the shell drops what follows #)')
  const { data, text } = measure(args._[0], args._[1], args.min === undefined ? 4.5 : Number(args.min))
  say(args.json ? json(data) : text)
  return data.passes ? 0 : 1
}
