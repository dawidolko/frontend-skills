---
id: css/token-tiers
title: Components use tokens named after a role; raw palette values stay behind them.
severity: moderate
check: manual
applies:
  - css
  - scss
  - less
skill: fe-design-tokens
since: 1.0.0
sources:
  - title: Design Tokens Community Group, Format Module 2025.10, aliases
    url: https://www.designtokens.org/tr/2025.10/format/
  - title: U.S. Web Design System, Design tokens
    url: https://designsystem.digital.gov/design-tokens/
---

## Why

A button that reads `--blue-600` has to be found and edited for a dark theme, a second brand or a contrast fix. A button that reads `--action-bg` changes when one line changes.

## Fix

Keep two tiers: a palette (`--blue-600`) and roles that point at it (`--action-bg: var(--blue-600)`). Themes redefine only the roles. Add a third tier per component only when a component really differs.

## Examples

```css
/* bad */
.button { background: var(--blue-600); }
/* good */
:root { --blue-600: #1d4ed8; --action-bg: var(--blue-600); }
.button { background: var(--action-bg); }
```
