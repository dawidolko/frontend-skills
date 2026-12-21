---
id: css/container-query-container
title: Every @container size query has an ancestor with container-type to measure, and the container name it asks for is declared.
severity: serious
check: static
applies:
  - project
skill: fe-css-layout
since: 0.2.0
sources:
  - title: MDN, @container
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@container
  - title: MDN, container-type
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/container-type
  - title: W3C, CSS Conditional Rules Level 5, container queries
    url: https://www.w3.org/TR/css-conditional-5/#container-queries
---

## Why

A size query looks for the nearest ancestor that was made a query container. When no element has `container-type`, or none carries the name in the query, the condition is never true: the wide layout of the component is dead code, and nothing in the browser says so.

## Fix

Declare the container on the parent of the elements you restyle: `container-type: inline-size`, or `container: card / inline-size` when the query names it. An element cannot query itself, so the container is the wrapper, not the component that changes. In Tailwind the class is `@container` (`@container/card` with a name).

## Examples

```css
/* bad: nothing is a container, so this never applies */
@container (width > 30rem) { .card { grid-template-columns: 10rem 1fr; } }
/* good */
.card-slot { container-type: inline-size; }
@container (width > 30rem) { .card { grid-template-columns: 10rem 1fr; } }
```
