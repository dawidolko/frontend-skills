---
name: fe-shadcn
description: Works with shadcn/ui as code you own - components.json, adding and updating components, Base UI or Radix underneath, theme variables, variants with cva, forms, icon buttons, and keeping local edits when upstream changes. Use when a project has a components.json or components/ui folder, when adding, restyling or updating a shadcn component, or when a page has the default shadcn look.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: shadcn/ui
  area: frameworks
  lane: B
  requires: shadcn
  globs: "**/*.jsx **/*.tsx components.json"
  rules: "ui/icon-button-label ui/dialog-title ui/one-primitive-library design/own-direction"
  version: 1.0.1
---

# shadcn/ui

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

- Read `components.json` first: style, base library, aliases, icon set. Add components with the CLI, never from memory.
- The files in `components/ui` are yours. Change them there, not with long class lists at each use.
- One base for all components: Base UI (the default of the CLI since July 2026) or Radix; do not mix (ui/one-primitive-library).
- Change the theme variables before you ship: type, radius, colour. The untouched default is a look everybody knows (design/own-direction).
- A button with an icon size has a name (ui/icon-button-label).
- Keep the Title of Dialog, Sheet and Drawer, visually hidden when the design has none (ui/dialog-title).
- Variants live in `cva`; a one-off gets a class, a repeated one gets a variant.
- Look at the diff before you overwrite a component from upstream.

## Do this

1. `npx shadcn@latest info` shows the project as the CLI sees it. Note base, Tailwind version and paths.
2. Before you add something, look in `components/ui` and in the code: it may exist under another name.
3. `npx shadcn@latest add dialog --dry-run` shows what would be written, `--diff` compares with your files.
4. Fit the new file to the project: tokens, sizes, radii, language of the texts, focus style.
5. Compose screens from these files. Business logic stays outside `components/ui`.
6. Write a lesson for every change that must survive an update: `frontend-skills learn --lesson "…"`.

## Check

- `npx github:dawidolko/frontend-skills audit --changed` finds icon buttons without a name, dialogs without a title and `asChild` where the base is Base UI.
- `frontend-skills review` lists the sizes, colours and radii in use and the "stock look" signals.

## References

- [references/shadcn.md](references/shadcn.md): the CLI, the two bases and how to move, theme variables, variants, updates without losing edits, and accessibility points per component. Read it when you add, restyle or update components.
- [references/example.md](references/example.md): a menu and a dialog from the registry, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
