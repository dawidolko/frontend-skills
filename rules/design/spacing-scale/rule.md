---
id: design/spacing-scale
title: Distances come from one scale, and related things stand closer than unrelated ones.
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
skill: fe-ui-craft
since: 1.0.0
sources:
  - title: GOV.UK Design System, Spacing
    url: https://design-system.service.gov.uk/styles/spacing/
  - title: U.S. Web Design System, Spacing units
    url: https://designsystem.digital.gov/design-tokens/spacing-units/
---

## Why

Space is what groups a page. When the gap between a label and its field equals the gap to the next field, the eye has to read to find out what belongs together. Values picked by hand (13, 18, 22) make every screen slightly different.

## Fix

Choose about eight steps and use nothing else. Inside a group use a small step, between groups at least twice as much, between sections more again. `frontend-skills review` lists every distance the project uses and how often.

## Examples

```css
/* bad */
.field { margin-block-end: 18px; } .field label { margin-block-end: 17px; }
/* good */
.field { margin-block-end: var(--space-6); } .field label { margin-block-end: var(--space-1); }
```
