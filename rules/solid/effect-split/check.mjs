/*
 * solid/effect-split: reports createEffect() with one argument in a project on Solid 2. The version comes from the
 * project profile; without one, a file that imports @solidjs/web counts as version 2.
 */
import { closing, findInCode, splitArgs } from '../../js/source.mjs'
import { solidMajor } from '../solid.mjs'

export default {
  check(ctx) {
    if (solidMajor(ctx) < 2) return
    if (!/\bcreateEffect\b[^;]*from\s*["']solid-js["']/.test(ctx.text)) return
    for (const { match, index, code } of findInCode(ctx, /(?<![\w$.])createEffect\s*\(/g)) {
      const open = match.index + match[0].length - 1
      const end = closing(code, open)
      if (end !== -1 && splitArgs(code, open, end).length === 1)
        ctx.report(ctx.lineOf(index), 'createEffect needs two functions in Solid 2: one that reads the signals and one that acts on the value.')
    }
  }
}
