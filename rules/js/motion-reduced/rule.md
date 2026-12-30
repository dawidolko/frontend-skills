---
id: js/motion-reduced
title: Movement started from a script checks prefers-reduced-motion first.
severity: moderate
check: static
applies:
  - jsx
  - html
  - vue
  - svelte
  - astro
wcag:
  - 2.3.3
level: AAA
skill: fe-motion
since: 1.0.0
sources:
  - title: WCAG 2.2, technique SCR40
    url: https://www.w3.org/WAI/WCAG22/Techniques/client-side-script/SCR40
  - title: MDN, prefers-reduced-motion
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion
---

## Why

A `prefers-reduced-motion` block in the stylesheet does not reach `element.animate()` or a scroll with `behavior: 'smooth'`. Long smooth scrolling is one of the movements that make people with vestibular disorders ill.

## Fix

Read the preference once with `matchMedia('(prefers-reduced-motion: reduce)').matches` and pass `behavior: 'auto'` or skip the animation. For in-page links prefer `scroll-behavior: smooth` in CSS inside `@media (prefers-reduced-motion: no-preference)`.

## Examples

```js
// bad
target.scrollIntoView({ behavior: 'smooth' })
// good
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
target.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' })
```
