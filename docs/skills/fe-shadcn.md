<!-- Written by tools/docs.mjs from skills/frameworks/fe-shadcn/SKILL.md. Change the skill, not this page. -->

# shadcn/ui (`fe-shadcn`)

Works with shadcn/ui as code you own - components.json, adding and updating components, Base UI or Radix underneath, theme variables, variants with cva, forms, icon buttons, and keeping local edits when upstream changes. Use when a project has a components.json or components/ui folder, when adding, restyling or updating a shadcn component, or when a page has the default shadcn look.

| | |
| --- | --- |
| Area | Frameworks and component libraries |
| Installed when the project has | `shadcn` |
| Loaded for files like | `**/*.jsx` `**/*.tsx` `components.json` |
| Size (estimated tokens) | 82 always, 711 when used, 556 and 956 for the reference |
| Source | [SKILL.md](../../skills/frameworks/fe-shadcn/SKILL.md), [example.md](../../skills/frameworks/fe-shadcn/references/example.md), [shadcn.md](../../skills/frameworks/fe-shadcn/references/shadcn.md) |

## What it tells the agent

- Read `components.json` first: style, base library, aliases, icon set. Add components with the CLI, never from memory.
- The files in `components/ui` are yours. Change them there, not with long class lists at each use.
- One base for all components: Base UI (the default of the CLI since July 2026) or Radix; do not mix (ui/one-primitive-library).
- Change the theme variables before you ship: type, radius, colour. The untouched default is a look everybody knows (design/own-direction).
- A button with an icon size has a name (ui/icon-button-label).
- Keep the Title of Dialog, Sheet and Drawer, visually hidden when the design has none (ui/dialog-title).
- Variants live in `cva`; a one-off gets a class, a repeated one gets a variant.
- Look at the diff before you overwrite a component from upstream.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`ui/icon-button-label`](../../rules/ui/icon-button-label/rule.md) | serious | audit | A Button with an icon size has a name in aria-label or visually hidden text. |
| [`ui/dialog-title`](../../rules/ui/dialog-title/rule.md) | serious | audit | The content of a library dialog has its Title part, visible or visually hidden. |
| [`ui/one-primitive-library`](../../rules/ui/one-primitive-library/rule.md) | moderate | a person | A project builds its dialogs, menus and popovers on one library of primitives. |
| [`design/own-direction`](../../rules/design/own-direction/rule.md) | moderate | a person | A design has its own reasons: subject, audience, one idea, not the defaults of a generator. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-shadcn
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-shadcn/)
