<!-- Written by tools/docs.mjs from skills/frameworks/fe-component-libraries/SKILL.md. Change the skill, not this page. -->

# Component libraries (`fe-component-libraries`)

Chooses and wires headless component libraries - Base UI, Radix, shadcn/ui, Bits UI, Reka UI, Kobalte, React Aria, Ark, Angular Aria - and decides when native HTML is enough. Covers composition with render, asChild and child, state attributes, portals and stacking. Use when adding a dialog, menu, select or combobox from a library, wrapping its parts, or comparing or replacing libraries.

| | |
| --- | --- |
| Area | Frameworks and component libraries |
| Installed when the project has | `base-ui`, `radix`, `shadcn`, `bits-ui`, `reka-ui`, `kobalte` |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` and more |
| Size (estimated tokens) | 84 always, 800 when used, 342 and 1220 for the reference |
| Source | [SKILL.md](../../skills/frameworks/fe-component-libraries/SKILL.md), [example.md](../../skills/frameworks/fe-component-libraries/references/example.md), [libraries.md](../../skills/frameworks/fe-component-libraries/references/libraries.md) |

## What it tells the agent

- Native first: `<dialog>`, `popover`, `<details>`, `<select>` and `<input type="date">` need no library.
- One library of primitives per project; use the installed one (ui/one-primitive-library).
- Compose the way the library does: `render` in Base UI, one child with `asChild` in Radix and Reka, the `child` snippet in Bits UI (ui/as-child-single, ui/base-ui-render).
- A wrapper passes on ref, props, event handlers and state attributes (ui/keep-part-structure).
- Every dialog has its Title part, visible or visually hidden (ui/dialog-title).
- Style states by the attributes the library sets, not by your own copy of the state.
- Give the app root `isolation: isolate`, so that portalled layers stand above it without `z-index` races (ui/portal-stacking).
- The library brings keys and roles. Names, texts, contrast and focus style stay your work.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`ui/one-primitive-library`](../../rules/ui/one-primitive-library/rule.md) | moderate | a person | A project builds its dialogs, menus and popovers on one library of primitives. |
| [`ui/portal-stacking`](../../rules/ui/portal-stacking/rule.md) | moderate | a person | Portalled layers stand above the page without z-index battles: the app root has its own stacking context. |
| [`ui/keep-part-structure`](../../rules/ui/keep-part-structure/rule.md) | serious | a person | Wrappers around library parts pass on the ref, all props and the state attributes. |
| [`ui/dialog-title`](../../rules/ui/dialog-title/rule.md) | serious | audit | The content of a library dialog has its Title part, visible or visually hidden. |
| [`ui/as-child-single`](../../rules/ui/as-child-single/rule.md) | serious | audit | A part with asChild has exactly one element as its child. |
| [`ui/base-ui-render`](../../rules/ui/base-ui-render/rule.md) | serious | audit | Base UI parts are composed with the render prop; asChild does nothing there. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-component-libraries
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-component-libraries/)
