/*
 * js/no-native-dialogs: reports calls of the global alert(), confirm() and prompt(), alone or on window. A file that
 * declares, imports or receives a name of its own is left alone for that name, and so are method calls on other
 * objects.
 */
import { findInCode } from '../source.mjs'

const INSTEAD = { alert: 'a status message on the page', confirm: 'a <dialog> with named buttons', prompt: 'a form in a <dialog>' }

export default {
  check(ctx) {
    for (const { match, index, code } of findInCode(ctx, /(?<![\w$.])(?:(?:window|globalThis|self)\s*\.\s*)?(alert|confirm|prompt)\s*\(/g)) {
      const name = match[1]
      const own = new RegExp(`(?:\\b(?:function|const|let|var|import)\\s+|[{,(]\\s*)${name}\\b(?!\\s*\\()|\\bfunction\\s+${name}\\b`)
      if (match[0].startsWith(name) && own.test(code)) continue
      if (
        /(?:function|async|get|set)\s+$/.test(code.slice(0, match.index)) ||
        /^[^()]*(?:\([^()]*\)[^()]*)*\)\s*\{/.test(code.slice(match.index + match[0].length))
      )
        continue
      ctx.report(ctx.lineOf(index), `${name}() blocks the page and cannot be styled or translated; use ${INSTEAD[name]}.`)
    }
  }
}
