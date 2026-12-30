/*
 * solid/native-attributes: reports className and htmlFor on native elements, and in a project on Solid 2 also the
 * other React spellings of HTML attributes, such as tabIndex and readOnly.
 */
import { isSolid, solidMajor } from '../solid.mjs'

const ALWAYS = { className: 'class', htmlFor: 'for' }
const SECOND = new Set([
  'tabIndex',
  'readOnly',
  'maxLength',
  'minLength',
  'autoFocus',
  'autoComplete',
  'colSpan',
  'rowSpan',
  'srcSet',
  'crossOrigin',
  'contentEditable',
  'inputMode',
  'spellCheck'
])

export default {
  fix: 'edit',
  check(ctx) {
    if (!isSolid(ctx)) return
    const two = solidMajor(ctx) >= 2
    for (const el of ctx.elements()) {
      if (el.component) continue
      for (const a of el.attrs.values()) {
        const name = ALWAYS[a.raw] || (two && SECOND.has(a.raw) ? a.raw.toLowerCase() : null)
        if (name)
          ctx.report(a, `${a.raw} is React's name; Solid uses the HTML attribute ${name}.`, {
            edits: [{ start: a.start, end: a.start + a.raw.length, text: name }]
          })
      }
    }
  }
}
