<!-- Written by tools/docs.mjs from skills/workflow/fe-design-review/SKILL.md. Change the skill, not this page. -->

# Design review (`fe-design-review`)

Reviews the look and use of a finished screen - runs the review command, measures how many sizes, colours and distances the code uses, looks at pictures at two widths, and writes a short ranked list of fixes. Use when asked to review, critique or polish a design, before a screen ships, after generating UI, or when a page looks generic, crowded or inconsistent.

| | |
| --- | --- |
| Area | Workflow |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` and more |
| Size (estimated tokens) | 76 always, 718 when used, 777 and 450 for the reference |
| Source | [SKILL.md](../../skills/workflow/fe-design-review/SKILL.md), [design-review.md](../../skills/workflow/fe-design-review/references/design-review.md), [example.md](../../skills/workflow/fe-design-review/references/example.md) |

## What it tells the agent

- Look first, then measure, then judge. Never review a design from its code alone.
- Judge against the goal of the page and the product's own look, not against taste.
- One main action, a clear order, one scale for distances and one for type (design/one-primary, design/spacing-scale, design/type-scale).
- Say what works, and keep it.
- Each remark has a place, a reason and a fix; at most seven, the most important first.
- Missing states count more than a wrong radius (ux/empty-state).
- Keep the look of the product. A new direction only when the person asks for it (design/own-direction).
- Do not change anything before the person has seen the list, unless they asked for the fixes.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`design/one-primary`](../../rules/design/one-primary/rule.md) | moderate | a person | A view has one main action, and it is the only button that looks like one. |
| [`design/spacing-scale`](../../rules/design/spacing-scale/rule.md) | moderate | a person | Distances come from one scale, and related things stand closer than unrelated ones. |
| [`design/type-scale`](../../rules/design/type-scale/rule.md) | moderate | a person | Text uses a small set of sizes with visible steps, usually five to seven. |
| [`design/own-direction`](../../rules/design/own-direction/rule.md) | moderate | a person | A design has its own reasons: subject, audience, one idea, not the defaults of a generator. |
| [`ux/empty-state`](../../rules/ux/empty-state/rule.md) | moderate | a person | An empty list says why it is empty and offers the next step. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-design-review
```

It works together with [`fe-ui-craft`](fe-ui-craft.md), [`fe-typography`](fe-typography.md), [`fe-color-system`](fe-color-system.md), [`fe-ui-states`](fe-ui-states.md), [`fe-form-ux`](fe-form-ux.md), [`fe-microcopy`](fe-microcopy.md).

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-design-review/)
