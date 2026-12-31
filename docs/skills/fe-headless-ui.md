<!-- Written by tools/docs.mjs from skills/frameworks/fe-headless-ui/SKILL.md. Change the skill, not this page. -->

# Headless UI (`fe-headless-ui`)

Builds menus, dialogs, list boxes, comboboxes and form fields on Headless UI for React and Vue with Tailwind CSS - controlled dialogs, anchor positioning, data attributes, transitions, Field and Label. Use when a project imports from @headlessui, uses Tailwind Plus blocks, when moving from version 1 to 2, or fixing focus, a popup that is cut off, or a combobox.

| | |
| --- | --- |
| Area | Frameworks and component libraries |
| Installed when the project has | `headlessui` |
| Loaded for files like | `**/*.jsx` `**/*.tsx` `**/*.vue` |
| Size (estimated tokens) | 80 always, 716 when used, 395 and 831 for the reference |
| Source | [SKILL.md](../../skills/frameworks/fe-headless-ui/SKILL.md), [example.md](../../skills/frameworks/fe-headless-ui/references/example.md), [headless-ui.md](../../skills/frameworks/fe-headless-ui/references/headless-ui.md) |

## What it tells the agent

- `Dialog` is controlled: `open` and an `onClose` that really closes; Escape and a click outside call it.
- A dialog has `DialogTitle` inside `DialogPanel` (ui/dialog-title).
- Everything that must not close the dialog stays inside `DialogPanel`.
- Popups use `anchor="bottom start"`; it renders them in a portal, so no parent cuts them off.
- Style `data-focus`, `data-open`, `data-checked`, `data-disabled`, or the variants of the Tailwind plugin.
- Form controls stand in `Field` with `Label` and `Description` (a11y/input-label).
- `transition` on the part and `data-closed:` classes animate it; `Transition` is for sequences.
- `Menu` is for actions. Navigation links go into `Popover` or a plain list.
- The Vue package is at 1.7 and has no `anchor` and no `Field`; position there with Floating UI.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`ui/dialog-title`](../../rules/ui/dialog-title/rule.md) | serious | audit | The content of a library dialog has its Title part, visible or visually hidden. |
| [`ui/keep-part-structure`](../../rules/ui/keep-part-structure/rule.md) | serious | a person | Wrappers around library parts pass on the ref, all props and the state attributes. |
| [`ui/one-primitive-library`](../../rules/ui/one-primitive-library/rule.md) | moderate | a person | A project builds its dialogs, menus and popovers on one library of primitives. |
| [`a11y/input-label`](../../rules/a11y/input-label/rule.md) | critical | audit | Every form field has a programmatic label (label element, aria-label or aria-labelledby); a placeholder is not a label. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-headless-ui
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-headless-ui/)
