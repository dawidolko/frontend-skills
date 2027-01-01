<!-- Written by tools/docs.mjs from skills/design/fe-microcopy/SKILL.md. Change the skill, not this page. -->

# Interface text (`fe-microcopy`)

Writes the words of an interface - buttons, links, labels, hints, errors, empty states, confirmations, dates and numbers - short, concrete, polite and ready for translation. Use when naming a button, writing an error message, a tooltip, an empty state or a dialog, reviewing UI text, or when copy sounds like marketing, like a machine or like AI.

| | |
| --- | --- |
| Area | Design and UX |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` |
| Size (estimated tokens) | 75 always, 726 when used, 1282 and 1043 for the reference |
| Source | [SKILL.md](../../skills/design/fe-microcopy/SKILL.md), [example.md](../../skills/design/fe-microcopy/references/example.md), [microcopy.md](../../skills/design/fe-microcopy/references/microcopy.md) |

## What it tells the agent

- A button is a verb with its object: "Send invoice", not "OK" or "Submit" (ux/button-verb).
- A link names its target; never "click here" (a11y/link-text).
- An error says how to fix it, with the name of the field, without blame, "oops" or "please" (ux/plain-errors).
- One thing has one name everywhere: not Remove, Delete and Discard for the same action.
- Lead with what matters: "Paid until 3 May", not "Please note that your plan…".
- Sentence case. No exclamation marks, no capitals for emphasis.
- Cut words that every product uses: seamless, powerful, effortless, unlock, elevate.
- Numbers are true and have a unit; no invented figures or quotes.
- Whole sentences with placeholders and plural forms, never glued parts (`fe-i18n`).

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`ux/button-verb`](../../rules/ux/button-verb/rule.md) | moderate | a person | A button names its action with a verb and an object: "Send invoice", not "OK" or "Submit". |
| [`ux/plain-errors`](../../rules/ux/plain-errors/rule.md) | serious | a person | An error text says how to fix the field, in the words of its label, without blame. |
| [`a11y/link-text`](../../rules/a11y/link-text/rule.md) | moderate | audit | Link text says where the link goes; "click here", "read more" and "here" do not. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-microcopy
```

It works together with [`fe-i18n`](fe-i18n.md).

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-microcopy/)
