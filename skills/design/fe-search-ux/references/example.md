# Worked example: a search that finds nothing, politely

The task: "Show the results of a search in the shop."

## Bad

```html
<style>
  .search { padding: 32px; background: #ffffff; font-family: Inter, system-ui, sans-serif; text-align: center; }
  .search input { width: 80%; padding: 16px 24px; border: 0; border-radius: 999px; background: #f3f4f6; }
  .search i { display: block; margin: 32px 0 8px; font-size: 48px; font-style: normal; }
  .search p { color: #9ca3af; }
</style>
<div class="search">
  <input placeholder="Search...">
  <i>🔍</i>
  <h3>No results found</h3>
  <p>Please try again later.</p>
</div>
```

The audit reports `a11y/input-label`, `css/rem-units`. A person or the agent checks `ux/no-results`, `ux/filters-visible`, `ux/search-suggestions`.

## Good

```html
<style>
  .find { --ink: #1f2024; --quiet: #5d606b; --line: #dadce2; --act: #3b3f8f; max-width: 46rem; padding: 1.5rem; background: #ffffff; color: var(--ink); font: 1rem/1.45 "Hanken Grotesk", system-ui, sans-serif; }
  .find form { display: flex; gap: 0.5rem; }
  .find input { flex: 1; min-width: 0; min-height: 2.75rem; padding: 0 0.75rem; border: 1px solid #7d808c; border-radius: 0.25rem; font: inherit; }
  .find form button { padding: 0 1.25rem; border: 0; border-radius: 0.25rem; background: var(--act); color: #ffffff; font: inherit; font-weight: 700; }
  .find h3 { margin: 1.75rem 0 0.75rem; font-size: 1.5rem; line-height: 1.2; letter-spacing: -0.015em; }
  .only { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; margin: 0; }
  .only a { color: var(--act); font-weight: 600; }
  .only button { min-height: 2.25rem; padding: 0 0.75rem; border: 1px solid var(--line); border-radius: 0.25rem; background: #f3f4f7; color: inherit; font: inherit; }
  .only button::after { content: " ×"; color: var(--quiet); }
  .find h4 { margin: 1.75rem 0 0; font-size: 1.0625rem; }
  .near { margin: 0; padding: 0; list-style: none; }
  .near li { border-bottom: 1px solid var(--line); }
  .near a { display: grid; grid-template-columns: 5rem minmax(0, 1fr) auto; align-items: center; gap: 1rem; padding: 0.875rem 0; color: inherit; text-decoration: none; }
  .near a:hover b { text-decoration: underline; }
  .near svg { width: 100%; height: auto; }
  .near small { display: block; color: var(--quiet); font-size: 0.9375rem; }
</style>
<search class="find">
  <form action="/search"><input type="search" name="q" aria-label="Search the shop" value="lozko 140"><button type="submit">Search</button></form>
  <h3 role="status">No bed 140 cm wide in oak</h3>
  <p class="only">You see only <button type="button" aria-label="Remove the filter oak">oak</button> <button type="button" aria-label="Remove the filter up to 2,000 zł">up to 2,000 zł</button> <a href="/search?q=lozko+140">Show all 11 beds of this width</a></p>
  <h4>Close to it</h4>
  <ul class="near">
    <li><a href="/beds/bor-160"><svg viewBox="0 0 80 50" aria-hidden="true"><path d="M8 4h64v42H8z" fill="#e3e4f1"/><path d="M12 8h26v10H12zm30 0h26v10H42z" fill="#3b3f8f"/></svg><span><b>Bór, oak</b><small>160 cm, 20 cm wider than you asked</small></span><span>1,890 zł</span></a></li>
    <li><a href="/beds/las-140"><svg viewBox="0 0 80 50" aria-hidden="true"><path d="M12 4h56v42H12z" fill="#e3e4f1"/><path d="M16 8h22v10H16zm26 0h22v10H42z" fill="#3b3f8f"/></svg><span><b>Las, ash</b><small>140 cm, looks much like oak</small></span><span>1,640 zł</span></a></li>
  </ul>
</search>
```

## Why

- The words stay in the field, so they can be corrected instead of typed again.
- The heading says what was not found. The cause is one line below: two filters, each with a way to remove it.
- An active filter that is not visible looks like a shop with few products.
- Something close is better than nothing, when it says honestly how it differs: wider, or another wood.
- The query is in the address, so the result can be sent to somebody and the back button works.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `a11y/input-label`.
- [ ] Search with a typing mistake, in small letters and without Polish signs: "lozko" finds "łóżko".
- [ ] Go to a product and back: the results and the place in them are the same.
- [ ] The number of results is announced without moving the focus.
