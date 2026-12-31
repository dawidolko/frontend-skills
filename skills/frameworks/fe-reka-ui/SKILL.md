---
name: fe-reka-ui
description: Builds accessible Vue 3 and Nuxt components on Reka UI (formerly Radix Vue) - part structure, as and as-child, v-model, portals, wrappers with useForwardPropsEmits, styling by data attributes and SSR ids. Use when a Vue project imports from reka-ui or radix-vue or uses shadcn-vue, when wrapping parts, moving from Radix Vue, or fixing a dialog, select or combobox.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: Reka UI
  area: frameworks
  lane: B
  requires: reka-ui
  globs: "**/*.vue"
  rules: "ui/as-child-single ui/dialog-title ui/keep-part-structure"
  version: 1.0.1
---

# Reka UI

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

- `as-child` takes exactly one element or component that renders one element and passes on its attributes (ui/as-child-single).
- Wrappers forward props and events with `useForwardPropsEmits`, and slots with `<slot />` (ui/keep-part-structure).
- Keep every part of the documented structure, `Portal` and `Viewport` included.
- A dialog has `DialogTitle` and `DialogDescription`; hide them with `VisuallyHidden` when the design has none (ui/dialog-title).
- State goes through `v-model` and `v-model:open`; do not watch and copy it.
- An option has a value that is not an empty string.
- Style by `data-state`, `data-highlighted`, `data-disabled`, and the CSS variables of the part.
- `radix-vue` is the old name: one project, one of the two packages.

## Do this

1. Check `vue` 3.5.22 or newer and the version of `reka-ui`. In Nuxt add the module `reka-ui/nuxt` for auto-imports.
2. Take the structure from the documentation of the component (`https://reka-ui.com/llms.txt` lists the pages).
3. Write one wrapper per component with your styles; forward what you do not handle.
4. Use `as-child` for your own button or link; make sure it has one root element.
5. For dates use the types of `@internationalized/date`.

## Check

- `npx github:dawidolko/frontend-skills audit --changed` finds `as-child` with several children and dialogs without a title.
- By hand: keyboard, Escape, focus back on the trigger, reload the server-rendered page and look for hydration warnings.

## References

- [references/reka-ui.md](references/reka-ui.md): structure, as and as-child, a wrapper that forwards everything, choosing a list part, transitions, Nuxt and the move from Radix Vue. Read it when you wrap a part or migrate.
- [references/example.md](references/example.md): a dialog in Vue, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
