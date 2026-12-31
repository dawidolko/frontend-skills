/*
 * ui/field-label-part: reports a field root imported from react-aria-components or Ark UI that holds only known parts,
 * none of them a label, and has no aria-label or aria-labelledby. Content with children from outside, or with a component of the
 * project, is skipped, because the label may come from there.
 */
import { inner, insideOf, mayHave } from '../../../engine/helpers.mjs'

const ARIA = new Set([
  'TextField',
  'NumberField',
  'SearchField',
  'Select',
  'ComboBox',
  'DateField',
  'TimeField',
  'DatePicker',
  'DateRangePicker',
  'RadioGroup',
  'CheckboxGroup',
  'Slider',
  'TagGroup',
  'ColorField'
])
const ARK = new Set(['Field', 'Select', 'Combobox', 'NumberInput', 'DatePicker', 'RadioGroup', 'Slider', 'TagsInput', 'PinInput', 'FileUpload', 'Listbox'])
const PARTS =
  /^(?:Input|TextArea|Button|Group|Popover|ListBox|ListBoxItem|ListBoxSection|SelectValue|FieldError|Text|DateInput|DateSegment|Dialog|Calendar\w*|RangeCalendar|Heading|Radio|Checkbox|Slider(?:Track|Thumb|Output)|TagList|Tag|Portal|[A-Z]\w*Icon|Icon)$/
const FROM = /\bimport\s*(?:type\s*)?\{([^{}]*)\}\s*from\s*['"](react-aria-components(?:\/[\w-]+)?|@ark-ui\/[\w-]+(?:\/[\w-]+)?)['"]/g

export default {
  check(ctx) {
    const aria = new Set()
    const ark = new Set()
    for (const m of ctx.text.matchAll(FROM))
      for (const part of m[1].split(',')) {
        const name = part.trim()
        if (m[2].startsWith('@ark-ui') ? ARK.has(name) : ARIA.has(name)) (m[2].startsWith('@ark-ui') ? ark : aria).add(name)
      }
    if (!aria.size && !ark.size) return
    const all = ctx.elements()
    for (const el of all) {
      if (!el.component) continue
      const family = /^(\w+)\.Root$/.exec(el.rawName)?.[1]
      if (!(aria.has(el.rawName) || ark.has(family)) || ['aria-label', 'aria-labelledby'].some((n) => mayHave(el, n))) continue
      const source = inner(ctx, el)
      if (!source || /\{\s*(?:props\.)?children\s*\}/.test(source)) continue
      const parts = all.filter((e) => insideOf(e, el))
      if (parts.some((e) => /label$/i.test(e.rawName) || (e.component && !PARTS.test(e.rawName) && !(family && e.rawName.startsWith(`${family}.`))))) continue
      ctx.report(el, `<${el.rawName}> has no label part, so a screen reader announces a field without a name.`)
    }
  }
}
