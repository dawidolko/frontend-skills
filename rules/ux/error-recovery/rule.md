---
id: ux/error-recovery
title: When something fails, the person reads what happened, what was kept and what to do now.
severity: serious
check: manual
applies:
  - html
  - angular
  - vue
  - svelte
  - astro
  - jsx
skill: fe-ui-states
since: 1.0.0
sources:
  - title: GOV.UK Design System, There is a problem with the service pages
    url: https://design-system.service.gov.uk/patterns/problem-with-the-service-pages/
  - title: WCAG 2.2, Understanding SC 3.3.3 Error Suggestion
    url: https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html
---

## Why

"Something went wrong" leaves people with one idea: try again and hope. They do not know whether the payment went through or whether the text they wrote is gone.

## Fix

Catch the error as close to the part that failed as possible, so the rest of the page stays usable. Say what failed, whether anything was saved, and offer the action: try again, go back, another way to reach you. Keep the input. Log the technical details; show a reference number at most.

## Examples

```html
<!-- bad -->
<p>Error 500: Something went wrong</p>
<!-- good -->
<div role="alert">
  <h2>We could not load your orders</h2>
  <p>Your orders are safe; the list did not arrive. Check your connection and try again.</p>
  <button type="button">Try again</button>
</div>
```
