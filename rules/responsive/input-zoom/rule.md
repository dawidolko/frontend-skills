---
id: responsive/input-zoom
title: Text fields use a font size of at least 16px, so iOS Safari does not zoom the page on focus.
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
skill: fe-mobile
since: 1.0.0
sources:
  - title: WebKit, WKWebViewIOS.mm (the font size below which a focused field zooms)
    url: https://github.com/WebKit/WebKit/blob/main/Source/WebKit/UIProcess/API/ios/WKWebViewIOS.mm
  - title: MDN, font-size
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-size
---

## Why

Safari on the iPhone zooms in when a field with smaller text gets focus and does not zoom back out. The person sees part of a form and has to pan sideways to find the button. Switching zoom off in the viewport tag breaks the page for people who need it.

## Fix

Set fields to `font-size: 1rem` or more (`max(1rem, 1em)` in a compact layout). If the desktop design wants smaller text, apply it only with `@media (pointer: fine)`.

## Examples

```css
/* bad */
input { font-size: 14px; }
/* good */
input { font-size: 1rem; }
@media (pointer: fine) { input { font-size: 0.875rem; } }
```
