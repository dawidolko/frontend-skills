/*
 * a11y/nested-interactive: reports a native control (button, a link with an href, input, select, textarea, summary)
 * that sits inside a native <button> or <a href>. Hidden inputs, controls rendered by components and content inside
 * a <template> are left alone.
 */
const outer = (el) => !el.component && (el.name === 'button' || (el.name === 'a' && el.attrs.has('href')))
const INNER = new Set(['button', 'input', 'select', 'textarea', 'summary'])

export default {
  check(ctx) {
    for (const el of ctx.elements()) {
      if (el.component || !(INNER.has(el.name) || outer(el))) continue
      if (el.name === 'input' && el.attrs.get('type')?.value.toLowerCase() === 'hidden') continue
      for (let p = el.parent; p; p = p.parent) {
        if (p.component || p.name === 'template') break
        if (!outer(p)) continue
        ctx.report(el, `<${el.name}> inside <${p.name}> (line ${p.line}) cannot be used on its own; place the two controls side by side.`)
        break
      }
    }
  }
}
