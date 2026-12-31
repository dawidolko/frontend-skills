<!-- Written by tools/docs.mjs from skills/frameworks/fe-primevue/SKILL.md. Change the skill, not this page. -->

# PrimeVue (`fe-primevue`)

Builds Vue and Nuxt screens with PrimeVue 5 - presets and design tokens with definePreset, dark mode, CSS layers, pass-through, unstyled mode, forms with resolvers, DataTable, and the renamed components. Use when a project imports from primevue, when theming PrimeVue, fighting its styles with important, moving from version 3 or 4 to 5, or when an agent writes Dropdown, Calendar or TabView.

| | |
| --- | --- |
| Area | Frameworks and component libraries |
| Installed when the project has | `primevue` |
| Loaded for files like | `**/*.vue` |
| Size (estimated tokens) | 84 always, 729 when used, 397 and 909 for the reference |
| Source | [SKILL.md](../../skills/frameworks/fe-primevue/SKILL.md), [example.md](../../skills/frameworks/fe-primevue/references/example.md), [primevue.md](../../skills/frameworks/fe-primevue/references/primevue.md) |

## What it tells the agent

- Use the present names: Select, DatePicker, ToggleSwitch, Popover, Tabs, InputTags (ui/primevue-old-names).
- Change the look with tokens in `definePreset`; a CSS override is the last resort (css/design-tokens).
- An icon button has `aria-label` (ui/library-icon-button-name).
- `cssLayer` with a clear order lets your classes win without `!important`.
- Set `darkModeSelector` to the class your switch sets; the default follows the system.
- Attributes for an inner element go through `pt`, not through a selector on `.p-…` (ui/keep-part-structure).
- Label a field with `<label for>` and `inputId` where the input is inside the component.
- Version 5 sizes everything for a root of 16px; a root of 14px needs a `-compat` preset.
- Version 5 has a Community and a Commercial licence: let the owner of the project read it before you upgrade.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`ui/primevue-old-names`](../../rules/ui/primevue-old-names/rule.md) | serious | audit | PrimeVue components are imported by their present names. |
| [`ui/library-icon-button-name`](../../rules/ui/library-icon-button-name/rule.md) | serious | audit | An icon button of Vuetify or PrimeVue has an aria-label. |
| [`ui/keep-part-structure`](../../rules/ui/keep-part-structure/rule.md) | serious | a person | Wrappers around library parts pass on the ref, all props and the state attributes. |
| [`ui/one-primitive-library`](../../rules/ui/one-primitive-library/rule.md) | moderate | a person | A project builds its dialogs, menus and popovers on one library of primitives. |
| [`css/design-tokens`](../../rules/css/design-tokens/rule.md) | minor | audit | Colours and spacing come from the project's tokens (custom properties or variables); a literal that has a token, or repeats, is a finding. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-primevue
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-primevue/)
