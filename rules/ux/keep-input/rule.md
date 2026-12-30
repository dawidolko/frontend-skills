---
id: ux/keep-input
title: Typed text survives an error, a reload, the back button and an expired session.
severity: serious
check: manual
applies:
  - html
  - angular
  - vue
  - svelte
  - astro
  - jsx
wcag:
  - 3.3.7
level: A
skill: fe-form-ux
since: 1.0.0
sources:
  - title: WCAG 2.2, Understanding SC 3.3.7 Redundant Entry
    url: https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html
  - title: GOV.UK Design System, Question pages
    url: https://design-system.service.gov.uk/patterns/question-pages/
---

## Why

Losing ten minutes of typing is the moment people leave for good. It happens after a server error that renders an empty form, after a swipe back on a phone, and when the session ended while they were writing.

## Fix

Return the values with the errors, keep long texts in `sessionStorage` until the server confirms, never clear a field because another one is wrong, and carry answers over to later steps instead of asking again. Passwords and card numbers are the exception.

## Examples

```jsx
// bad: the server answers with a new, empty form
// good
<textarea name="message" defaultValue={state.values?.message ?? draft} onInput={saveDraft} />
```
