---
id: design/type-scale
title: Text uses a small set of sizes with visible steps, usually five to seven.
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
skill: fe-typography
since: 1.0.0
sources:
  - title: GOV.UK Design System, Type scale
    url: https://design-system.service.gov.uk/styles/type-scale/
  - title: U.S. Web Design System, Typography
    url: https://designsystem.digital.gov/components/typography/
---

## Why

14, 15 and 16 pixels next to each other look like a mistake, not like a hierarchy. With twenty sizes nobody can say which one a new caption should have.

## Fix

Start at 1rem for body text and multiply by one ratio (1.2 for dense tools, 1.25 to 1.33 for pages people read). Name the steps, and let weight and colour do part of the work so fewer sizes are needed.

## Examples

```css
:root {
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.25rem;
  --text-xl: 1.5625rem;
  --text-2xl: clamp(1.75rem, 1.3rem + 2vw, 2.4414rem);
}
```
