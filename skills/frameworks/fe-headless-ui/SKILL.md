---
name: fe-headless-ui
description: Builds menus, dialogs, list boxes, comboboxes and form fields on Headless UI for React and Vue with Tailwind CSS - controlled dialogs, anchor positioning, data attributes, transitions, Field and Label. Use when a project imports from @headlessui, uses Tailwind Plus blocks, when moving from version 1 to 2, or fixing focus, a popup that is cut off, or a combobox.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: Headless UI
  area: frameworks
  lane: B
  requires: headlessui
  globs: "**/*.jsx **/*.tsx **/*.vue"
  rules: "ui/dialog-title ui/keep-part-structure ui/one-primitive-library a11y/input-label"
  version: 1.0.1
---

# Headless UI

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

- `Dialog` is controlled: `open` and an `onClose` that really closes; Escape and a click outside call it.
- A dialog has `DialogTitle` inside `DialogPanel` (ui/dialog-title).
- Everything that must not close the dialog stays inside `DialogPanel`.
- Popups use `anchor="bottom start"`; it renders them in a portal, so no parent cuts them off.
- Style `data-focus`, `data-open`, `data-checked`, `data-disabled`, or the variants of the Tailwind plugin.
- Form controls stand in `Field` with `Label` and `Description` (a11y/input-label).
- `transition` on the part and `data-closed:` classes animate it; `Transition` is for sequences.
- `Menu` is for actions. Navigation links go into `Popover` or a plain list.
- The Vue package is at 1.7 and has no `anchor` and no `Field`; position there with Floating UI.

## Do this

1. Check the version: `@headlessui/react` 2 and `@headlessui/vue` 1.7 have different parts and props.
2. Write a wrapper per component in the project with its classes; screens use the wrapper.
3. Set the first focus with `autoFocus` on the field that matters, or on Cancel when the action destroys something.
4. In a `Combobox` keep the typed text in state, filter outside, and clear it in `onClose`.
5. Use `immediate` only when the list is short, and `virtual` when it is long.
6. Test: arrows, a letter, Escape, focus back on the button, the popup at the lower edge of the window.

## Check

- `npx github:dawidolko/frontend-skills audit --changed` finds dialogs without a title and fields without a label.
- By hand: open the popup inside a container with `overflow: hidden`, and at 200% zoom.

## References

- [references/headless-ui.md](references/headless-ui.md): a dialog, a combobox, positioning, transitions, form fields and the move from version 1. Read it when you write a wrapper or upgrade.
- [references/example.md](references/example.md): a dialog that has a name, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
