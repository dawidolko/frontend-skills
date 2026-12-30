/*
 * design/placeholder-copy: reports the first "lorem ipsum" or "dolor sit amet" of a template or component. Stories,
 * tests and comments are skipped.
 */
export default {
  check(ctx) {
    if (/\.(?:stories|story|test|spec|cy)\.|(?:^|\/)(?:__tests__|__mocks__|e2e|cypress)\//.test(ctx.file)) return
    const text = ctx.text.replace(/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '))
    const at = text.search(/\blorem\s+ipsum\b|\bdolor\s+sit\s+amet\b/i)
    if (at !== -1) ctx.report(ctx.lineOf(at), 'Placeholder text; write the real words, or leave the block out until they exist.')
  }
}
