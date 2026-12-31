/*
 * ui/dialog-title: reports a DialogContent, AlertDialogContent, SheetContent, DrawerContent, DialogPanel, Dialog.Content
 * or Dialog.Popup that holds no part ending in "Title" and has no aria-label or aria-labelledby. It stays silent when
 * the content is decided at run time or holds a component of the project whose name does not say that it is
 * something else, because the title may be inside.
 */
import { inner, insideOf, mayHave } from '../../../engine/helpers.mjs'

const CONTENT = /^(?:(?:Alert)?Dialog|Sheet|Drawer)(?:\.)?(?:Content|Popup)$|^DialogPanel$/
const NO_TITLE_INSIDE =
  /^(?:Alert)?Dialog|^(?:Sheet|Drawer|Field|Fieldset)|(?:Icon|Button|Input|Label|Image|Link|Form|Separator|Spinner|Textarea|Checkbox|Close)$/

export default {
  check(ctx) {
    const all = ctx.elements()
    for (const el of all) {
      if (!el.component || !CONTENT.test(el.rawName) || ['aria-label', 'aria-labelledby', 'aschild', 'render'].some((a) => mayHave(el, a))) continue
      const source = inner(ctx, el)
      if (!source || /\{\s*(?:props\.)?children\s*\}|\{@render|<slot\b/.test(source)) continue
      const parts = all.filter((e) => e.component && insideOf(e, el))
      if (parts.some((e) => /Title$/.test(e.rawName) || !NO_TITLE_INSIDE.test(e.rawName))) continue
      ctx.report(el, `This <${el.rawName}> has no title part, so a screen reader announces a dialog without a name.`)
    }
  }
}
