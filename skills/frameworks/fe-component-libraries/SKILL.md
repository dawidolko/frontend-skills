---
name: fe-component-libraries
description: Chooses and wires headless component libraries - Base UI, Radix, shadcn/ui, Bits UI, Reka UI, Kobalte, React Aria, Ark, Angular Aria - and decides when native HTML is enough. Covers composition with render, asChild and child, state attributes, portals and stacking. Use when adding a dialog, menu, select or combobox from a library, wrapping its parts, or comparing or replacing libraries.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: Component libraries
  area: frameworks
  lane: B
  requires: base-ui radix shadcn bits-ui reka-ui kobalte
  globs: "**/*.html **/*.jsx **/*.tsx **/*.vue **/*.svelte **/*.astro **/*.css **/*.scss"
  rules: "ui/one-primitive-library ui/portal-stacking ui/keep-part-structure ui/dialog-title ui/as-child-single ui/base-ui-render"
  version: 1.1.0
---

# Component libraries

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

- Native first: `<dialog>`, `popover`, `<details>`, `<select>` and `<input type="date">` need no library.
- One library of primitives per project; use the installed one (ui/one-primitive-library).
- Compose the way the library does: `render` in Base UI, one child with `asChild` in Radix and Reka, the `child` snippet in Bits UI (ui/as-child-single, ui/base-ui-render).
- A wrapper passes on ref, props, event handlers and state attributes (ui/keep-part-structure).
- Every dialog has its Title part, visible or visually hidden (ui/dialog-title).
- Style states by the attributes the library sets, not by your own copy of the state.
- Give the app root `isolation: isolate`, so that portalled layers stand above it without `z-index` races (ui/portal-stacking).
- The library brings keys and roles. Names, texts, contrast and focus style stay your work.

## Do this

1. Read `profile.stack` and `package.json`: which library is there, which major version? Open its docs for that version; several offer an `llms.txt`.
2. Ask whether an element of HTML does it. If yes, build that and stop.
3. Take the parts in their documented order: root, trigger, portal, backdrop, positioner, popup, title, close. Do not leave out what looks empty.
4. Write one wrapper per component in the folder of the design system, styled with your tokens; screens import the wrapper, never the library.
5. Test the wrapper with the keyboard and one screen reader, once with a long text and once inside a dialog.
6. On a change of library move one component at a time behind the same wrapper.

## Check

- `npx github:dawidolko/frontend-skills audit --changed` finds dialogs without a title, `asChild` with several children and `asChild` on Base UI parts.
- By hand: open with the keyboard, arrow keys, Escape, focus back on the trigger, a click outside, a screen reader names the popup.

## References

- [references/libraries.md](references/libraries.md): which library for which framework, native replacements, composition in each library, state attributes, wrappers, stacking and moving from Radix to Base UI. Read it before you add, wrap or replace a component of a library.
- [references/example.md](references/example.md): one library for dialogs and menus, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
