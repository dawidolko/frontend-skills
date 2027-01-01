<!-- Written by tools/docs.mjs from skills/design/fe-ui-craft/SKILL.md. Change the skill, not this page. -->

# Visual craft (`fe-ui-craft`)

Gives a screen clear hierarchy, consistent spacing and a look of its own - one main action, grouping by distance, alignment, real content, restrained decoration and none of the stock look of generated pages. Use when building or polishing a page, a landing page, a card or a panel, or when a design looks generic, crowded, unfinished or "made by AI".

| | |
| --- | --- |
| Area | Design and UX |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` and more |
| Size (estimated tokens) | 78 always, 849 when used, 1561 and 1775 for the reference |
| Source | [SKILL.md](../../skills/design/fe-ui-craft/SKILL.md), [craft.md](../../skills/design/fe-ui-craft/references/craft.md), [example.md](../../skills/design/fe-ui-craft/references/example.md) |

## What it tells the agent

- Write three sentences first: who comes, what they do first, what is special here. Type, colour and layout follow from them (design/own-direction).
- One main action per view looks like a button; the others are quieter (design/one-primary).
- Related things stand close, unrelated ones at least twice as far apart, all from one scale (design/spacing-scale).
- Make importance with size, weight, colour and space, but change one or two at a time.
- Align to few edges; start-align text, and center only short, single blocks.
- Real words, real data, real pictures; try the longest and the missing value (design/placeholder-copy).
- Icons come from the project's set, never emoji (design/emoji-icon).
- Decoration needs a reason: no gradient text, glass, glow or icon tile that says nothing.
- Fewer boxes: separate with space first, then a line, then a background, a shadow last.
- Look at the result at 390 and 1440 pixels before you call it done.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`design/one-primary`](../../rules/design/one-primary/rule.md) | moderate | a person | A view has one main action, and it is the only button that looks like one. |
| [`design/spacing-scale`](../../rules/design/spacing-scale/rule.md) | moderate | a person | Distances come from one scale, and related things stand closer than unrelated ones. |
| [`design/own-direction`](../../rules/design/own-direction/rule.md) | moderate | a person | A design has its own reasons: subject, audience, one idea, not the defaults of a generator. |
| [`design/placeholder-copy`](../../rules/design/placeholder-copy/rule.md) | moderate | audit | No page ships with lorem ipsum; real words decide the layout. |
| [`design/emoji-icon`](../../rules/design/emoji-icon/rule.md) | minor | audit | Icons come from the project's icon set; an emoji is not an icon. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-ui-craft
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-ui-craft/)
