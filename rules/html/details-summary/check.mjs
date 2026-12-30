/*
 * html/details-summary: reports a <details> with no <summary> among its children, or whose first child is another
 * native element. A component, a slot or an expression in the content may render the summary, so those are skipped.
 */
import { childrenOf, inner } from '../../../engine/helpers.mjs'

export default {
  check(ctx) {
    for (const el of ctx.elements('details')) {
      const children = childrenOf(ctx, el)
      if (children[0]?.name === 'summary' || children.some((c) => c.component || c.name === 'slot' || c.name.includes('-'))) continue
      const source = inner(ctx, el)
      if (source === null || el.attrs.has('dangerouslysetinnerhtml')) continue
      if (children.some((c) => c.name === 'summary')) ctx.report(el, 'The <summary> of this <details> is not its first child; move it to the top.')
      else if (!/[{]/.test(source)) ctx.report(el, 'This <details> has no <summary>, so the browser shows its own word for "Details"; add one.')
    }
  }
}
