---
name: fe-ark-ui
description: Builds components on Ark UI for React, Vue, Svelte and Solid - parts and Root, asChild, styling by data-scope and data-part, layers with --layer-index, collections for lists, hooks with RootProvider. Use when a project imports from @ark-ui, uses Park UI or Chakra UI 3 parts, or when styling, wrapping or fixing an Ark dialog, select, combobox, menu or date picker.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: Ark UI
  area: frameworks
  lane: B
  requires: ark-ui
  globs: "**/*.jsx **/*.tsx **/*.vue **/*.svelte"
  rules: "ui/as-child-single ui/dialog-title ui/field-label-part ui/keep-part-structure ui/portal-stacking"
  version: 1.0.1
---

# Ark UI

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

- Every part of the documented structure stays: `Root`, `Trigger`, `Positioner`, `Content` (ui/keep-part-structure).
- `asChild` takes one element that accepts attributes and a ref (ui/as-child-single).
- A dialog has `Dialog.Title`, hidden visually when the design has none (ui/dialog-title).
- A field has its `Label` part, or `aria-label` on the root (ui/field-label-part).
- Style by `[data-scope][data-part]` and `data-state`, or by a class on the part; never by the order of elements.
- One base z-index for all overlays plus `var(--layer-index, 0)`; do not give each component its own number (ui/portal-stacking).
- Lists take a collection from `createListCollection`; items are `{ label, value }`, and `value` is always an array.
- Import per component, `@ark-ui/react/dialog`, not from the root of the package.

## Do this

1. Read the page of the component: `https://ark-ui.com/llms.txt` lists all of them, and each has a version for React, Vue, Svelte and Solid.
2. Copy the structure of the parts, then write one wrapper in the project with your styles and your default texts.
3. Set the state from outside with `open` and `onOpenChange`; when a parent needs the methods, use the hook with `RootProvider`.
4. Add `lazyMount` and `unmountOnExit` to heavy content. Keep content mounted when a form inside must keep its values.
5. Animate with `[data-state="open"]` and `[data-state="closed"]`; Ark waits for the end of the CSS animation.
6. Test with the keyboard: open, arrows, typing a letter, Escape, focus back on the trigger.

## Check

- `npx github:dawidolko/frontend-skills audit --changed` finds `asChild` with several children, dialogs without a title and fields without a label.
- By hand: a menu inside a dialog, a select inside a drawer. The last opened lies on top.

## References

- [references/ark-ui.md](references/ark-ui.md): structure, styling, layers, collections, RootProvider and the differences between the four frameworks. Read it when you wrap a part or fix a layer.
- [references/example.md](references/example.md): a dialog with one field, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
