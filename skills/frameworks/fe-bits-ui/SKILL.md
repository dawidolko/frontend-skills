---
name: fe-bits-ui
description: Builds accessible Svelte 5 components on Bits UI 2 - part structure, the child snippet, floating content with wrapperProps, controlled state, transitions, styling by data attributes, dates and shadcn-svelte. Use when a Svelte project imports from bits-ui or uses shadcn-svelte, when a popover loses its position or a trigger does nothing, or when wrapping parts.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: Bits UI
  area: frameworks
  lane: B
  requires: bits-ui
  globs: "**/*.svelte"
  rules: "ui/bits-child-props ui/dialog-title ui/keep-part-structure"
  version: 1.1.0
---

# Bits UI

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

- The `child` snippet replaces the element of a part; spread its `props` on yours (ui/bits-child-props).
- Floating content (Popover, Select, Tooltip, Menu) with `child` has two levels: `wrapperProps` on an outer element without styles, `props` on the inner one.
- An `id` goes on the component, not into the snippet, so that the ARIA references match.
- Wrappers pass on all props; join your own handlers with `mergeProps` (ui/keep-part-structure).
- Transitions need `forceMount` and `{#if open}` inside the snippet.
- A dialog has `Dialog.Title` (ui/dialog-title).
- Bind state only when the page needs it; otherwise let the part keep it.
- Style by `data-state`, `data-highlighted`, `data-disabled` and the CSS variables of the part.

## Do this

1. Check `svelte` 5.33 or newer and the version of `bits-ui`; version 1 patterns such as `let:builder` are gone.
2. Take the structure from the documentation of the component and keep every part.
3. Pass classes and attributes to the part itself. Use `child` only for another element, your own component or a transition.
4. Put each finished component into `$lib/components/ui` with your styles; pages import from there.
5. For dates install `@internationalized/date` and use its types; do not mix them with `Date`.

## Check

- `npx github:dawidolko/frontend-skills audit --changed` finds `child` snippets that do not spread their props, and dialogs without a title.
- By hand: keyboard, Escape, focus back on the trigger, page zoom at 200 percent with an open popover.

## References

- [references/bits-ui.md](references/bits-ui.md): child snippets with fixed and floating parts, transitions, controlled state, merging props and the common mistakes with their symptoms. Read it when you wrap a part or something does not open, move or animate.
- [references/example.md](references/example.md): a menu on a button of your own, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
