/*
 * ui/library-icon-button-name: reports <v-btn icon="…"> and the <Button icon="…"> of PrimeVue without a name: no aria-label,
 * aria-labelledby, title, text or label, nothing bound with v-bind, and no text inside.
 */
import { inner, mayHave } from '../../../engine/helpers.mjs'

const NAMES = ['aria-label', 'aria-labelledby', 'title', 'text', 'label']

export default {
  check(ctx) {
    for (const el of ctx.elements()) {
      if (!/^(?:v-btn|VBtn|Button)$/.test(el.rawName) || !el.attrs.has('icon') || NAMES.some((n) => mayHave(el, n))) continue
      const text = (inner(ctx, el) || '').replace(/<(?:v-icon|VIcon)[^>]*>[^<]*<\/(?:v-icon|VIcon)>/g, '').trim()
      if (!text) ctx.report(el, 'This button shows only an icon; add aria-label with the action.')
    }
  }
}
