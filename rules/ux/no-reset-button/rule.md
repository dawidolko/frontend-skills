---
id: ux/no-reset-button
title: A form has no reset button next to submit.
severity: minor
check: static
applies:
  - html
  - angular
  - vue
  - svelte
  - astro
  - jsx
skill: fe-form-ux
since: 1.0.0
sources:
  - title: MDN, input type reset
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/reset
  - title: WHATWG HTML, Reset Button state
    url: https://html.spec.whatwg.org/multipage/input.html#reset-button-state-(type=reset)
---

## Why

One wrong tap clears everything the person typed, and nothing brings it back. Almost nobody wants an empty form after filling it in.

## Fix

Remove the button. If people really start over often, as with search filters, offer "Clear filters" as a quieter action, away from the main button, and keep an undo.

## Examples

```html
<!-- bad -->
<button type="submit">Send</button> <button type="reset">Reset</button>
<!-- good -->
<button type="submit">Send</button>
```
