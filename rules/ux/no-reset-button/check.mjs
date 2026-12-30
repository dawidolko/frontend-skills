/*
 * ux/no-reset-button: reports a <button type="reset"> or <input type="reset"> unless its label says what it clears
 * (filters, search, selection), which is a different action.
 */
import { literal, staticText } from '../../../engine/helpers.mjs'

const NARROW = /filter|search|selection|filtr|szukan|wyszukiw/i

export default {
  check(ctx) {
    for (const el of ctx.elements(['button', 'input'])) {
      if ((literal(el.attrs.get('type')) || '').toLowerCase() !== 'reset') continue
      const label = [literal(el.attrs.get('value')), literal(el.attrs.get('aria-label')), el.name === 'button' ? (staticText(ctx, el) ?? 'filters?') : ''].join(
        ' '
      )
      if (!NARROW.test(label)) ctx.report(el, 'A reset button throws away everything the person typed; remove it.')
    }
  }
}
