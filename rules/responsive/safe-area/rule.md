---
id: responsive/safe-area
title: A page that asks for viewport-fit=cover keeps its content inside the safe area with env().
severity: moderate
check: static
applies:
  - project
skill: fe-mobile
since: 1.0.0
sources:
  - title: WebKit, Designing Websites for iPhone X
    url: https://webkit.org/blog/7929/designing-websites-for-iphone-x/
  - title: MDN, env()
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/env
---

## Why

`viewport-fit=cover` draws the page under the rounded corners, the camera cutout and the home indicator. Without the insets a fixed bottom bar sits under the indicator, where taps go to the system, and landscape text runs under the cutout.

## Fix

Add the insets where content touches an edge: `padding-block-end: max(1rem, env(safe-area-inset-bottom))` on a bottom bar, the left and right insets on the page. Or remove `viewport-fit=cover`.

## Examples

```css
/* bad: viewport-fit=cover in the page and no inset anywhere */
.tabbar { position: fixed; inset-block-end: 0; }
/* good */
.tabbar { position: fixed; inset-block-end: 0; padding-block-end: env(safe-area-inset-bottom); }
```
