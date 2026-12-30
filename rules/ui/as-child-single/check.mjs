/*
 * ui/as-child-single: reports a component with the asChild attribute whose content holds two or more elements, or
 * text outside its element. Content with an expression is decided at run time and is skipped, and so is
 * asChild={false}.
 */
import { childrenOf, inner } from '../../../engine/helpers.mjs'

export default {
  check(ctx) {
    for (const el of ctx.elements()) {
      const as = el.attrs.get('aschild')
      if (!el.component || !as || (as.dynamic && as.value !== 'true')) continue
      const source = inner(ctx, el)
      if (source === null) continue
      const children = childrenOf(ctx, el).filter((c) => c.index >= el.contentStart)
      let rest = source
      for (const c of [...children].reverse()) {
        const end = (c.end ?? ctx.text.indexOf('/>', c.index) + 2) - el.contentStart
        rest = rest.slice(0, c.index - el.contentStart) + rest.slice(end)
      }
      if (/[{}]/.test(rest)) continue
      if (children.length > 1) ctx.report(el, `<${el.rawName} asChild> has ${children.length} children and accepts one; wrap them in a single element.`)
      else if (rest.trim()) ctx.report(el, `<${el.rawName} asChild> has text beside its child; put the text inside one element.`)
    }
  }
}
