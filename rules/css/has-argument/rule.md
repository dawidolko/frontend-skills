---
id: css/has-argument
title: Never put another :has() or a pseudo-element inside :has(); the browser drops the whole rule.
severity: moderate
check: static
applies:
  - css
  - scss
  - less
  - html
  - vue
  - svelte
  - astro
skill: fe-css-modern
since: 0.2.0
sources:
  - title: W3C, Selectors Level 4, the relational pseudo-class :has()
    url: https://www.w3.org/TR/selectors-4/#relational
  - title: MDN, :has()
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:has
---

## Why

`:has()` is Baseline widely available, so it is easy to write one that is not valid: `:has(:has(…))` and `:has(::before)` are excluded by the specification. An invalid selector takes the whole rule with it, including the other selectors in the same list.

## Fix

Flatten a nested `:has()` into one argument: `.card:has(.media img)` instead of `.card:has(.media:has(img))` when that says the same, or chain two: `.card:has(.media):has(img)`. Style a pseudo-element from outside: `.card:has(.icon)::before`.

## Examples

```css
/* bad */
.card:has(.media:has(img)) { display: grid; }
.link:has(::after) { padding-inline-end: 1.5rem; }
/* good */
.card:has(.media img) { display: grid; }
.link:has(.icon)::after { content: none; }
```
