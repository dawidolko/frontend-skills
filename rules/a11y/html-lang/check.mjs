/*
 * a11y/html-lang: reports an <html> element whose lang attribute is missing or empty. A bound value
 * (lang={locale}) is accepted, since its content is only known at run time.
 */
import { insertAttr, replaceAttr } from '../../../engine/fix.mjs'
import { attr, mayHave, staticValue } from '../../../engine/helpers.mjs'

function declared(ctx) {
  for (const el of ctx.elements('meta')) {
    const key = (staticValue(el, 'property') || staticValue(el, 'http-equiv') || '').toLowerCase()
    const value = (staticValue(el, 'content') || '').trim().replace('_', '-')
    if ((key === 'og:locale' || key === 'content-language') && /^[a-z]{2,3}(-[A-Za-z]{2})?$/.test(value)) return value.split('-')[0]
  }
  return null
}

function fixOf(ctx, el) {
  const lang = declared(ctx)
  const at = el.attrs.get('lang')
  const edit = (tag) => (at ? replaceAttr(at, `lang="${tag}"`) : insertAttr(el, `lang="${tag}"`))
  return lang ? { edits: [edit(lang)] } : { suggest: 'lang="…" with the language of the text, or run with --lang <tag>', withLang: (tag) => [edit(tag)] }
}

export default {
  fix: 'edit',
  check(ctx) {
    for (const el of ctx.elements('html')) {
      const lang = attr(el, 'lang')
      if (!mayHave(el, 'lang')) ctx.report(el, '<html> has no lang attribute.', fixOf(ctx, el))
      else if (lang && !lang.dynamic && lang.value.trim() === '') ctx.report(el, '<html lang=""> is empty.', fixOf(ctx, el))
    }
  }
}
