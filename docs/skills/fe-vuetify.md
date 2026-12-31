<!-- Written by tools/docs.mjs from skills/frameworks/fe-vuetify/SKILL.md. Change the skill, not this page. -->

# Vuetify (`fe-vuetify`)

Builds Vue and Nuxt screens with Vuetify 4 - themes and colours, global defaults, blueprints, cascade layers, activator slots, forms and rules, data tables, and the move from Vuetify 3. Use when a project uses vuetify or v- components, when restyling Material defaults, when styles stop working after an upgrade to 4, or when text classes such as text-h1 or elevation-12 are used.

| | |
| --- | --- |
| Area | Frameworks and component libraries |
| Installed when the project has | `vuetify` |
| Loaded for files like | `**/*.vue` |
| Size (estimated tokens) | 87 always, 780 when used, 439 and 1000 for the reference |
| Source | [SKILL.md](../../skills/frameworks/fe-vuetify/SKILL.md), [example.md](../../skills/frameworks/fe-vuetify/references/example.md), [vuetify.md](../../skills/frameworks/fe-vuetify/references/vuetify.md) |

## What it tells the agent

- Set looks once in `defaults` of `createVuetify` (`VBtn: { variant: 'flat' }`), not on every tag.
- Colours are theme names (`color="primary"`), with `on-primary` for the text on them (css/design-tokens).
- An icon button has `aria-label`; `v-tooltip` is no name (ui/library-icon-button-name).
- Bind the activator: `<template #activator="{ props }"><v-btn v-bind="props">`. It carries the ARIA state.
- The class sets the size of a heading, `tag` or the element sets its level (a11y/heading-order).
- Version 4 puts all its styles in cascade layers: unlayered CSS always wins, so `!important` can go (css/no-important).
- Overlays manage their own stacking; do not set `z-index` by hand (ui/portal-stacking).
- Version 4 follows the system theme; set `defaultTheme` when the app has only one.
- Import components on use with `vite-plugin-vuetify`; do not register all of them.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`ui/library-icon-button-name`](../../rules/ui/library-icon-button-name/rule.md) | serious | audit | An icon button of Vuetify or PrimeVue has an aria-label. |
| [`ui/portal-stacking`](../../rules/ui/portal-stacking/rule.md) | moderate | a person | Portalled layers stand above the page without z-index battles: the app root has its own stacking context. |
| [`a11y/heading-order`](../../rules/a11y/heading-order/rule.md) | moderate | audit | Heading levels go down one step at a time: an h2 is followed by an h3, not by an h4. |
| [`css/no-important`](../../rules/css/no-important/rule.md) | minor | audit | !important appears only in utility classes, user-preference overrides and third-party overrides, never to win a specificity fight. |
| [`css/design-tokens`](../../rules/css/design-tokens/rule.md) | minor | audit | Colours and spacing come from the project's tokens (custom properties or variables); a literal that has a token, or repeats, is a finding. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-vuetify
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-vuetify/)
