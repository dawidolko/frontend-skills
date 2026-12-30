---
id: ui/icon-button-label
title: A Button with an icon size has a name in aria-label or visually hidden text.
severity: serious
check: static
applies:
  - jsx
  - vue
  - svelte
stack:
  - shadcn
  - radix
  - base-ui
  - bits-ui
  - reka-ui
wcag:
  - 4.1.2
level: A
axe:
  - button-name
skill: fe-shadcn
since: 1.0.0
sources:
  - title: shadcn/ui, Button
    url: https://ui.shadcn.com/docs/components/button
  - title: WCAG 2.2, Understanding SC 4.1.2 Name, Role, Value
    url: https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html
---

## Why

`size="icon"` says that the button shows only an icon. Without a name a screen reader says "button", a voice control user cannot call it, and a row of five such buttons is a guess.

## Fix

Add `aria-label` with the action and its object ("Delete order 42"), or a `<span className="sr-only">`. A tooltip helps people who see, but it is not the name.

## Examples

```jsx
// bad
<Button size="icon"><Trash2 /></Button>
// good
<Button size="icon" aria-label="Delete order 42"><Trash2 aria-hidden /></Button>
```
