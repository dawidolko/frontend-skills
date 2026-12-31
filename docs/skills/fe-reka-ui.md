<!-- Written by tools/docs.mjs from skills/frameworks/fe-reka-ui/SKILL.md. Change the skill, not this page. -->

# Reka UI (`fe-reka-ui`)

Builds accessible Vue 3 and Nuxt components on Reka UI (formerly Radix Vue) - part structure, as and as-child, v-model, portals, wrappers with useForwardPropsEmits, styling by data attributes and SSR ids. Use when a Vue project imports from reka-ui or radix-vue or uses shadcn-vue, when wrapping parts, moving from Radix Vue, or fixing a dialog, select or combobox.

| | |
| --- | --- |
| Area | Frameworks and component libraries |
| Installed when the project has | `reka-ui` |
| Loaded for files like | `**/*.vue` |
| Size (estimated tokens) | 85 always, 674 when used, 431 and 864 for the reference |
| Source | [SKILL.md](../../skills/frameworks/fe-reka-ui/SKILL.md), [example.md](../../skills/frameworks/fe-reka-ui/references/example.md), [reka-ui.md](../../skills/frameworks/fe-reka-ui/references/reka-ui.md) |

## What it tells the agent

- `as-child` takes exactly one element or component that renders one element and passes on its attributes (ui/as-child-single).
- Wrappers forward props and events with `useForwardPropsEmits`, and slots with `<slot />` (ui/keep-part-structure).
- Keep every part of the documented structure, `Portal` and `Viewport` included.
- A dialog has `DialogTitle` and `DialogDescription`; hide them with `VisuallyHidden` when the design has none (ui/dialog-title).
- State goes through `v-model` and `v-model:open`; do not watch and copy it.
- An option has a value that is not an empty string.
- Style by `data-state`, `data-highlighted`, `data-disabled`, and the CSS variables of the part.
- `radix-vue` is the old name: one project, one of the two packages.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`ui/as-child-single`](../../rules/ui/as-child-single/rule.md) | serious | audit | A part with asChild has exactly one element as its child. |
| [`ui/dialog-title`](../../rules/ui/dialog-title/rule.md) | serious | audit | The content of a library dialog has its Title part, visible or visually hidden. |
| [`ui/keep-part-structure`](../../rules/ui/keep-part-structure/rule.md) | serious | a person | Wrappers around library parts pass on the ref, all props and the state attributes. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-reka-ui
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-reka-ui/)
