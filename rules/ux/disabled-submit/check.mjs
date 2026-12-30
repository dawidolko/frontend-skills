/*
 * ux/disabled-submit: reports a submit button whose disabled state is bound to the validity of the form (!isValid,
 * !formState.isValid, form.invalid, $invalid). Buttons that are disabled while a request runs, or for another
 * reason, are not reported.
 */
import { literal } from '../../../engine/helpers.mjs'

const INVALID = /!\s*\(?\s*[\w.$?]*\b(?:is_?)?(?:form_?)?valid\b|(?:\.|\b)\$?(?:is|form)?invalid\b/i

export default {
  check(ctx) {
    for (const el of ctx.elements()) {
      if (!(el.name === 'button' || el.name === 'input' || (el.component && /button$/i.test(el.rawName)))) continue
      const type = literal(el.attrs.get('type'))
      const submits = type === 'submit' || (el.name === 'button' && !el.attrs.has('type') && el.ancestors.includes('form'))
      const disabled = el.attrs.get('disabled')
      if (submits && disabled?.dynamic && INVALID.test(disabled.value))
        ctx.report(disabled, 'A submit button that is disabled until the form is valid never says what is missing; keep it enabled and show the errors.')
    }
  }
}
