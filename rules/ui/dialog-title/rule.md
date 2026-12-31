---
id: ui/dialog-title
title: The content of a library dialog has its Title part, visible or visually hidden.
severity: serious
check: static
applies:
  - jsx
  - vue
  - svelte
stack:
  - radix
  - shadcn
  - base-ui
  - bits-ui
  - reka-ui
  - kobalte
  - ark-ui
  - headlessui
skill: fe-component-libraries
since: 1.0.0
sources:
  - title: Radix Primitives, Dialog, Title
    url: https://www.radix-ui.com/primitives/docs/components/dialog#title
  - title: Base UI, Dialog
    url: https://base-ui.com/react/components/dialog
  - title: Ark UI, Dialog
    url: https://ark-ui.com/docs/components/dialog
  - title: Headless UI, Dialog
    url: https://headlessui.com/react/dialog
  - title: ARIA Authoring Practices Guide, Dialog (Modal) pattern
    url: https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/
---

## Why

The library connects the dialog to its title for you, but only when the title part exists. Without it a screen reader announces "dialog" and the person does not know what opened.

## Fix

Add the title part with the words of the action that opened the dialog. When the design has no headline, keep the part and hide it with the visually hidden utility of the library.

## Examples

```jsx
// bad
<DialogContent><AddressForm /></DialogContent>
// good
<DialogContent><DialogTitle>Add an address</DialogTitle><AddressForm /></DialogContent>
```
