---
id: ux/plain-errors
title: An error text says how to fix the field, in the words of its label, without blame.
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
  - 3.3.1
  - 3.3.3
level: AA
skill: fe-microcopy
since: 1.0.0
sources:
  - title: GOV.UK Design System, Error message
    url: https://design-system.service.gov.uk/components/error-message/
  - title: WCAG 2.2, Understanding SC 3.3.3 Error Suggestion
    url: https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html
---

## Why

"Invalid value" tells the person that a machine is unhappy. They still have to guess whether the month, the format or the year is wrong.

## Fix

Write what to do, with the name of the field: "Enter your date of birth, for example 27 3 1998". Give each cause its own text: empty, wrong format, out of range, already taken. Leave out "please", "oops", codes and the word "invalid".

## Examples

```html
<!-- bad -->
<p class="error">Invalid input</p>
<!-- good -->
<p class="error" id="date-error">Delivery date must be today or later</p>
```
