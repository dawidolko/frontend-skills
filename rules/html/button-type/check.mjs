/*
 * html/button-type: reports a <button> element with no type attribute. Elements with a spread are skipped.
 */
import { insertAttr } from '../../../engine/fix.mjs'
import { mayHave } from '../../../engine/helpers.mjs'

const ACTS = ['onclick', 'popovertarget', 'commandfor']

function fixOf(ctx, el) {
  const acts = ACTS.some((a) => el.attrs.has(a))
  if (el.ancestors.includes('form') || el.attrs.has('form'))
    return acts ? { suggest: 'type="button", or type="submit" if it sends the form' } : { edits: [insertAttr(el, { type: 'submit' })] }
  return acts || ctx.kind === 'html'
    ? { edits: [insertAttr(el, { type: 'button' })] }
    : { suggest: 'type="button", or type="submit" if a form around the component uses it' }
}

export default {
  fix: 'edit',
  check(ctx) {
    for (const el of ctx.elements('button')) if (!mayHave(el, 'type')) ctx.report(el, '<button> has no type; it submits its form by default.', fixOf(ctx, el))
  }
}
