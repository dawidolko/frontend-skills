---
id: design/line-height
title: Body text has a line height of about 1.5; tight values are for headings.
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
skill: fe-typography
since: 1.0.0
sources:
  - title: MDN, line-height (accessibility)
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/line-height
  - title: U.S. Web Design System, Typography, line height
    url: https://designsystem.digital.gov/components/typography/
---

## Why

With lines close together the eye lands on the same line again or skips one, most of all in wide columns and for people with dyslexia or low vision. A value set on `body` is inherited by every paragraph of the site.

## Fix

Set `line-height: 1.5` on `body` and a smaller value (1.1 to 1.25) on large headings. The wider the column, the more space the lines need.

## Examples

```css
/* bad */
body { line-height: 1.2; }
/* good */
body { line-height: 1.5; }
h1 { line-height: 1.1; }
```
