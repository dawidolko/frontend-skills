---
id: css/keyframes-typo
title: An animation names keyframes that exist in the project.
severity: serious
check: static
applies:
  - project
skill: fe-motion
since: 1.0.0
sources:
  - title: W3C, CSS Animations 1, animation-name
    url: https://www.w3.org/TR/css-animations-1/#animation-name
  - title: MDN, @keyframes
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@keyframes
---

## Why

An unknown keyframes name is not an error: the element simply does not move. When the animation also ends the hidden state (`from { opacity: 0 }` with `both`), a rename in one file can leave content invisible or static without any warning.

## Fix

Correct the name, or remove the animation when its keyframes were deleted.

## Examples

```css
/* bad */
@keyframes fade-in { from { opacity: 0; } }
.toast { animation: fade-im 200ms ease-out; }
/* good */
.toast { animation: fade-in 200ms ease-out; }
```
