---
id: ux/filters-visible
title: Active filters are visible, removable one by one, and kept in the address.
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
  - title: W3C WAI, Forms tutorial, User notification
    url: https://www.w3.org/WAI/tutorials/forms/notifications/
  - title: MDN, URLSearchParams
    url: https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams
---

## Why

On a phone the filters are behind a button. When nothing on the page says that "Size 42" is still on, people believe that the shop has only three shoes. When the filter is not in the address, the back button and a shared link lose it.

## Fix

Show each filter as a chip with its name and a remove button above the results, with the number of results next to it. Write the state into the query string and read it from there. Announce the new count in a status element.

## Examples

```html
<p role="status">12 shoes</p>
<ul class="chips">
  <li>Size 42 <button type="button" aria-label="Remove filter Size 42">×</button></li>
</ul>
```
