/*
 * a11y/progress-name: reports a <progress>, a <meter> or an element with role="progressbar" or "meter" that has no
 * aria-label, aria-labelledby or title and no <label>. A label counts when it wraps the element or points at its id;
 * in a component file an element with an id is skipped, because the label may live elsewhere.
 */
import { literal, mayHave } from '../../../engine/helpers.mjs'

export default {
  check(ctx) {
    const labelled = new Set(ctx.elements('label').map((l) => literal(l.attrs.get('for'))))
    for (const el of ctx.elements()) {
      if (el.component) continue
      const role = literal(el.attrs.get('role'))
      if (!['progress', 'meter'].includes(el.name) && role !== 'progressbar' && role !== 'meter') continue
      if (['aria-label', 'aria-labelledby', 'title'].some((a) => mayHave(el, a)) || el.ancestors.includes('label')) continue
      const id = el.attrs.get('id')
      if (id && (ctx.kind !== 'html' || labelled.has(id.value))) continue
      ctx.report(el, `This ${role || el.name} has no name; add a <label> or aria-label that says what it measures.`)
    }
  }
}
