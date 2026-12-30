---
id: perf/iframe-lazy
title: Embedded videos and maps load lazily.
severity: minor
check: static
applies:
  - html
  - angular
  - vue
  - svelte
  - astro
  - jsx
skill: fe-perf-delivery
since: 1.0.0
sources:
  - title: web.dev, It's time to lazy-load offscreen iframes
    url: https://web.dev/articles/iframe-lazy-loading
  - title: MDN, the Inline Frame element, loading
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe#loading
---

## Why

One video player or map brings its own scripts, styles and images, often more than the rest of the page. Loaded eagerly it competes with the content people came for, even when they never scroll to it.

## Fix

Add `loading="lazy"`. For a video, better still, show a poster image with a play button and create the iframe on click.

## Examples

```html
<!-- bad -->
<iframe title="How to pitch the tent" src="https://www.youtube-nocookie.com/embed/abc"></iframe>
<!-- good -->
<iframe title="How to pitch the tent" loading="lazy" src="https://www.youtube-nocookie.com/embed/abc"></iframe>
```
