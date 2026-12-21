/*
 * html/invoker-target: reports popovertarget on an element that is not a button or an input, commandfor on one that
 * is not a button, command without commandfor and the reverse, and a command that is neither built in nor prefixed
 * with "--". When the target is in the same file under a fixed id, reports a popover command on an element without
 * popover and a dialog command on anything but <dialog>; in a whole HTML document it also reports an id that no
 * element has. Components, spreads and bound values are skipped.
 */
import { isDocument, literal } from '../../../engine/helpers.mjs'

const POPOVER = ['show-popover', 'hide-popover', 'toggle-popover']
const DIALOG = ['show-modal', 'close', 'request-close']

export default {
  check(ctx) {
    const all = ctx.elements()
    const users = all.filter((el) => !el.component && ['popovertarget', 'commandfor', 'command'].some((a) => el.attrs.has(a)))
    if (!users.length) return
    const ids = new Map()
    let unknownIds = !isDocument(ctx)
    for (const el of all) {
      const a = el.attrs.get('id')
      if (!a) continue
      const id = literal(a)
      if (id === null || /[{}$<%]/.test(id)) unknownIds = true
      else ids.set(id, el)
    }
    for (const el of users) {
      const has = (n) => el.attrs.has(n)
      if (has('popovertarget') && !['button', 'input'].includes(el.name)) {
        ctx.report(el, `popovertarget does nothing on <${el.name}>; use <button type="button">.`)
        continue
      }
      if (has('commandfor') && el.name !== 'button') {
        ctx.report(el, `commandfor does nothing on <${el.name}>; use <button type="button">.`)
        continue
      }
      if (el.name !== 'button' && el.name !== 'input') continue
      const command = literal(el.attrs.get('command'))?.trim().toLowerCase()
      if (!el.spread && has('commandfor') !== has('command')) {
        ctx.report(
          el,
          has('command') ? 'command needs a commandfor with the id of its target.' : 'commandfor needs a command, for example show-modal or toggle-popover.'
        )
        continue
      }
      if (command && !/[{}$<%]/.test(command) && !command.startsWith('--') && ![...POPOVER, ...DIALOG].includes(command)) {
        ctx.report(el, `"${command}" is not a command; use ${[...DIALOG, ...POPOVER].join(', ')} or your own name that starts with "--".`)
        continue
      }
      const name = has('popovertarget') ? 'popovertarget' : 'commandfor'
      const ref = literal(el.attrs.get(name))
      if (!ref || /[{}$<%]/.test(ref)) continue
      const target = ids.get(ref)
      if (!target) {
        if (!unknownIds) ctx.report(el, `${name}="${ref}" points to no element; the id is missing or misspelled.`)
        continue
      }
      if (target.component || target.spread) continue
      if ((name === 'popovertarget' || POPOVER.includes(command)) && !target.attrs.has('popover'))
        ctx.report(el, `#${ref} has no popover attribute, so this button cannot open it.`)
      else if (DIALOG.includes(command) && name === 'commandfor' && target.name !== 'dialog')
        ctx.report(el, `${command} works only on <dialog>, and #${ref} is <${target.name}>.`)
    }
  }
}
