---
id: ux/review-before-submit
title: A form with money, contracts or several steps ends with a page that shows the answers.
severity: moderate
check: manual
applies:
  - html
  - angular
  - vue
  - svelte
  - astro
  - jsx
wcag:
  - 3.3.4
level: AA
skill: fe-form-ux
since: 1.0.0
sources:
  - title: GOV.UK Design System, Check answers
    url: https://design-system.service.gov.uk/patterns/check-answers/
  - title: WCAG 2.2, Understanding SC 3.3.4 Error Prevention (Legal, Financial, Data)
    url: https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html
---

## Why

Autofill puts the old address in, a finger picks the date next to the right one. The person notices only when everything stands together, and then it should still be possible to change it.

## Fix

Show each answer with its question and a "Change" link that returns to that step and comes straight back. Put the total and the legal effect next to the last button, and name the effect on it: "Order and pay €89".

## Examples

```html
<dl class="summary">
  <div><dt>Delivery address</dt><dd>Polna 4, Rzeszów</dd><dd><a href="/checkout/address?return=review">Change<span class="visually-hidden"> delivery address</span></a></dd></div>
</dl>
<button type="submit">Order and pay €89</button>
```
