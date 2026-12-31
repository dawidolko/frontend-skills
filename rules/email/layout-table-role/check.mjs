/*
 * email/layout-table-role: in an email reports a table without a role and without header cells of its own, which is a
 * table for layout. A table inside another one does not lend it its header cells.
 */
import { mayHave } from '../../../engine/helpers.mjs'
import { isEmail } from '../mail.mjs'

export default {
  check(ctx) {
    if (!isEmail(ctx)) return
    const heads = new Set()
    for (const th of ctx.elements(['th', 'caption'])) {
      let p = th.parent
      while (p && p.name !== 'table') p = p.parent
      if (p) heads.add(p)
    }
    for (const el of ctx.elements('table'))
      if (!mayHave(el, 'role') && !heads.has(el)) ctx.report(el, 'This table makes the layout; add role="presentation", or header cells when it holds data.')
  }
}
