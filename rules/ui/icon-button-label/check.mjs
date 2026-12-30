/*
 * ui/icon-button-label: reports a <Button> component with a literal size that starts with "icon" when neither it nor
 * anything inside it gives a name: no aria-label, aria-labelledby or title, no text, no expression and no element
 * that is not an icon.
 */
import { inner, insideOf, literal, mayHave } from '../../../engine/helpers.mjs'

const NAMES = ['aria-label', 'aria-labelledby', 'title']

export default {
  check(ctx) {
    const all = ctx.elements()
    for (const el of all) {
      if (!el.component || el.rawName !== 'Button' || !/^icon/.test(literal(el.attrs.get('size')) || '') || NAMES.some((a) => mayHave(el, a))) continue
      const source = inner(ctx, el)
      if (source === null || /\{/.test(source.replace(/=\{[^{}]*\}/g, ''))) continue
      if (source.replace(/<[^>]*>/g, '').trim()) continue
      const parts = all.filter((e) => insideOf(e, el) && e.index >= el.contentStart)
      if (
        parts.some(
          (e) => e.spread || NAMES.some((a) => e.attrs.has(a)) || e.attrs.has('render') || (!e.selfClosing && e.name !== 'svg' && !e.ancestors.includes('svg'))
        )
      )
        continue
      ctx.report(el, 'This icon button has no name; add aria-label with the action.')
    }
  }
}
