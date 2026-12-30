---
id: solid/for-over-map
title: Lists of a Solid view use For, not map, so unchanged rows keep their DOM nodes.
severity: moderate
check: static
applies:
  - jsx
stack:
  - solid
skill: fe-solid
since: 1.0.0
sources:
  - title: Solid, Lists
    url: https://docs.solidjs.com/guides/lists
  - title: Solid, Coming from React
    url: https://docs.solidjs.com/migration/from-react
---

## Why

Solid has no virtual DOM. When the array changes, a `map` in the JSX builds each row again: focus, scroll position, playing media and typed text in the rows are lost, and long lists stutter.

## Fix

Use `<For each={items()}>`. For rows whose position is their identity, such as fixed slots, use `<For keyed={false}>` in Solid 2 or `<Index>` in Solid 1. A `map` over a constant array is fine.

## Examples

```jsx
// bad
<ul>{items().map((item) => <li>{item.name}</li>)}</ul>
// good
<ul><For each={items()}>{(item) => <li>{item.name}</li>}</For></ul>
```
