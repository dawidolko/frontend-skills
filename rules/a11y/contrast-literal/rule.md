---
id: a11y/contrast-literal
title: Text and background colours that one rule sets together reach 4.5:1, or 3:1 for large text.
severity: serious
check: static
applies:
  - css
  - scss
  - less
  - html
  - vue
  - svelte
  - astro
  - angular
wcag:
  - 1.4.3
level: AA
axe:
  - color-contrast
skill: fe-color-system
since: 1.0.0
sources:
  - title: WCAG 2.2, Understanding SC 1.4.3 Contrast (Minimum)
    url: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
  - title: WCAG 2.2, relative luminance
    url: https://www.w3.org/TR/WCAG22/#dfn-relative-luminance
---

## Why

Pale grey on white and white on a bright brand colour are the most common contrast failures, and both are visible in the source: the pair is written in one rule. People with low vision, an old screen or sunlight on the phone cannot read the text.

## Fix

Change the lightness of one of the two colours until the pair passes; `frontend-skills contrast <text> <background>` prints the ratio and the nearest colour of the same hue that does. Fix the token when the colour comes from one, so every use is fixed at once.

## Examples

```css
/* bad: 2.85:1 */
.badge { color: #999; background: #fff; }
/* good: 4.54:1 */
.badge { color: #767676; background: #fff; }
```
