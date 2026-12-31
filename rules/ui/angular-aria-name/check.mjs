/*
 * ui/angular-aria-name: reports an element with a container directive of Angular Aria and no aria-label or
 * aria-labelledby. A listbox, tree or grid that is the popup of a combobox (ngComboboxWidget) is skipped.
 */
import { mayHave } from '../../../engine/helpers.mjs'

const CONTAINERS = { nglistbox: 'listbox', ngtoolbar: 'toolbar', ngtree: 'tree', nggrid: 'grid', ngtablist: 'tab list', ngmenubar: 'menu bar' }

export default {
  check(ctx) {
    for (const el of ctx.elements()) {
      const found = Object.keys(CONTAINERS).find((n) => el.attrs.has(n))
      if (!found || el.attrs.has('ngcomboboxwidget') || ['aria-label', 'aria-labelledby'].some((n) => mayHave(el, n))) continue
      ctx.report(el, `This ${CONTAINERS[found]} has no name; add aria-label or aria-labelledby.`)
    }
  }
}
