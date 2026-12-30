---
id: ui/base-ui-render
title: Base UI parts are composed with the render prop; asChild does nothing there.
severity: serious
check: static
applies:
  - jsx
stack:
  - base-ui
  - shadcn
skill: fe-component-libraries
since: 1.0.0
sources:
  - title: Base UI, Composition
    url: https://base-ui.com/react/handbook/composition
  - title: shadcn/ui, documentation
    url: https://ui.shadcn.com/docs
---

## Why

Base UI has no `asChild`. The attribute lands on the DOM element, the part renders its own `<button>`, and the child becomes a button inside a button. The mistake is common, because most examples on the web were written for Radix.

## Fix

Pass the element to `render` and leave its content as children of the part: `<Dialog.Trigger render={<Button />}>Edit</Dialog.Trigger>`. A custom component must forward the ref and spread the props it receives.

## Examples

```jsx
// bad
<Dialog.Trigger asChild><Button>Edit</Button></Dialog.Trigger>
// good
<Dialog.Trigger render={<Button />}>Edit</Dialog.Trigger>
```
