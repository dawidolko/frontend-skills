---
id: ux/search-suggestions
title: Suggestions complete the query, follow the last keystroke and never take over the Enter key.
severity: moderate
check: manual
applies:
  - html
  - angular
  - vue
  - svelte
  - astro
  - jsx
wcag:
  - 4.1.2
level: A
skill: fe-search-ux
since: 1.0.0
sources:
  - title: ARIA Authoring Practices Guide, Combobox pattern
    url: https://www.w3.org/WAI/ARIA/apg/patterns/combobox/
  - title: MDN, AbortController
    url: https://developer.mozilla.org/en-US/docs/Web/API/AbortController
---

## Why

Answers arrive out of order: the list for "te" replaces the list for "tent". A first suggestion that is selected by itself sends people to a page they did not ask for when they press Enter.

## Fix

Wait about 200 ms after the last key, cancel the previous request, and ignore an answer to an older query. Select nothing until the person presses an arrow key; Enter searches for the typed text. Mark the part that was not typed, limit the list to about eight, and announce how many there are.

## Examples

```js
let controller
input.addEventListener('input', debounce(async () => {
  controller?.abort()
  controller = new AbortController()
  const res = await fetch(`/suggest?q=${encodeURIComponent(input.value)}`, { signal: controller.signal })
  if (res.ok) show(await res.json())
}, 200))
```
