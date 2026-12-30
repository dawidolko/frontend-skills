---
id: design/tiny-text
title: No interface text is smaller than 12px; body text starts at 16px.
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
skill: fe-typography
since: 1.0.0
sources:
  - title: U.S. Web Design System, Typography
    url: https://designsystem.digital.gov/components/typography/
  - title: Chrome Developers, Lighthouse, legible font sizes
    url: https://developer.chrome.com/docs/lighthouse/seo/font-size
---

## Why

Captions, badges and table notes at 10 or 11 pixels are the first thing older readers lose, and on a phone nobody can read them without zooming. Tiny grey text usually holds what matters: the price condition, the date, the error.

## Fix

Use the smallest step of the type scale, 12px (`0.75rem`) or more, and create the difference with weight, colour or space. If the text does not fit, cut words before size.

## Examples

```css
/* bad */
.badge { font-size: 10px; }
/* good */
.badge { font-size: 0.75rem; font-weight: 600; }
```
