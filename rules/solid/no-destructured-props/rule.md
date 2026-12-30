---
id: solid/no-destructured-props
title: Solid components read props.name; they never destructure props.
severity: serious
check: static
applies:
  - jsx
stack:
  - solid
skill: fe-solid
since: 1.0.0
sources:
  - title: Solid, Components and JSX
    url: https://docs.solidjs.com/concepts/components-and-jsx
  - title: Solid, cheat sheet of version 2
    url: https://github.com/solidjs/solid/blob/main/packages/solid/CHEATSHEET.md
---

## Why

Props are getters. Destructuring reads each one once, when the component is created, so the view never changes again. The code looks like correct React and shows the right first value, which hides the mistake until the data changes.

## Fix

Take `props` and read `props.name` where it is used. Give defaults with `merge` (Solid 2) or `mergeProps` (Solid 1), and split off a rest with `omit` or `splitProps`.

## Examples

```jsx
// bad
function Price({ value }) { return <b>{value}</b> }
// good
function Price(props) { return <b>{props.value}</b> }
```
