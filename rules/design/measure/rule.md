---
id: design/measure
title: Lines of running text are 45 to 80 characters long.
severity: moderate
check: manual
applies:
  - css
  - scss
  - less
  - html
  - vue
  - svelte
  - astro
  - jsx
wcag:
  - 1.4.8
level: AAA
skill: fe-typography
since: 1.0.0
sources:
  - title: WCAG 2.2, Understanding SC 1.4.8 Visual Presentation
    url: https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html
  - title: U.S. Web Design System, Typography, line length
    url: https://designsystem.digital.gov/components/typography/
---

## Why

At the end of a long line the eye has to find the start of the next one. On a wide screen without a limit that is a jump of 150 characters, and people read the same line twice or give up.

## Fix

Limit the text, not the page: `max-inline-size: 65ch` on paragraphs and lists. Tables, images and code may be wider than the text around them.

## Examples

```css
/* bad: the text is as wide as the screen */
.article { padding-inline: 2rem; }
/* good */
.article :is(p, ul, ol, blockquote) { max-inline-size: 65ch; }
```
