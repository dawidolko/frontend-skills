/*
 * email/absolute-urls: in an email reports an image or a link whose literal address has no scheme. Addresses with a
 * template placeholder or an expression, links to a place in the message, and data and cid pictures are skipped.
 */
import { literal } from '../../../engine/helpers.mjs'
import { isEmail } from '../mail.mjs'

const FULL = /^(?:[a-z][a-z0-9+.-]*:|#|\s*$)|\{|<%|%%|\*\||\[\[|\$/i

export default {
  check(ctx) {
    if (!isEmail(ctx)) return
    for (const el of ctx.elements()) {
      const name = el.component ? { Img: 'src', Link: 'href', Button: 'href' }[el.rawName] : { img: 'src', a: 'href' }[el.name]
      const value = name ? literal(el.attrs.get(name)) : null
      if (value !== null && !FULL.test(value)) ctx.report(el, 'This address has no https:// part, so it points nowhere in a mail client.')
    }
  }
}
