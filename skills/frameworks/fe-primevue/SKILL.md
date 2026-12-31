---
name: fe-primevue
description: Builds Vue and Nuxt screens with PrimeVue 5 - presets and design tokens with definePreset, dark mode, CSS layers, pass-through, unstyled mode, forms with resolvers, DataTable, and the renamed components. Use when a project imports from primevue, when theming PrimeVue, fighting its styles with important, moving from version 3 or 4 to 5, or when an agent writes Dropdown, Calendar or TabView.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: PrimeVue
  area: frameworks
  lane: B
  requires: primevue
  globs: "**/*.vue"
  rules: "ui/primevue-old-names ui/library-icon-button-name ui/keep-part-structure ui/one-primitive-library css/design-tokens"
  version: 1.1.0
---

# PrimeVue

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

- Use the present names: Select, DatePicker, ToggleSwitch, Popover, Tabs, InputTags (ui/primevue-old-names).
- Change the look with tokens in `definePreset`; a CSS override is the last resort (css/design-tokens).
- An icon button has `aria-label` (ui/library-icon-button-name).
- `cssLayer` with a clear order lets your classes win without `!important`.
- Set `darkModeSelector` to the class your switch sets; the default follows the system.
- Attributes for an inner element go through `pt`, not through a selector on `.p-…` (ui/keep-part-structure).
- Label a field with `<label for>` and `inputId` where the input is inside the component.
- Version 5 sizes everything for a root of 16px; a root of 14px needs a `-compat` preset.
- Version 5 has a Community and a Commercial licence: let the owner of the project read it before you upgrade.

## Do this

1. Read the version in `package.json`; then the migration page of the next major version.
2. Load components on use: `@primevue/nuxt-module`, or the resolver for `unplugin-vue-components`.
3. Put the brand into `semantic.primary` and `semantic.colorScheme` of one preset file.
4. Give a `DataTable` a `dataKey`, `lazy` for data from a server, and an `#empty` and a `#loading` slot with a sentence.
5. In a form use `Form` from `@primevue/forms` with a resolver, and a `Message` below the field it speaks about.
6. Set the texts of the components with `locale`, `aria` included, in the language of the page.

## Check

- `npx github:dawidolko/frontend-skills audit --changed` finds old imports and icon buttons without a name.
- By hand: tab through a dialog and a table with filters, switch to dark, set the text size to 200%.

## References

- [references/primevue.md](references/primevue.md): preset, layers, dark mode, pass-through, tables, forms and the list of renamed components. Read it when you theme or upgrade.
- [references/example.md](references/example.md): a form with the current names, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
