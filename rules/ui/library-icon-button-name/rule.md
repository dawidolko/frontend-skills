---
id: ui/library-icon-button-name
title: An icon button of Vuetify or PrimeVue has an aria-label.
severity: serious
check: static
applies:
  - vue
stack:
  - vuetify
  - primevue
wcag:
  - 4.1.2
level: A
skill: fe-vuetify
since: 1.1.0
sources:
  - title: Vuetify, Accessibility
    url: https://vuetifyjs.com/en/features/accessibility/
  - title: PrimeVue, Button
    url: https://primevue.dev/button
  - title: Understanding WCAG 4.1.2 Name, Role, Value
    url: https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html
---

## Why

`<v-btn icon="mdi-delete" />` draws a glyph and no text. A screen reader says "button", and a voice user has no word to say.

## Fix

Add `aria-label` with the action and its object. A tooltip is not a name: it shows on hover only.

## Examples

```html
<!-- bad -->
<v-btn icon="mdi-delete" @click="remove" />
<!-- good -->
<v-btn icon="mdi-delete" aria-label="Delete the invoice" @click="remove" />
```
