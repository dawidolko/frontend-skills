<!-- Written by tools/docs.mjs from skills/accessibility/fe-a11y-tabs-accordion/SKILL.md. Change the skill, not this page. -->

# Tabs and accordions (`fe-a11y-tabs-accordion`)

Builds tabs, accordions and FAQ sections with the right roles, states and keyboard model (WAI-ARIA APG Tabs and Accordion patterns), preferring details and summary where they fit. Use when building tabs, segmented views, an accordion, collapsible sections or an FAQ in any stack, or when asked "should this be tabs or an accordion".

| | |
| --- | --- |
| Area | Accessibility |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` and more |
| Size (estimated tokens) | 79 always, 866 when used, 350 and 1218 for the reference |
| Source | [SKILL.md](../../skills/accessibility/fe-a11y-tabs-accordion/SKILL.md), [example.md](../../skills/accessibility/fe-a11y-tabs-accordion/references/example.md), [tabs-accordion.md](../../skills/accessibility/fe-a11y-tabs-accordion/references/tabs-accordion.md) |

## What it tells the agent

- Tabs use `tablist` > `tab`, each tab with `aria-selected` and `aria-controls`, each panel `tabpanel` with `aria-labelledby` (a11y/tabs-selected).
- A tab list is one Tab stop: roving `tabindex`, arrow keys, Home and End (a11y/tabs-keyboard).
- Accordion headers are `<button aria-expanded>` inside a heading, or `<summary>` in `<details>` (a11y/accordion-header).
- Open and closed state is exposed, never only a CSS class (a11y/state-exposed).
- Headers and tabs are buttons, never clickable `div`s (a11y/no-click-on-static).
- Give a `tabpanel` `tabindex="0"` when its first content is not focusable.
- Use `<details name="group">` for a one-open-at-a-time accordion before writing script.
- Tabs that change the URL or load a page are links in a `<nav>`, not tabs.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`a11y/tabs-selected`](../../rules/a11y/tabs-selected/rule.md) | serious | audit | Every role="tab" carries aria-selected, true on the active tab and false on the others. |
| [`a11y/tabs-keyboard`](../../rules/a11y/tabs-keyboard/rule.md) | serious | a person | A tab list is one Tab stop; Left and Right Arrow (Up and Down when vertical), Home and End move between tabs. |
| [`a11y/accordion-header`](../../rules/a11y/accordion-header/rule.md) | moderate | a person | Each accordion header is a button with aria-expanded inside a heading of the right level; or use details and summary. |
| [`a11y/state-exposed`](../../rules/a11y/state-exposed/rule.md) | serious | a person | Custom toggles, disclosures and selections expose their state (aria-expanded, aria-pressed, aria-checked, aria-selected). |
| [`a11y/no-click-on-static`](../../rules/a11y/no-click-on-static/rule.md) | serious | audit | A click handler belongs on a button or link; a static element with one also needs a role, tabindex and a key handler. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-a11y-tabs-accordion
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-a11y-tabs-accordion/)
