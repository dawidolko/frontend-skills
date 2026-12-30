---
id: a11y/progress-name
title: Every progress bar and meter has a name that says what is measured.
severity: serious
check: static
applies:
  - html
  - angular
  - vue
  - svelte
  - astro
  - jsx
wcag:
  - 4.1.2
level: A
axe:
  - aria-progressbar-name
  - aria-meter-name
skill: fe-ui-states
since: 1.0.0
sources:
  - title: ARIA Authoring Practices Guide, Meter pattern
    url: https://www.w3.org/WAI/ARIA/apg/patterns/meter/
  - title: WHATWG HTML, the progress element
    url: https://html.spec.whatwg.org/multipage/form-elements.html#the-progress-element
  - title: W3C, WAI-ARIA 1.2, progressbar role
    url: https://www.w3.org/TR/wai-aria-1.2/#progressbar
---

## Why

Without a name a screen reader says "40 percent" and leaves out of what. A page that uploads a file, fills a quota and shows a password strength has three such bars.

## Fix

Wrap the element in a `<label>`, connect one with `for`, or add `aria-label` / `aria-labelledby`. Prefer the native `<progress>` for a task and `<meter>` for a quantity over a `<div>` with a role.

## Examples

```html
<!-- bad -->
<progress value="40" max="100"></progress>
<!-- good -->
<label for="upload">Uploading invoice.pdf</label>
<progress id="upload" value="40" max="100">40%</progress>
```
