/*
 * perf/inp-not-fid: in a file that loads the web-vitals package, reports the first use of onFID or getFID (removed in
 * version 5) in code. Comments and strings are ignored.
 */
import { findInCode } from '../../js/source.mjs'

export default {
  check(ctx) {
    if (!/["'`](?:https:\/\/[^"'`]*\/)?web-vitals(?:[@/][^"'`]*)?["'`]/.test(ctx.text)) return
    const [hit] = findInCode(ctx, /\b(onFID|getFID)\b/g)
    if (hit) ctx.report(ctx.lineOf(hit.index), `${hit.match[1]} measures First Input Delay, which INP replaced and web-vitals 5 removed; use onINP.`)
  }
}
