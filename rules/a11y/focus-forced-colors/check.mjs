/*
 * a11y/focus-forced-colors: reports a :focus or :focus-visible rule that removes the outline and replaces it with a
 * box-shadow only. A file that handles (forced-colors: active) itself is trusted, and a rule that also changes the
 * border or the background still shows focus in some themes, so both are skipped.
 */
import { fullSelector } from '../../../engine/parse/css.mjs'

export default {
  check(ctx) {
    const blocks = ctx.css()
    if (blocks.some((b) => /forced-colors/.test(b.prelude))) return
    for (const b of blocks) {
      if (!/:focus(?:-visible|-within)?\b/.test(fullSelector(b))) continue
      const value = (prop) => b.decls.find((d) => d.prop === prop)?.value
      const outline = b.decls.find((d) => (d.prop === 'outline' && /^(?:none|0(?:px)?)$/.test(d.value)) || (d.prop === 'outline-style' && d.value === 'none'))
      const shadow = value('box-shadow')
      if (!outline || !shadow || shadow === 'none' || b.decls.some((d) => /^(?:border|background|text-decoration)/.test(d.prop))) continue
      ctx.report(outline, 'The focus ring is only a box-shadow, which forced-colours mode removes; use outline: 2px solid transparent instead of none.')
    }
  }
}
