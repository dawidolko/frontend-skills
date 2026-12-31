---
id: ui/as-child-single
title: A part with asChild has exactly one element as its child.
severity: serious
check: static
applies:
  - jsx
stack:
  - radix
  - shadcn
  - ark-ui
skill: fe-component-libraries
since: 1.0.0
sources:
  - title: Ark UI, Composition
    url: https://ark-ui.com/docs/guides/composition
  - title: Radix Primitives, Composition
    url: https://www.radix-ui.com/primitives/docs/guides/composition
  - title: Radix Primitives, Slot
    url: https://www.radix-ui.com/primitives/docs/utilities/slot
---

## Why

`asChild` hands the props, the ref and the ARIA attributes to the only child. With two children or a bare string there is nothing to hand them to, and React throws "React.Children.only expected to receive a single React element child".

## Fix

Wrap the content in one element, usually a `<button type="button">` or a link, and put icon and text inside it. The element must accept a ref and spread its props.

## Examples

```jsx
// bad
<Dialog.Trigger asChild><PlusIcon /> Add address</Dialog.Trigger>
// good
<Dialog.Trigger asChild><button type="button"><PlusIcon aria-hidden /> Add address</button></Dialog.Trigger>
```
