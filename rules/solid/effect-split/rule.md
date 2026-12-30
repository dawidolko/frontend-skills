---
id: solid/effect-split
title: In Solid 2 createEffect takes two functions, one that reads and one that acts.
severity: serious
check: static
applies:
  - jsx
stack:
  - solid
skill: fe-solid
since: 1.0.0
sources:
  - title: Solid, Migrating to 2.0
    url: https://github.com/solidjs/solid/blob/main/documentation/solid-2.0/MIGRATION.md
  - title: Solid, cheat sheet of version 2
    url: https://github.com/solidjs/solid/blob/main/packages/solid/CHEATSHEET.md
---

## Why

The form with one function was removed in version 2 and is an error. Reading and acting are separate so that the framework knows the dependencies before anything happens and can wait for async values.

## Fix

Read the signals in the first function and return the value; do the work in the second, which receives it and may return a cleanup. A value derived from others is a `createMemo`, not an effect.

## Examples

```jsx
// bad
createEffect(() => { document.title = title() })
// good
createEffect(() => title(), (value) => { document.title = value })
```
