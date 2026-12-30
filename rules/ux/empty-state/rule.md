---
id: ux/empty-state
title: An empty list says why it is empty and offers the next step.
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
  - title: Carbon Design System, Empty states
    url: https://carbondesignsystem.com/patterns/empty-states-pattern/
  - title: U.S. Web Design System, Search
    url: https://designsystem.digital.gov/components/search/
---

## Why

A blank area looks like a page that failed to load. There are three different reasons for "nothing here": nothing was created yet, a filter hides everything, or the request failed. The person needs a different action in each.

## Fix

Write one sentence for the reason and one button for the way out: "No orders yet. Orders appear here after the first sale." with "Create a test order"; "No orders match these filters" with "Clear filters". An error is not an empty state.

## Examples

```jsx
// bad
{orders.length > 0 && <OrderTable orders={orders} />}
// good
{orders.length > 0 ? <OrderTable orders={orders} /> : filtered ? <NoMatches onClear={clear} /> : <NoOrdersYet />}
```
