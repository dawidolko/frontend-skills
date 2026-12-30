---
id: ux/button-verb
title: "A button names its action with a verb and an object: \"Send invoice\", not \"OK\" or \"Submit\"."
severity: moderate
check: manual
applies:
  - html
  - angular
  - vue
  - svelte
  - astro
  - jsx
skill: fe-microcopy
since: 1.0.0
sources:
  - title: GOV.UK Design System, Button
    url: https://design-system.service.gov.uk/components/button/
  - title: W3C WAI, Writing for Web Accessibility
    url: https://www.w3.org/WAI/tips/writing/
---

## Why

People read the buttons first and the text above them only when the buttons are unclear. "OK" and "Yes" have a meaning only together with a question that was perhaps not read.

## Fix

Use the words of the title: a dialog "Delete the invoice?" has the button "Delete the invoice". Use sentence case and the same verb for the same action everywhere: do not mix Remove, Delete and Discard. Label the way back with what stays ("Keep editing").

## Examples

```html
<!-- bad -->
<button>Submit</button> <button>Yes</button>
<!-- good -->
<button>Send invoice</button> <button>Delete 3 photos</button>
```
