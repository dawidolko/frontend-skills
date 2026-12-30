---
id: ux/validation-timing
title: A field is checked when the person leaves it or submits, not while they still type.
severity: moderate
check: manual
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
  - title: GOV.UK Design System, Recover from validation errors
    url: https://design-system.service.gov.uk/patterns/validation/
  - title: MDN, :user-invalid
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:user-invalid
---

## Why

"Invalid email" after the second letter is wrong and rude: the address is not finished. It also makes a screen reader interrupt each keystroke. An error that stays after the value was corrected is just as confusing.

## Fix

Check on submit first. If early help is worth it, check when the field loses focus and holds something, then clear the error as soon as the value is right. In CSS use `:user-invalid`, never `:invalid`. Show counters and password rules while typing as help, not as errors.

## Examples

```css
/* bad: red before anyone typed */
input:invalid { border-color: var(--danger); }
/* good */
input:user-invalid { border-color: var(--danger); }
```
