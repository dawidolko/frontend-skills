/*
 * solid/no-destructured-props: in a file with JSX, reports a component (a function with a capital letter) whose first
 * parameter is a destructuring pattern, and a `const { … } = props` line. Lower-case helpers are not components.
 */
import { findInCode } from '../../js/source.mjs'
import { isSolid } from '../solid.mjs'

const PARAM =
  /(?:\bfunction\s+[A-Z][\w$]*\s*(?:<[^>()]*>)?\s*\(\s*\{|\b(?:const|let)\s+[A-Z][\w$]*\s*(?::[^=\n]+)?=\s*(?:<[^>()]*>\s*)?\(\s*\{[^()]*\)\s*(?::[^=\n]+)?=>)/g

export default {
  check(ctx) {
    if (!ctx.elements().length || !isSolid(ctx)) return
    for (const { index } of findInCode(ctx, PARAM))
      ctx.report(ctx.lineOf(index), 'Destructured props are read once and never update; take props and read props.name in the JSX.')
    for (const { index } of findInCode(ctx, /\b(?:const|let)\s*\{[^}]*\}\s*=\s*props\b(?!\s*[.[(])/g))
      ctx.report(ctx.lineOf(index), 'This copies the props once; read props.name where the value is used.')
  }
}
