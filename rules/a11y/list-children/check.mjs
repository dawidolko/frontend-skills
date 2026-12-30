/*
 * a11y/list-children: reports a native element placed directly in a <ul>, <ol> or <dl> that the list may not
 * contain. Components, custom elements, slots, <template> and <script> are allowed or unknown, and a list with
 * another role is not a list, so all of these are skipped.
 */
const ITEMS = { ul: ['li'], ol: ['li'], menu: ['li'], dl: ['dt', 'dd', 'div'] }
const ANYWHERE = new Set(['script', 'template', 'slot', 'ng-container', 'ng-content', 'ng-template', 'for', 'show', 'transition-group'])

export default {
  check(ctx) {
    for (const el of ctx.elements()) {
      const list = el.parent
      if (el.component || !list || list.component || !Object.hasOwn(ITEMS, list.name) || /[-:]/.test(el.name)) continue
      if (ITEMS[list.name].includes(el.name) || ANYWHERE.has(el.name)) continue
      const role = list.attrs.get('role')
      if (list.spread || (role && role.value !== 'list')) continue
      ctx.report(el, `<${el.name}> is a direct child of <${list.name}>, which may hold only ${ITEMS[list.name].map((n) => `<${n}>`).join(', ')}.`)
    }
  }
}
