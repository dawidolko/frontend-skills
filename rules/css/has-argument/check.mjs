/*
 * css/has-argument: reports a selector whose :has() argument contains another :has() or a pseudo-element (with two
 * colons, or one of the four old one-colon names). Deep selectors that a framework compiles away (::v-deep,
 * ::ng-deep, :deep()) are skipped.
 * args: The arguments of every :has( ) in a selector.
 */
const PSEUDO = /::[a-z-]+|(?<!:):(?:before|after|first-line|first-letter)\b/i

function* args(selector) {
  for (const m of selector.matchAll(/:has\(/gi)) {
    let depth = 1
    let i = m.index + m[0].length
    const start = i
    for (; i < selector.length && depth; i++) depth += selector[i] === '(' ? 1 : selector[i] === ')' ? -1 : 0
    yield selector.slice(start, i - 1)
  }
}

export default {
  check(ctx) {
    for (const b of ctx.css()) {
      if (b.atRule || !/:has\(/i.test(b.prelude) || /::(?:v|ng)-deep/.test(b.prelude)) continue
      for (const arg of args(b.prelude)) {
        const pseudo = PSEUDO.exec(arg.replace(/\[[^\]]*\]/g, ''))
        if (/:has\(/i.test(arg))
          ctx.report(b.line, `"${b.prelude}": :has() inside :has() is invalid, so the browser drops this rule; write one :has() or chain two.`)
        else if (pseudo) ctx.report(b.line, `"${b.prelude}": ${pseudo[0]} is not allowed inside :has(), so the browser drops this rule.`)
        else continue
        break
      }
    }
  }
}
