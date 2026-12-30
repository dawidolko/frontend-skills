---
id: ux/loading-state
title: Waiting shows the shape of what comes, keeps the old content when it can, and is announced.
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
  - 4.1.3
level: AA
skill: fe-ui-states
since: 1.0.0
sources:
  - title: Carbon Design System, Loading
    url: https://carbondesignsystem.com/patterns/loading-pattern/
  - title: WCAG 2.2, Understanding SC 4.1.3 Status Messages
    url: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
  - title: MDN, aria-busy
    url: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-busy
---

## Why

A spinner that replaces the page throws away what the person was reading and moves everything when the answer arrives. A spinner that flashes for a tenth of a second makes a fast page feel nervous.

## Fix

Show nothing for the first few hundred milliseconds, then a skeleton with the size of the real content. On a refresh keep the old data and mark it as updating. Set `aria-busy` on the region and put "Loading orders" in a status element. After about ten seconds say more, and offer to cancel or retry.

## Examples

```html
<section aria-busy="true" aria-labelledby="orders-title">
  <h2 id="orders-title">Orders</h2>
  <p role="status" class="visually-hidden">Loading orders</p>
  <div class="skeleton-row" aria-hidden="true"></div>
</section>
```
