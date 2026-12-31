<!-- Written by tools/docs.mjs from skills/frameworks/fe-bits-ui/SKILL.md. Change the skill, not this page. -->

# Bits UI (`fe-bits-ui`)

Builds accessible Svelte 5 components on Bits UI 2 - part structure, the child snippet, floating content with wrapperProps, controlled state, transitions, styling by data attributes, dates and shadcn-svelte. Use when a Svelte project imports from bits-ui or uses shadcn-svelte, when a popover loses its position or a trigger does nothing, or when wrapping parts.

| | |
| --- | --- |
| Area | Frameworks and component libraries |
| Installed when the project has | `bits-ui` |
| Loaded for files like | `**/*.svelte` |
| Size (estimated tokens) | 78 always, 675 when used, 741 and 417 for the reference |
| Source | [SKILL.md](../../skills/frameworks/fe-bits-ui/SKILL.md), [bits-ui.md](../../skills/frameworks/fe-bits-ui/references/bits-ui.md), [example.md](../../skills/frameworks/fe-bits-ui/references/example.md) |

## What it tells the agent

- The `child` snippet replaces the element of a part; spread its `props` on yours (ui/bits-child-props).
- Floating content (Popover, Select, Tooltip, Menu) with `child` has two levels: `wrapperProps` on an outer element without styles, `props` on the inner one.
- An `id` goes on the component, not into the snippet, so that the ARIA references match.
- Wrappers pass on all props; join your own handlers with `mergeProps` (ui/keep-part-structure).
- Transitions need `forceMount` and `{#if open}` inside the snippet.
- A dialog has `Dialog.Title` (ui/dialog-title).
- Bind state only when the page needs it; otherwise let the part keep it.
- Style by `data-state`, `data-highlighted`, `data-disabled` and the CSS variables of the part.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`ui/bits-child-props`](../../rules/ui/bits-child-props/rule.md) | serious | audit | A child snippet of Bits UI spreads the props it receives on its element. |
| [`ui/dialog-title`](../../rules/ui/dialog-title/rule.md) | serious | audit | The content of a library dialog has its Title part, visible or visually hidden. |
| [`ui/keep-part-structure`](../../rules/ui/keep-part-structure/rule.md) | serious | a person | Wrappers around library parts pass on the ref, all props and the state attributes. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-bits-ui
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-bits-ui/)
