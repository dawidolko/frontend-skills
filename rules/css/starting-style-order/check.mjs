/*
 * css/starting-style-order: reports a declaration inside @starting-style when a later rule with the same selector and
 * the same surrounding at-rules sets the same property, or when it is nested in a rule that sets the property
 * further down. Only the same file is compared, and declarations on the same line are not.
 */
import { fullSelector } from '../../../engine/parse/css.mjs'

const isStart = (p) => /^@starting-style\b/.test(p)
const context = (b) =>
  [...b.parents, b.prelude]
    .filter((p) => p.startsWith('@') && !isStart(p))
    .sort()
    .join('|')

export default {
  check(ctx) {
    const blocks = ctx.css()
    for (const start of blocks) {
      if (![...start.parents, start.prelude].some(isStart) || !start.decls.length) continue
      const selector = fullSelector(start)
      const where = context(start)
      if (!selector) continue
      for (const d of start.decls) {
        const later = blocks.some(
          (b) =>
            ![...b.parents, b.prelude].some(isStart) &&
            fullSelector(b) === selector &&
            context(b) === where &&
            b.decls.some((x) => x.prop === d.prop && x.line > d.line && !d.important)
        )
        if (!later) continue
        ctx.report(d.line, `The rule for "${selector}" further down sets ${d.prop} again and overrides this starting value; move @starting-style after it.`)
        break
      }
    }
  }
}
