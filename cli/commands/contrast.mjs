/*
 * `contrast <text> <background> [--json]`: the WCAG 2 contrast ratio of two colours, what it is enough for, and the
 * nearest colours of the same hue that pass. A text colour with alpha is laid over the background first. Exit code 1
 * when the pair is below 4.5:1, or below the ratio given with --min.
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

export default async function contrastCommand(argv) {
  const args = parseArgs(argv, ['json', 'help'])
  const out = say
  if (args.help) {
    process.stdout.write(HELP)
    return 0
  }
  const [a, b] = args._
  if (args._.length !== 2) throw new UsageError('name two colours, for example: contrast "#777" "#fff" (quote them, or the shell drops what follows #)')
  const [text, back] = [parseColour(a), parseColour(b)]
  if (!text || !back) throw new UsageError(`"${printable(text ? b : a)}" is not a colour this command reads (hex, name, rgb, hsl, hwb, oklab, oklch)`)
  if (back.a < 1) throw new UsageError('the background needs a colour without transparency; the result depends on what lies behind it')
  const min = args.min === undefined ? 4.5 : Number(args.min)
  if (!(min >= 1 && min <= 21)) throw new UsageError('--min must be a number from 1 to 21')
  const ratio = contrast(text, back)
  const shown = Math.floor(ratio * 100) / 100
  const passes = ratio >= min
  const near = passes ? null : { text: nearestPassing(text, back, min), background: text.a === 1 ? nearestPassing(back, text, min, 0.35) : null }
  if (args.json) {
    out(
      json({
        text: toHex(text),
        background: toHex(back),
        ratio: shown,
        min,
        passes,
        enoughFor: USES.filter(([r]) => ratio >= r).map(([, u]) => u),
        near
      })
    )
    return passes ? 0 : 1
  }
  out(`${printable(a)} on ${printable(b)}: ${shown}:1`)
  for (const [r, use] of USES) out(`  ${ratio >= r ? 'passes' : 'fails '} ${String(r).padStart(3)}:1  ${use}`)
  if (near?.text) out(`Nearest text colour that reaches ${min}:1: ${near.text}`)
  if (near?.background) out(`Nearest background that reaches ${min}:1: ${near.background}`)
  return passes ? 0 : 1
}
