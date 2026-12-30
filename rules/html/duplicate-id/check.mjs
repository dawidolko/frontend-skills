/*
 * html/duplicate-id: reports the second and later elements with the same static id in one HTML file. Files with
 * server template syntax are skipped, because only one branch may reach the page, and so is <template> content.
 */
import { staticValue } from '../../../engine/helpers.mjs'

export default {
  check(ctx) {
    if (/\{%|<\?(?:php|=)|<%|\{\{/.test(ctx.text)) return
    const seen = new Map()
    for (const el of ctx.elements()) {
      const id = staticValue(el, 'id')?.trim()
      if (!id || el.ancestors.includes('template')) continue
      if (seen.has(id)) ctx.report(el.attrs.get('id'), `id="${id}" is already used on line ${seen.get(id)}; labels and links reach only the first.`)
      else seen.set(id, el.line)
    }
  }
}
