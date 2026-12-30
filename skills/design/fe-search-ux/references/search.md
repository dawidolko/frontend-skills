# Search and filter reference

Depth for `fe-search-ux`; the full keyboard model is in `fe-a11y-combobox`.

## The form

```html
<search>
  <form action="/search" method="get">
    <label for="q">Search tents, shoes and guides</label>
    <input id="q" name="q" type="search" enterkeyhint="search" autocomplete="off">
    <button type="submit">Search</button>
  </form>
</search>
```

`<search>` has the landmark role `search` and is Baseline Widely available. For older browsers put `role="search"` on the form instead; do not use both.

- The field is wide enough for 25 to 30 characters.
- An icon alone may open the search on a phone; it needs a name and it moves focus into the field.
- A single-key shortcut such as `/` needs a way to switch it off, or works only while focus is in the search (WCAG 2.1.4).

## Suggestions [ux/search-suggestions]

| Kind | Example | On choice |
| --- | --- | --- |
| Query | "tent for two" | searches for it |
| Thing | "Ridge 2, tent, €289" | opens it |
| Category | "tent in Shoes" | searches there |
| Recent | "gas stove" | searches; with a way to delete the history |

```js
let controller
const suggest = debounce(async (query) => {
  controller?.abort()
  if (query.trim().length < 2) return close()
  const mine = (controller = new AbortController())
  try {
    const res = await fetch(`/suggest?q=${encodeURIComponent(query)}`, { signal: mine.signal })
    if (!res.ok) return close()
    const items = await res.json()
    if (mine === controller) open(items)
  } catch (error) {
    if (error.name !== 'AbortError') close()
  }
}, 200)
input.addEventListener('input', () => suggest(input.value))
```

- A failed suggestion is silent: the search itself still works.
- Nothing is selected when the list opens. Down selects the first, Escape closes and keeps the text, Enter without a selection sends the form.
- Ignore keys while `event.isComposing` is true; Japanese, Chinese and Korean input would break.
- Mark the matching part with `<mark>` through text nodes, never through HTML built from the query.
- Announce "5 suggestions" politely, after the person stopped typing.

## Small lists without a server

A list that is already loaded can be searched in the browser:

```js
const plain = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').replace(/ł/gi, 'l').toLowerCase()
const words = plain(query).split(/\s+/).filter(Boolean)
const hits = items.filter((item) => words.every((w) => item.index.includes(w)))
```

`item.index` is prepared once: `plain()` of title, synonyms and codes. Letters such as `ł`, `ø` and `ß` do not decompose; map them by hand. Sort names with `Intl.Collator`.

## Results

- Title of the page: "tent, 48 results". Heading: `48 results for "tent"`.
- Say what the order is and offer the two or three that people use: relevance, price, newest.
- A result is one link, on its title. Everything else beside it.
- Loading a new page of results keeps the old ones visible and sets `aria-busy`.

## Filters [ux/filters-visible]

| Question | Answer |
| --- | --- |
| Apply at once or with a button? | at once when the answer is quick; with a button in a sheet on a phone |
| Several values of one kind? | "or": size 42 or 43 |
| Several kinds? | "and": size 42 and waterproof |
| Values without results? | disabled, with the count 0, so that the list does not jump |
| Many values? | the most common, "Show all 34", a small search field |
| Range? | two number fields; a slider only as an addition |

The count of a value is the number of results after choosing it, with the filters of the other kinds applied. Chips with a remove button above the results show what is active; "Clear all" appears from two chips on.

Write filters with `history.replaceState` while a slider moves and with `pushState` when a choice is made, so that the back button undoes one choice.

## No results [ux/no-results]

1. Repeat the query and the filters.
2. Offer the correction, or run it and say so: `Showing results for "tent". Search for "tetn" instead`.
3. Name the filter that empties the list and show how many results there are without it.
4. Offer categories, a contact, or a note when the thing arrives.

## Command palette

A dialog with a combobox and a list of actions. It is a shortcut for people who know the names; everything in it also exists in the menus. Show the keyboard shortcut of each action beside it. Libraries: `cmdk` for React, the Command parts of Bits UI for Svelte, the Listbox of Reka UI for Vue.

## Sources

- U.S. Web Design System, Search: https://designsystem.digital.gov/components/search/
- ARIA APG, Combobox pattern: https://www.w3.org/WAI/ARIA/apg/patterns/combobox/
- MDN, the search element: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/search
- MDN, AbortController: https://developer.mozilla.org/en-US/docs/Web/API/AbortController
- MDN, Intl.Collator: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Collator
- WCAG 2.2, Understanding SC 2.1.4: https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts.html
