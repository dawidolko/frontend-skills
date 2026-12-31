/*
 * ui/primevue-old-names: reports an import of a PrimeVue component or theme package under the name it had before version 4, with the
 * present name.
 */
const NAMES = {
  calendar: 'primevue/datepicker',
  dropdown: 'primevue/select',
  chips: 'primevue/inputtags',
  inputswitch: 'primevue/toggleswitch',
  overlaypanel: 'primevue/popover',
  tabview: 'primevue/tabs',
  tabmenu: 'primevue/tabs',
  inlinemessage: 'primevue/message',
  badgedirective: 'primevue/overlaybadge'
}
const IMPORT = /\bfrom\s*['"](?:primevue\/([a-z]+)|(@primevue\/themes|primevue\/themes|primevue\/resources)(?:\/[^'"]*)?)['"]/g

export default {
  check(ctx) {
    for (const m of ctx.text.matchAll(IMPORT)) {
      const old = m[2] || (Object.hasOwn(NAMES, m[1]) ? `primevue/${m[1]}` : null)
      if (old) ctx.report(ctx.lineOf(m.index), `${old} is an old name; import ${m[2] ? '@primeuix/themes' : NAMES[m[1]]}.`)
    }
  }
}
