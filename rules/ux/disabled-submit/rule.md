---
id: ux/disabled-submit
title: The submit button stays enabled; submitting shows what is missing.
severity: moderate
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
  - title: GOV.UK Design System, Button, disabled buttons
    url: https://design-system.service.gov.uk/components/button/#disabled-buttons
  - title: GOV.UK Design System, Recover from validation errors
    url: https://design-system.service.gov.uk/patterns/validation/
---

## Why

A grey button does not say why it is grey. People look for the mistake alone, keyboard users cannot even reach the button, and a field filled in by autofill may leave the form "invalid" although it is complete.

## Fix

Leave the button enabled, validate on submit, move focus to the first field with an error and explain each error next to its field. Disable only while a request is running, or better keep the button and ignore the second click.

## Examples

```jsx
// bad
<button type="submit" disabled={!isValid}>Pay</button>
// good
<button type="submit" aria-disabled={isSubmitting}>{isSubmitting ? 'Paying…' : 'Pay €89'}</button>
```
