/*
 * html/valid-nesting: reports a block element inside a <p> that has its own closing tag, because the parser closes
 * the paragraph there. The search for the paragraph stops at the elements that open a new scope for the parser
 * (button, table cells, object, template) and at components. A paragraph without a closing tag is legal HTML that
 * ends at the block, so it is not reported.
 */
const BLOCKS = new Set(
  'address article aside blockquote details dialog div dl fieldset figure footer form h1 h2 h3 h4 h5 h6 header hr main menu nav ol p pre search section table ul'.split(
    ' '
  )
)
const SCOPE = new Set(['button', 'td', 'th', 'caption', 'object', 'template', 'svg', 'math'])

export default {
  check(ctx) {
    for (const el of ctx.elements()) {
      if (el.component || !BLOCKS.has(el.name)) continue
      for (let p = el.parent; p && !p.component && !SCOPE.has(p.name); p = p.parent)
        if (p.name === 'p' && p.end) {
          ctx.report(el, `<${el.name}> closes the <p> of line ${p.line}, so the browser builds another tree than the source shows; use a <div> outside.`)
          break
        }
    }
  }
}
