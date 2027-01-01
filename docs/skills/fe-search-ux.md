<!-- Written by tools/docs.mjs from skills/design/fe-search-ux/SKILL.md. Change the skill, not this page. -->

# Search and filters (`fe-search-ux`)

Designs and builds search that finds things - the search field, suggestions while typing, result lists, sorting, filters with counts, active filter chips, and helpful pages when nothing matches. Use when adding a search box, autocomplete, a command palette, a results page, faceted filters or sorting, or when people say they cannot find something that exists.

| | |
| --- | --- |
| Area | Design and UX |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` |
| Size (estimated tokens) | 70 always, 714 when used, 1657 and 1312 for the reference |
| Source | [SKILL.md](../../skills/design/fe-search-ux/SKILL.md), [example.md](../../skills/design/fe-search-ux/references/example.md), [search.md](../../skills/design/fe-search-ux/references/search.md) |

## What it tells the agent

- Search is a form sent with GET inside `<search>`, so that Enter works without a script and the result has an address.
- The field has a visible label or a clear accessible name; the query stays in it on the results page.
- Suggestions follow the last keystroke, cancel older requests, and never take over Enter (ux/search-suggestions).
- Suggestions are a combobox with the keys of the APG (`fe-a11y-combobox`).
- Announce the number of results in a status element.
- Active filters are visible, removable one by one, and live in the query string (ux/filters-visible).
- Show how many results a filter value has; hide or disable values with none.
- No results: repeat the query, suggest a correction, search without filters, offer a way on (ux/no-results).
- Forgive accents, capitals, plural forms, word order and typing mistakes.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`ux/search-suggestions`](../../rules/ux/search-suggestions/rule.md) | moderate | a person | Suggestions complete the query, follow the last keystroke and never take over the Enter key. |
| [`ux/no-results`](../../rules/ux/no-results/rule.md) | moderate | a person | A search without results repeats the query, says what to change and offers a way on. |
| [`ux/filters-visible`](../../rules/ux/filters-visible/rule.md) | moderate | a person | Active filters are visible, removable one by one, and kept in the address. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-search-ux
```

It works together with [`fe-a11y-combobox`](fe-a11y-combobox.md).

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-search-ux/)
