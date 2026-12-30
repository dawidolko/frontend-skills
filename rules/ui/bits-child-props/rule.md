---
id: ui/bits-child-props
title: A child snippet of Bits UI spreads the props it receives on its element.
severity: serious
check: static
applies:
  - svelte
stack:
  - bits-ui
skill: fe-bits-ui
since: 1.0.0
sources:
  - title: Bits UI, Child Snippet
    url: https://bits-ui.com/docs/child-snippet
  - title: Svelte, Snippets
    url: https://svelte.dev/docs/svelte/snippet
---

## Why

The `props` hold the id, the ARIA attributes, the event handlers and the attachment that finds the element. An element without them looks right and does nothing: the menu does not open, and nothing announces it.

## Fix

Write `{...props}` on the element the snippet renders. For floating content spread `wrapperProps` on an outer element without styles and `props` on the inner one.

## Examples

```svelte
<!-- bad -->
<Popover.Trigger>{#snippet child()}<button class="btn">Share</button>{/snippet}</Popover.Trigger>
<!-- good -->
<Popover.Trigger>{#snippet child({ props })}<button {...props} class="btn">Share</button>{/snippet}</Popover.Trigger>
```
