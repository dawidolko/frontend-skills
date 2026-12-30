/*
 * js/motion-reduced: reports scrollTo, scrollBy, scroll and scrollIntoView with a literal behavior: 'smooth', and
 * element.animate() with literal keyframes that move something, in a file that never mentions the reduced-motion
 * preference.
 */
import { closing, findInCode } from '../source.mjs'

const AWARE = /prefers-reduced-motion|reduced-?motion|motionReduced|prefersReduced/i

export default {
  check(ctx) {
    if (AWARE.test(ctx.text)) return
    for (const { match, index, code, raw } of findInCode(ctx, /\.\s*(scrollTo|scrollBy|scroll|scrollIntoView|animate)\s*\(/g)) {
      const end = closing(code, match.index + match[0].length - 1)
      if (end === -1) continue
      const args = raw.slice(match.index + match[0].length, end - 1)
      if (match[1] === 'animate') {
        if (/^\s*[[{]/.test(args) && /\b(?:transform|translate|scale|rotate|left|top|offsetDistance)\b/.test(args))
          ctx.report(ctx.lineOf(index), 'This animation moves something and never checks prefers-reduced-motion.')
      } else if (/behavior\s*:\s*["'`]smooth["'`]/.test(args))
        ctx.report(ctx.lineOf(index), `${match[1]}() scrolls smoothly for everyone; use "auto" when prefers-reduced-motion is reduce.`)
    }
  }
}
