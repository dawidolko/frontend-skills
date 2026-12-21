---
id: css/discrete-transition
title: A transition of display, overlay or content-visibility says allow-discrete, or the element vanishes before its exit animation.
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
skill: fe-popovers
since: 0.2.0
sources:
  - title: MDN, transition-behavior
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transition-behavior
  - title: W3C, CSS Transitions Level 2, transition-behavior
    url: https://www.w3.org/TR/css-transitions-2/#transition-behavior-property
---

## Why

`display` cannot be interpolated, so by default a browser never starts a transition for it. `transition: opacity 0.2s, display 0.2s` therefore fades nothing on close: `display: none` applies at once and the element is gone before the opacity moves.

## Fix

Add the keyword to that part of the list: `display 0.2s allow-discrete`, or set `transition-behavior: allow-discrete`. For a dialog or a popover transition `overlay` the same way, so it stays in the top layer while it fades. Browsers without support ignore the declaration, so write the plain transition first.

## Examples

```css
/* bad */
.menu { transition: opacity 0.2s, display 0.2s; }
/* good */
.menu { transition: opacity 0.2s, display 0.2s allow-discrete, overlay 0.2s allow-discrete; }
```
