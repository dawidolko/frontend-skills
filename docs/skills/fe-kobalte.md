<!-- Written by tools/docs.mjs from skills/frameworks/fe-kobalte/SKILL.md. Change the skill, not this page. -->

# Kobalte (`fe-kobalte`)

Builds accessible Solid components on Kobalte - part structure, the polymorphic as prop, controlled state, form controls with descriptions and errors, styling by data attributes, and which version fits Solid 1 or 2. Use when a Solid project imports from @kobalte/core, when wrapping parts or upgrading Kobalte, or when a dialog, select or combobox loses its state.

| | |
| --- | --- |
| Area | Frameworks and component libraries |
| Installed when the project has | `kobalte` |
| Loaded for files like | `**/*.jsx` `**/*.tsx` |
| Size (estimated tokens) | 76 always, 634 when used, 360 and 840 for the reference |
| Source | [SKILL.md](../../skills/frameworks/fe-kobalte/SKILL.md), [example.md](../../skills/frameworks/fe-kobalte/references/example.md), [kobalte.md](../../skills/frameworks/fe-kobalte/references/kobalte.md) |

## What it tells the agent

- Kobalte 2 needs Solid 2; Solid 1 stays with 0.13. Check both versions first.
- Import each component from its own path: `@kobalte/core/dialog`.
- Render another element with `as`: `<Dialog.Trigger as={IconButton}>`; that component spreads the rest of its props (ui/keep-part-structure).
- Wrappers never destructure props; split them with `omit` (Solid 2) or `splitProps` (Solid 1) (solid/no-destructured-props).
- Pass values, not accessors: `open={open()}` with `onOpenChange={setOpen}`.
- A dialog has `Dialog.Title` (ui/dialog-title).
- A form control brings label, description and error parts; use them instead of your own ids.
- Style by `data-expanded`, `data-closed`, `data-highlighted`, `data-invalid`.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`ui/dialog-title`](../../rules/ui/dialog-title/rule.md) | serious | audit | The content of a library dialog has its Title part, visible or visually hidden. |
| [`ui/keep-part-structure`](../../rules/ui/keep-part-structure/rule.md) | serious | a person | Wrappers around library parts pass on the ref, all props and the state attributes. |
| [`solid/no-destructured-props`](../../rules/solid/no-destructured-props/rule.md) | serious | audit | Solid components read props.name; they never destructure props. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-kobalte
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-kobalte/)
