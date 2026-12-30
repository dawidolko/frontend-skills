---
id: css/color-scheme-dark
title: A site with a dark theme sets color-scheme, so form controls and scrollbars turn dark too.
severity: moderate
check: static
applies:
  - project
skill: fe-color-system
since: 1.0.0
sources:
  - title: MDN, color-scheme
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color-scheme
  - title: web.dev, Improved dark mode default styling with color-scheme
    url: https://web.dev/articles/color-scheme
---

## Why

The media query changes only what the author styled. Scrollbars, date pickers, selects, checkboxes and the canvas before the CSS arrives stay white, so a dark page flashes and shows bright patches.

## Fix

Set `color-scheme: light dark` on `:root` when the theme follows the system, or `color-scheme: dark` in the block of a theme that a person switches on.

## Examples

```css
/* bad */
@media (prefers-color-scheme: dark) { body { background: #111; color: #eee; } }
/* good */
:root { color-scheme: light dark; }
@media (prefers-color-scheme: dark) { body { background: #111; color: #eee; } }
```
