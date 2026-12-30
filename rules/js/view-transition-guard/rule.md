---
id: js/view-transition-guard
title: A view transition is an extra; the update runs in browsers without document.startViewTransition too.
severity: moderate
check: static
applies:
  - jsx
  - html
  - vue
  - svelte
  - astro
skill: fe-motion
since: 1.0.0
sources:
  - title: MDN, Document startViewTransition()
    url: https://developer.mozilla.org/en-US/docs/Web/API/Document/startViewTransition
  - title: web.dev, Baseline
    url: https://web.dev/baseline
---

## Why

The method reached all main engines only in October 2025. In an older browser the call throws a TypeError and the update inside it never happens, so the page stops working for the sake of an effect.

## Fix

Test for the method and run the update directly without it. A small helper keeps the test in one place.

## Examples

```js
// bad
document.startViewTransition(() => render(next))
// good
if (document.startViewTransition) document.startViewTransition(() => render(next))
else render(next)
```
