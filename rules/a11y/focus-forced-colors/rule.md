---
id: a11y/focus-forced-colors
title: A focus style made only of box-shadow keeps a transparent outline, so it survives forced colours.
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
wcag:
  - 2.4.7
level: AA
skill: fe-a11y-visual
since: 1.0.0
sources:
  - title: MDN, forced-colors (properties affected)
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/forced-colors
  - title: WCAG 2.2, Understanding SC 2.4.7 Focus Visible
    url: https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html
---

## Why

In Windows contrast themes the browser removes every `box-shadow`. A rule that sets `outline: none` and draws the ring with a shadow then shows no focus at all to the people who depend on it most.

## Fix

Replace `outline: none` with `outline: 2px solid transparent`: it is invisible normally and the browser paints it in a system colour in forced-colours mode. Or draw the ring with `outline` and `outline-offset`, which follow the border radius in current browsers.

## Examples

```css
/* bad */
.button:focus-visible { outline: none; box-shadow: 0 0 0 3px var(--ring); }
/* good */
.button:focus-visible { outline: 2px solid transparent; box-shadow: 0 0 0 3px var(--ring); }
```
