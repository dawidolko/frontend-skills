---
name: fe-vuetify
description: Builds Vue and Nuxt screens with Vuetify 4 - themes and colours, global defaults, blueprints, cascade layers, activator slots, forms and rules, data tables, and the move from Vuetify 3. Use when a project uses vuetify or v- components, when restyling Material defaults, when styles stop working after an upgrade to 4, or when text classes such as text-h1 or elevation-12 are used.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: Vuetify
  area: frameworks
  lane: B
  requires: vuetify
  globs: "**/*.vue"
  rules: "ui/library-icon-button-name ui/portal-stacking a11y/heading-order css/no-important css/design-tokens"
  version: 1.0.1
---

# Vuetify

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

- Set looks once in `defaults` of `createVuetify` (`VBtn: { variant: 'flat' }`), not on every tag.
- Colours are theme names (`color="primary"`), with `on-primary` for the text on them (css/design-tokens).
- An icon button has `aria-label`; `v-tooltip` is no name (ui/library-icon-button-name).
- Bind the activator: `<template #activator="{ props }"><v-btn v-bind="props">`. It carries the ARIA state.
- The class sets the size of a heading, `tag` or the element sets its level (a11y/heading-order).
- Version 4 puts all its styles in cascade layers: unlayered CSS always wins, so `!important` can go (css/no-important).
- Overlays manage their own stacking; do not set `z-index` by hand (ui/portal-stacking).
- Version 4 follows the system theme; set `defaultTheme` when the app has only one.
- Import components on use with `vite-plugin-vuetify`; do not register all of them.

## Do this

1. Read the version. For 3 to 4 go through the upgrade guide in this order: reset, layers, typography, grid, elevation.
2. Write the theme: light and dark, each with `background`, `surface`, `primary`, `error` and their `on-` partners. Measure them.
3. Take the project away from the default look with `defaults` and `rounded`, density and type, before you build screens.
4. Give a form `rules` that return a sentence, `validate-on="blur"` or `submit`, and focus on the first error.
5. For tables use `v-data-table-server` with an `item-value`, and a sentence in the `no-data` slot.
6. Check the page at 390 px: `v-data-table` needs `mobile` or a scroll container with a name.

## Check

- `npx github:dawidolko/frontend-skills audit --changed` finds icon buttons without a name.
- Search for `text-h`, `text-subtitle`, `text-caption`, `elevation-` above 5 and `dense` after moving to 4.

## References

- [references/vuetify.md](references/vuetify.md): theme, defaults, layers, forms, tables and the table of changes from 3 to 4. Read it when you theme or upgrade.
- [references/example.md](references/example.md): a card with actions, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
