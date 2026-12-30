---
id: design/own-direction
title: "A design has its own reasons: subject, audience, one idea, not the defaults of a generator."
severity: moderate
check: manual
applies:
  - html
  - angular
  - vue
  - svelte
  - astro
  - jsx
  - css
  - scss
skill: fe-ui-craft
since: 1.0.0
sources:
  - title: GOV.UK, Government Design Principles
    url: https://www.gov.uk/guidance/government-design-principles
  - title: WCAG 2.2, Understanding SC 1.4.1 Use of Color
    url: https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
---

## Why

The same centred hero, purple gradient, three cards with an icon on top and pill badges appear on thousands of generated pages. Visitors recognise the pattern and trust the product less, and nothing on such a page says what is particular about it.

## Fix

Before the first line of CSS write three sentences: who comes here, what they must do first, what this product has that others lack. Choose type, colour and layout from them. Use the real material: the product, its data, its photographs. Then run `frontend-skills review` and look at its "stock look" list.

## Examples

```text
bad   centred headline, two buttons, gradient text, three icon cards, a row of grey logos
good  a repair shop: the queue for today first, prices as a table, photographs of finished repairs, one phone number
```
