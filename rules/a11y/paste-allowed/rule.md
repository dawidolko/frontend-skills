---
id: a11y/paste-allowed
title: Pasting into a field is never blocked, least of all into a password or code field.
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
  - 3.3.8
level: AA
lighthouse:
  - paste-preventing-inputs
skill: fe-form-ux
since: 1.0.0
sources:
  - title: WCAG 2.2, Understanding SC 3.3.8 Accessible Authentication (Minimum)
    url: https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html
  - title: Chrome Developers, Lighthouse, inputs that prevent pasting
    url: https://developer.chrome.com/docs/lighthouse/best-practices/paste-preventing-inputs
---

## Why

Blocking paste stops password managers and forces people to copy a long value by hand, which is exactly the memory and transcription test that WCAG 2.2 forbids at sign-in. It does not make a form safer: it pushes people to shorter passwords.

## Fix

Remove the handler. When the field needs a cleaned value, read `event.clipboardData`, normalise the text and put it into the field.

## Examples

```html
<!-- bad -->
<input type="password" onpaste="return false">
<!-- good -->
<input type="password" autocomplete="current-password">
```
