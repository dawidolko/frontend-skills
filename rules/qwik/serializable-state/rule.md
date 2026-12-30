---
id: qwik/serializable-state
title: State and values that a dollar function closes over can be serialised.
severity: serious
check: manual
applies:
  - jsx
stack:
  - qwik
skill: fe-qwik
since: 1.0.0
sources:
  - title: Qwik, Serialization
    url: https://qwik.dev/docs/guides/serialization/
  - title: Qwik, State
    url: https://qwik.dev/docs/core/state/
---

## Why

The server writes the state into the HTML and the browser continues from there. A class instance, a function without `$` or an open connection cannot be written down, so the page fails with a serialisation error, often only in production.

## Fix

Keep plain data in signals and stores. Wrap functions in `$()`. Hold a browser object in a signal of `noSerialize(value)` and create it again in the browser. Do not change module variables from a handler: each handler lives in its own chunk.

## Examples

```tsx
// bad
const store = useStore({ map: new MapLibrary() })
// good
const map = useSignal<NoSerialize<MapLibrary>>()
useVisibleTask$(() => { map.value = noSerialize(new MapLibrary()) }) // needs the browser
```
