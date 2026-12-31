---
name: fe-kobalte
description: Builds accessible Solid components on Kobalte - part structure, the polymorphic as prop, controlled state, form controls with descriptions and errors, styling by data attributes, and which version fits Solid 1 or 2. Use when a Solid project imports from @kobalte/core, when wrapping parts or upgrading Kobalte, or when a dialog, select or combobox loses its state.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: Kobalte
  area: frameworks
  lane: B
  requires: kobalte
  globs: "**/*.jsx **/*.tsx"
  rules: "ui/dialog-title ui/keep-part-structure solid/no-destructured-props"
  version: 1.0.1
---

# Kobalte

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

- Kobalte 2 needs Solid 2; Solid 1 stays with 0.13. Check both versions first.
- Import each component from its own path: `@kobalte/core/dialog`.
- Render another element with `as`: `<Dialog.Trigger as={IconButton}>`; that component spreads the rest of its props (ui/keep-part-structure).
- Wrappers never destructure props; split them with `omit` (Solid 2) or `splitProps` (Solid 1) (solid/no-destructured-props).
- Pass values, not accessors: `open={open()}` with `onOpenChange={setOpen}`.
- A dialog has `Dialog.Title` (ui/dialog-title).
- A form control brings label, description and error parts; use them instead of your own ids.
- Style by `data-expanded`, `data-closed`, `data-highlighted`, `data-invalid`.

## Do this

1. Read the versions in `package.json` and open the documentation for them.
2. Take the parts in the documented order and keep them all.
3. Wrap each component once with your tokens; type the wrapper with `ComponentProps`.
4. For closing animations use a CSS animation on the closed state; the part waits for its end.
5. Render the options of Select and Combobox through `itemComponent`, never with `map`.

## Check

- `npx github:dawidolko/frontend-skills audit --changed` finds destructured props, removed Solid 1 APIs and dialogs without a title.
- By hand: keyboard, Escape, focus back on the trigger, no hydration warning in the console.

## References

- [references/kobalte.md](references/kobalte.md): versions, structure, polymorphic parts, wrappers in Solid 1 and 2, form controls, select with items and animations. Read it when you wrap a part or upgrade.
- [references/example.md](references/example.md): a dialog in Solid, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
