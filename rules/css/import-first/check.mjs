/*
 * css/import-first: reports an @import at the top level of a plain .css file that comes after a rule or after a
 * statement other than @charset, @layer or another @import. Comments and strings are blanked first.
 */
const blankOut = (s) => s.replace(/\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/g, (m) => m.replace(/[^\n]/g, ' '))
const ALLOWED = /^@(?:charset|import|layer)\b/i

export default {
  check(ctx) {
    const s = blankOut(ctx.text)
    let depth = 0
    let start = 0
    let blocked = false
    for (let i = 0; i < s.length; i++) {
      const c = s[i]
      if (c === '{') {
        depth++
        blocked = true
      } else if (c === '}') {
        depth = Math.max(0, depth - 1)
        start = i + 1
      } else if (c === ';' && depth === 0) {
        const statement = s.slice(start, i).trim()
        const at = start + s.slice(start, i).search(/\S/)
        if (/^@import\b/i.test(statement) && blocked)
          ctx.report(ctx.lineOf(at), 'The browser ignores an @import after other rules; move it to the top of the file.')
        else if (statement && !ALLOWED.test(statement)) blocked = true
        start = i + 1
      }
    }
  }
}
