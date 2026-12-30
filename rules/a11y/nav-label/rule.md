---
id: a11y/nav-label
title: When a page has more than one nav element, each has its own name.
severity: moderate
check: static
applies:
  - html
  - astro
  - vue
  - svelte
  - angular
  - jsx
wcag:
  - 1.3.1
level: A
axe:
  - landmark-unique
skill: fe-navigation
since: 1.0.0
sources:
  - title: ARIA Authoring Practices Guide, Landmark regions, Navigation
    url: https://www.w3.org/WAI/ARIA/apg/patterns/landmarks/examples/navigation.html
  - title: WCAG 2.2, technique ARIA11
    url: https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA11
---

## Why

A screen reader lists the landmarks of a page. Two entries that both say "navigation" force the person to open each one to find the main menu.

## Fix

Give each `<nav>` a short `aria-label` ("Main", "Breadcrumb", "Footer") or point `aria-labelledby` at a visible heading. Leave out the word "navigation": the role already says it.

## Examples

```html
<!-- bad -->
<nav><a href="/">Home</a></nav>
<nav><a href="/">Home</a> / <a href="/shoes">Shoes</a></nav>
<!-- good -->
<nav aria-label="Main"><a href="/">Home</a></nav>
<nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/shoes">Shoes</a></nav>
```
