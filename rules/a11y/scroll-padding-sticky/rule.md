---
id: a11y/scroll-padding-sticky
title: A project with a sticky or fixed page header sets scroll-padding or scroll-margin, so the header never covers the focused element.
severity: moderate
check: static
applies:
  - project
wcag:
  - 2.4.11
level: AA
skill: fe-a11y-keyboard
since: 0.2.0
sources:
  - title: WCAG 2.2 Technique C43, using CSS scroll-padding to un-obscure content
    url: https://www.w3.org/WAI/WCAG22/Techniques/css/C43
  - title: WCAG 2.2, Understanding SC 2.4.11 Focus Not Obscured (Minimum)
    url: https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html
  - title: MDN, scroll-padding
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-padding
---

## Why

When someone tabs backwards or follows an in-page link, the browser scrolls the target just to the edge of the scroll area, which is under a sticky header. The focused link or the heading is there, but hidden. Success criterion 2.4.11 is new in WCAG 2.2, and browsers do not solve it on their own.

## Fix

Reserve the height of the bar on the scroll container: `html { scroll-padding-top: calc(var(--header-h) + 0.5rem); }`, with the height in one custom property that the header uses too. For a bar at the bottom use `scroll-padding-bottom`. Then tab through a long page in both directions.

## Examples

```css
/* bad: nothing keeps targets out from under the bar */
.site-header { position: sticky; top: 0; height: 4rem; }
/* good */
:root { --header-h: 4rem; }
html { scroll-padding-top: calc(var(--header-h) + 0.5rem); }
.site-header { position: sticky; top: 0; height: var(--header-h); }
```
