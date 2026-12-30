/*
 * js/view-transition-guard: reports document.startViewTransition() in a file that never tests for the method: no
 * `in document`, no optional call, no negation, no condition that reads it without calling it.
 */
import { findInCode } from '../source.mjs'

export default {
  check(ctx) {
    if (/["']startViewTransition["']\s+in\b|startViewTransition\s*\?\.|startViewTransition\s*(?![\w(\s])/.test(ctx.text)) return
    for (const { index } of findInCode(ctx, /\bdocument\s*\.\s*startViewTransition\s*\(/g))
      ctx.report(ctx.lineOf(index), 'This throws in browsers without view transitions; check document.startViewTransition and run the update without it.')
  }
}
