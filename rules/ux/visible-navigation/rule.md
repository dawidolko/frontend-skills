---
id: ux/visible-navigation
title: The main destinations are visible where there is room; a menu button is for small screens.
severity: moderate
check: manual
applies:
  - html
  - angular
  - vue
  - svelte
  - astro
  - jsx
skill: fe-navigation
since: 1.0.0
sources:
  - title: GOV.UK Design System, Help users to navigate a service
    url: https://design-system.service.gov.uk/patterns/navigate-a-service/
  - title: W3C WAI, Menus tutorial, Structure
    url: https://www.w3.org/WAI/tutorials/menus/structure/
---

## Why

What is hidden behind three lines is not found. On a wide screen the button saves space nobody needs, and visitors do not learn what the site offers.

## Fix

Show up to about seven links and group the rest. On a phone keep the two or three most used in sight and put the others behind a button that says "Menu" in text. Use the same order on every page.

## Examples

```html
<!-- bad: at 1440px the page shows only this -->
<button aria-label="Menu">☰</button>
<!-- good -->
<nav aria-label="Main" class="links-from-48rem">…</nav>
<button type="button" class="until-48rem" aria-expanded="false" aria-controls="menu">Menu</button>
```
