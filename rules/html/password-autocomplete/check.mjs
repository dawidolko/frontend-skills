/*
 * html/password-autocomplete: reports <input type="password"> without an autocomplete token that tells password
 * managers what to do (current-password on sign-in, new-password on sign-up and change), and reports
 * autocomplete="off" on it. Inputs with a spread or a bound autocomplete are skipped.
 */
import { attrName, insertAttr } from '../../../engine/fix.mjs'
import { staticValue } from '../../../engine/helpers.mjs'

const NEW = /new|confirm|repeat|again|verify|nowe|powt/i
const CURRENT = /current|old|existing|obecne|stare/i

function fixOf(ctx, el, ac) {
  const hint = ['name', 'id', 'placeholder'].map((a) => staticValue(el, a) || '').join(' ')
  const token = CURRENT.test(hint) ? 'current-password' : NEW.test(hint) ? 'new-password' : null
  const name = attrName(ctx, el, 'autocomplete')
  if (token && !ac && !el.attrs.has('autocomplete')) return { edits: [insertAttr(el, `${name}="${token}"`)] }
  return { suggest: `${name}="current-password" to sign in, ${name}="new-password" to sign up or change` }
}

export default {
  fix: 'edit',
  check(ctx) {
    for (const el of ctx.elements('input')) {
      if (el.spread || (staticValue(el, 'type') || '').toLowerCase() !== 'password' || el.attrs.get('autocomplete')?.dynamic) continue
      const ac = (staticValue(el, 'autocomplete') || '').toLowerCase().trim()
      if (/(^|\s)(current-password|new-password|one-time-code)$/.test(ac)) continue
      ctx.report(
        el,
        ac === 'off'
          ? 'autocomplete="off" on a password field fights password managers; use current-password (sign-in) or new-password (sign-up, change).'
          : 'The password field has no autocomplete token; add current-password (sign-in) or new-password (sign-up, change).',
        fixOf(ctx, el, ac)
      )
    }
  }
}
