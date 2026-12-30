---
id: ux/success-feedback
title: After an action the page shows its result where the person is looking, and what happens next.
severity: moderate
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
  - title: GOV.UK Design System, Confirmation pages
    url: https://design-system.service.gov.uk/patterns/confirmation-pages/
  - title: W3C WAI, Forms tutorial, User notification
    url: https://www.w3.org/WAI/tutorials/forms/notifications/
---

## Why

Without a visible answer people press again and order twice. A toast in a far corner is missed by anyone who zooms in, and it is gone before a slow reader finishes.

## Fix

Change the thing itself: the row shows "Paid", the button says "Saved". For a finished task show a page with the result, a reference and the next step. Use a toast only for small side effects that lose nothing when missed.

## Examples

```html
<!-- bad: only a toast that disappears after 3 seconds -->
<!-- good -->
<h1>Order placed</h1>
<p>Your order number is <strong>4821</strong>. We sent a confirmation to ola@example.com.</p>
<p>The tent leaves the warehouse tomorrow. <a href="/orders/4821">Follow the delivery</a></p>
```
