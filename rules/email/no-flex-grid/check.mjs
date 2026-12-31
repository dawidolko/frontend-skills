/*
 * email/no-flex-grid: in an email (see ../mail.mjs) reports flexbox, grid and positions other than relative, in style
 * attributes, in <style> and in the style objects of JSX. Rules inside a media query are skipped: they are the enhancement for
 * clients that read them.
 */
import { isEmail } from '../mail.mjs'

const VALUE = /^(?:inline-)?(?:flex|grid)$|^(?:absolute|fixed|sticky)$/
const INLINE = /(?:^|;)\s*(display|position)\s*:\s*([\w-]+)/gi
const OBJECT = /\b(display|position)\s*:\s*['"]([\w-]+)['"]/g

export default {
  check(ctx) {
    if (!isEmail(ctx)) return
    const tell = (at, prop, value) => ctx.report(at, `${prop}: ${value} is dropped by several mail clients; use a table or inline-block.`)
    for (const el of ctx.elements()) {
      const style = el.attrs.get('style')
      if (!style || style.dynamic) continue
      for (const m of style.value.matchAll(INLINE)) if (VALUE.test(m[2].toLowerCase())) tell(el, m[1].toLowerCase(), m[2])
    }
    for (const b of ctx.css())
      if (![...b.parents, b.prelude].some((p) => p.startsWith('@')))
        for (const d of b.decls) if ((d.prop === 'display' || d.prop === 'position') && VALUE.test(d.value)) tell(d.line, d.prop, d.value)
    if (ctx.kind === 'jsx') for (const m of ctx.text.matchAll(OBJECT)) if (VALUE.test(m[2])) tell(ctx.lineOf(m.index), m[1], m[2])
  }
}
