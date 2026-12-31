---
name: fe-search-ux
description: Designs and builds search that finds things - the search field, suggestions while typing, result lists, sorting, filters with counts, active filter chips, and helpful pages when nothing matches. Use when adding a search box, autocomplete, a command palette, a results page, faceted filters or sorting, or when people say they cannot find something that exists.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: Search and filters
  area: design
  lane: A
  requires: web
  globs: "**/*.html **/*.jsx **/*.tsx **/*.vue **/*.svelte **/*.astro"
  rules: "ux/search-suggestions ux/no-results ux/filters-visible"
  version: 1.1.0
---

# Search and filters

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

- Search is a form sent with GET inside `<search>`, so that Enter works without a script and the result has an address.
- The field has a visible label or a clear accessible name; the query stays in it on the results page.
- Suggestions follow the last keystroke, cancel older requests, and never take over Enter (ux/search-suggestions).
- Suggestions are a combobox with the keys of the APG (`fe-a11y-combobox`).
- Announce the number of results in a status element.
- Active filters are visible, removable one by one, and live in the query string (ux/filters-visible).
- Show how many results a filter value has; hide or disable values with none.
- No results: repeat the query, suggest a correction, search without filters, offer a way on (ux/no-results).
- Forgive accents, capitals, plural forms, word order and typing mistakes.

## Do this

1. Decide what is searched, and by what words people will try. Collect real queries when there are any.
2. Build the form and the results page on the server first. Suggestions and filtering without a reload come on top.
3. Show in each result why it matches: title, one line of context with the words marked, the kind, a picture when it helps.
4. Put filters beside the results on wide screens; on a phone in a sheet whose button says "Show 48 results".
5. Keep the state in the address: `?q=tent&size=2&sort=price`. Read it on load, write it on change.
6. Log queries without results and queries without a click, without personal data, and look at the list every month.

## Check

- `npx github:dawidolko/frontend-skills audit --changed` checks combobox markup and names of fields.
- By hand: type fast on a slow connection and watch for an old list; misspell a word; combine two filters until nothing is left; send the address to another browser.

## References

- [references/search.md](references/search.md): markup of the form, a suggestion list with cancelled requests, accents in small lists, filter behaviour, command palettes and the empty result. Read it when you build search, suggestions or filters.
- [references/example.md](references/example.md): a search that finds nothing, politely, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
