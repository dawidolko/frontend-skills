<!-- Written by tools/docs.mjs from skills/frameworks/fe-ark-ui/SKILL.md. Change the skill, not this page. -->

# Ark UI (`fe-ark-ui`)

Builds components on Ark UI for React, Vue, Svelte and Solid - parts and Root, asChild, styling by data-scope and data-part, layers with --layer-index, collections for lists, hooks with RootProvider. Use when a project imports from @ark-ui, uses Park UI or Chakra UI 3 parts, or when styling, wrapping or fixing an Ark dialog, select, combobox, menu or date picker.

| | |
| --- | --- |
| Area | Frameworks and component libraries |
| Installed when the project has | `ark-ui` |
| Loaded for files like | `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` |
| Size (estimated tokens) | 85 always, 769 when used, 944 and 471 for the reference |
| Source | [SKILL.md](../../skills/frameworks/fe-ark-ui/SKILL.md), [ark-ui.md](../../skills/frameworks/fe-ark-ui/references/ark-ui.md), [example.md](../../skills/frameworks/fe-ark-ui/references/example.md) |

## What it tells the agent

- Every part of the documented structure stays: `Root`, `Trigger`, `Positioner`, `Content` (ui/keep-part-structure).
- `asChild` takes one element that accepts attributes and a ref (ui/as-child-single).
- A dialog has `Dialog.Title`, hidden visually when the design has none (ui/dialog-title).
- A field has its `Label` part, or `aria-label` on the root (ui/field-label-part).
- Style by `[data-scope][data-part]` and `data-state`, or by a class on the part; never by the order of elements.
- One base z-index for all overlays plus `var(--layer-index, 0)`; do not give each component its own number (ui/portal-stacking).
- Lists take a collection from `createListCollection`; items are `{ label, value }`, and `value` is always an array.
- Import per component, `@ark-ui/react/dialog`, not from the root of the package.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`ui/as-child-single`](../../rules/ui/as-child-single/rule.md) | serious | audit | A part with asChild has exactly one element as its child. |
| [`ui/dialog-title`](../../rules/ui/dialog-title/rule.md) | serious | audit | The content of a library dialog has its Title part, visible or visually hidden. |
| [`ui/field-label-part`](../../rules/ui/field-label-part/rule.md) | serious | audit | A field of a component library has its Label part, or an aria-label. |
| [`ui/keep-part-structure`](../../rules/ui/keep-part-structure/rule.md) | serious | a person | Wrappers around library parts pass on the ref, all props and the state attributes. |
| [`ui/portal-stacking`](../../rules/ui/portal-stacking/rule.md) | moderate | a person | Portalled layers stand above the page without z-index battles: the app root has its own stacking context. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-ark-ui
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-ark-ui/)
