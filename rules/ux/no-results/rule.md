---
id: ux/no-results
title: A search without results repeats the query, says what to change and offers a way on.
severity: moderate
check: manual
applies:
  - html
  - angular
  - vue
  - svelte
  - astro
  - jsx
skill: fe-search-ux
since: 1.0.0
sources:
  - title: U.S. Web Design System, Search
    url: https://designsystem.digital.gov/components/search/
  - title: MDN, the Generic Section element search
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/search
---

## Why

"0 results" is a dead end at the moment the person told you exactly what they want. Often the cause is small: a typing mistake, another word for the same thing, or a filter left on from before.

## Fix

Keep the query in the field, tolerate typing mistakes and accents, and search again without the filters: "Nothing for 'tetn' in Tents. 14 results in all categories." Offer the nearest categories or a contact. Log these queries: they are the list of what your visitors miss.

## Examples

```html
<h1>No results for "tetn"</h1>
<p>Did you mean <a href="/search?q=tent">tent</a>? You can also <a href="/search?q=tetn">search without the filters</a>.</p>
```
