/*
 * email/style-in-head: in an email reports a style element outside the head, and the one that takes the sum of all
 * of them over the limit of Gmail.
 */
import { inner } from '../../../engine/helpers.mjs'
import { isEmail } from '../mail.mjs'

const LIMIT = 16384

export default {
  check(ctx) {
    if (!isEmail(ctx)) return
    let sum = 0
    for (const el of ctx.elements('style')) {
      if (!el.ancestors.includes('head')) ctx.report(el, 'Gmail reads <style> only from the head.')
      const before = sum
      sum += (inner(ctx, el) || '').length
      if (sum > LIMIT && before <= LIMIT) ctx.report(el, `The styles are ${sum} characters; Gmail drops this block and the ones after it above ${LIMIT}.`)
    }
  }
}
