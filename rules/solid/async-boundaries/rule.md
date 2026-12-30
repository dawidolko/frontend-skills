---
id: solid/async-boundaries
title: Async values in Solid have a Loading boundary near them and an Errored boundary above.
severity: moderate
check: manual
applies:
  - jsx
stack:
  - solid
skill: fe-solid
since: 1.0.0
sources:
  - title: Solid, Migrating to 2.0
    url: https://github.com/solidjs/solid/blob/main/documentation/solid-2.0/MIGRATION.md
  - title: Solid, Boundaries
    url: https://docs.solidjs.com/concepts/boundaries
---

## Why

Reading a value that has not arrived suspends up to the next boundary. With a single boundary at the root, one slow widget blanks the page; without an error boundary, one failed request takes the whole tree down.

## Fix

Wrap each part that can wait on its own in `<Loading fallback={…}>` (Solid 2) or `<Suspense>` (Solid 1), and put `<Errored>` or `<ErrorBoundary>` with a retry around a region. Show a change in flight with `isPending`, so the old content stays.

## Examples

```jsx
<Errored fallback={(error, reset) => <Retry onRetry={reset} />}>
  <Loading fallback={<OrdersSkeleton />}>
    <Orders id={props.id} />
  </Loading>
</Errored>
```
