/*
 * qwik/visible-task: reports useVisibleTask$() without a comment on the line or on one of the two lines above it.
 * The comment is the reason a reviewer needs, and it silences the finding.
 */
import { findInCode } from '../../js/source.mjs'

export default {
  check(ctx) {
    const lines = ctx.text.split('\n')
    for (const { index } of findInCode(ctx, /(?<![\w$.])useVisibleTask\$\s*\(/g)) {
      const line = ctx.lineOf(index)
      if (lines.slice(Math.max(0, line - 3), line).some((l) => /\/\/|\*\//.test(l))) continue
      ctx.report(
        line,
        'A visible task runs code before anyone interacts; use a loader, useComputed$ or an event handler, or say in a comment why it is needed.'
      )
    }
  }
}
