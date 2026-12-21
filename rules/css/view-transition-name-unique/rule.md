---
id: css/view-transition-name-unique
title: Items of a rendered list never share one fixed view-transition-name; two visible elements with the same name cancel the transition.
severity: moderate
check: static
applies:
  - jsx
  - vue
  - svelte
  - astro
skill: fe-page-transitions
since: 0.2.0
sources:
  - title: MDN, view-transition-name
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/view-transition-name
  - title: W3C, CSS View Transitions Level 1, view-transition-name
    url: https://www.w3.org/TR/css-view-transitions-1/#view-transition-name-prop
---

## Why

A `view-transition-name` must be unique among the elements on the page. When a list renders the same name for every item, the browser rejects `ViewTransition.ready` and skips the whole transition, on every page that shows the list.

## Fix

Build the name from the item: `viewTransitionName: `card-${id}``, or name only the item that was clicked, just before the transition starts. Use `view-transition-class` to style them all together.

## Examples

```jsx
// bad: every card is called "card"
{posts.map((p) => <li key={p.id} style={{ viewTransitionName: 'card' }}>{p.title}</li>)}
// good
{posts.map((p) => <li key={p.id} style={{ viewTransitionName: `card-${p.id}` }}>{p.title}</li>)}
```
