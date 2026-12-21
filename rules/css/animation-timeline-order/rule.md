---
id: css/animation-timeline-order
title: animation-timeline and animation-range come after the animation shorthand, which resets them.
severity: moderate
check: static
applies:
  - css
  - scss
  - less
  - html
  - vue
  - svelte
  - astro
skill: fe-motion
since: 0.2.0
sources:
  - title: MDN, animation-timeline
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timeline
  - title: MDN, animation (reset-only sub-properties)
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation#reset-only_sub-properties
  - title: W3C, Scroll-driven Animations, animation-timeline
    url: https://www.w3.org/TR/scroll-animations-1/#scroll-timelines-named
---

## Why

The `animation` shorthand sets `animation-timeline` back to `auto` and `animation-range` back to `normal`. Written after them it silently turns a scroll-driven animation into an ordinary one that runs once when the page loads.

## Fix

Order the declarations: `animation` first, then `animation-timeline` and `animation-range`.

## Examples

```css
/* bad: the shorthand resets the timeline */
.bar { animation-timeline: scroll(); animation: grow linear both; }
/* good */
.bar { animation: grow linear both; animation-timeline: scroll(); }
```
