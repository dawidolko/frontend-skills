---
id: qwik/dollar-handlers
title: Event handlers of Qwik elements end in a dollar sign, as in onClick$.
severity: serious
check: static
applies:
  - jsx
stack:
  - qwik
skill: fe-qwik
since: 1.0.0
sources:
  - title: Qwik, Events
    url: https://qwik.dev/docs/core/events/
  - title: Qwik, The dollar sign
    url: https://qwik.dev/docs/advanced/dollar/
---

## Why

Qwik does not hydrate. The `$` tells the optimizer to cut the handler out into a file of its own that loads when the event happens. `onClick` without it is a React habit: the function cannot be serialised, so the button does nothing.

## Fix

Rename the attribute to `onClick$`, `onInput$`, `onSubmit$`. To cancel the default action add `preventdefault:submit`, because the handler itself arrives too late for that.

## Examples

```tsx
// bad
<button onClick={() => count.value++}>Add</button>
// good
<button onClick$={() => count.value++}>Add</button>
```
