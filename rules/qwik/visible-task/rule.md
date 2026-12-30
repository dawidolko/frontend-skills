---
id: qwik/visible-task
title: useVisibleTask$ is the last resort, with a comment that says why.
severity: minor
check: static
applies:
  - jsx
stack:
  - qwik
skill: fe-qwik
since: 1.0.0
sources:
  - title: Qwik, Tasks, useVisibleTask$
    url: https://qwik.dev/docs/core/tasks/
  - title: Qwik, Events
    url: https://qwik.dev/docs/core/events/
---

## Why

A visible task downloads and runs code as soon as the component is on screen, before anyone touches it. That is the hydration cost that Qwik exists to avoid, and one such task in a shared layout brings it to each page.

## Fix

Fetch in `routeLoader$`, derive with `useComputed$`, react to people with `on…$` handlers or `useOnDocument`, and set up state in `useTask$`, which runs on the server. Keep a visible task for a browser-only library, and say so in a comment.

## Examples

```tsx
// bad
useVisibleTask$(async () => { orders.value = await fetchOrders() })
// good
export const useOrders = routeLoader$(() => fetchOrders())
```
