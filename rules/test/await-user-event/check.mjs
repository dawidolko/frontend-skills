/*
 * test/await-user-event: in files that import @testing-library/user-event, reports calls on userEvent or on the
 * result of userEvent.setup() that are neither awaited, returned, chained with then nor collected in a promise.
 */
import { findInCode } from '../../js/source.mjs'

const METHODS = 'click|dblClick|tripleClick|type|clear|keyboard|pointer|hover|unhover|tab|selectOptions|deselectOptions|upload|paste|copy|cut'

export default {
  check(ctx) {
    if (!/@testing-library\/user-event/.test(ctx.text)) return
    const names = new Set(['userEvent'])
    for (const { match } of findInCode(ctx, /\b(?:const|let)\s+([\w$]+)\s*=\s*userEvent\s*\.\s*setup\s*\(/g)) names.add(match[1])
    for (const { match } of findInCode(ctx, /\b(?:const|let)\s*\{([^}]*\buser\b[^}]*)\}\s*=\s*\w+\(/g))
      if (/\buser\b\s*(?:,|$)/.test(match[1].trim())) names.add('user')
    for (const { match, index, code } of findInCode(ctx, new RegExp(`(?<![\\w$.])(${[...names].join('|')})\\s*\\.\\s*(${METHODS})\\s*\\(`, 'g'))) {
      const before = code.slice(0, match.index).trimEnd()
      if (!/(?:^|[;{}])$/.test(before) && !/\n\s*$/.test(code.slice(0, match.index))) continue
      if (/(?:\b(?:await|return|void)|=>|[=(,[:?&|])$/.test(before)) continue
      ctx.report(ctx.lineOf(index), `${match[1]}.${match[2]}() returns a promise; await it, or the assertions run before the event.`)
    }
  }
}
