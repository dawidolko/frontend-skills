---
id: a11y/justified-text
title: Body text is aligned to the start, not justified.
severity: minor
check: static
applies:
  - css
  - scss
  - less
  - html
  - vue
  - svelte
  - astro
wcag:
  - 1.4.8
level: AAA
skill: fe-typography
since: 1.0.0
sources:
  - title: WCAG 2.2, Understanding SC 1.4.8 Visual Presentation
    url: https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html
  - title: MDN, text-align
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-align
---

## Why

Browsers stretch the spaces between words to reach both edges, which opens rivers of white through narrow columns. People with dyslexia lose the line, and on a phone a line may hold two words.

## Fix

Use `text-align: start`. If a printed layout really needs justified text, do it inside `@media print` together with `hyphens: auto` and a correct `lang`.

## Examples

```css
/* bad */
.article p { text-align: justify; }
/* good */
.article p { text-align: start; }
```
