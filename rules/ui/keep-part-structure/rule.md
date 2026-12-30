---
id: ui/keep-part-structure
title: Wrappers around library parts pass on the ref, all props and the state attributes.
severity: serious
check: manual
applies:
  - jsx
  - vue
  - svelte
stack:
  - base-ui
  - radix
  - shadcn
  - bits-ui
  - reka-ui
  - kobalte
skill: fe-component-libraries
since: 1.0.0
sources:
  - title: Radix Primitives, Composition
    url: https://www.radix-ui.com/primitives/docs/guides/composition
  - title: Reka UI, Composition
    url: https://reka-ui.com/docs/guides/composition
---

## Why

The library reaches your element through its ref and through props such as `aria-expanded`, `data-state` and `onKeyDown`. A wrapper that takes only `children` and `onClick` cuts them off, and the control works with a mouse but not with a keyboard.

## Fix

Spread the rest of the props on the DOM element, set your own first so that the library can add to them, and pass the ref on. Style the open and highlighted states from the data attributes, not from a second state variable.

## Examples

```jsx
// bad
const MyButton = ({ children, onClick }) => <button onClick={onClick}>{children}</button>
// good
const MyButton = ({ className, ...props }) => <button type="button" className={cn('btn', className)} {...props} />
```
