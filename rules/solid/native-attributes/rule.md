---
id: solid/native-attributes
title: "Solid JSX uses the names of HTML: class, for and tabindex, not className, htmlFor and tabIndex."
severity: moderate
check: static
applies:
  - jsx
stack:
  - solid
skill: fe-solid
since: 1.0.0
sources:
  - title: Solid, Styling and assets
    url: https://docs.solidjs.com/building-apps/styling-and-assets
  - title: Solid, Migrating to 2.0
    url: https://github.com/solidjs/solid/blob/main/documentation/solid-2.0/MIGRATION.md
---

## Why

Solid writes attributes as they stand. `className` and `htmlFor` are React's names: version 2 no longer maps them, so the element has no class and the label names no field, without an error.

## Fix

Write `class`, `for`, `tabindex`, `readonly`, `maxlength`. Event handlers keep their camel case: `onClick`.

## Examples

```jsx
// bad
<label className="label" htmlFor="email">Email</label>
// good
<label class="label" for="email">Email</label>
```
