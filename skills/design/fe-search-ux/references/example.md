# Worked example: a search that finds nothing, politely

The task: "Show the results of a search in the shop."

## Bad

```jsx
export const Results = ({ found }) => (
  <>
    <input placeholder="Search..." />
    {found.length === 0 ? <p>No results</p> : found.map((p) => <a key={p.id} href={p.url}>{p.name}</a>)}
  </>
)
```

The audit reports `a11y/input-label`. A person or the agent checks `ux/no-results`, `ux/filters-visible`, `ux/search-suggestions`.

## Good

```jsx
export const Results = ({ query, found, near, filters }) => (
  <search>
    <form action="/search">
      <label htmlFor="q">Search the shop</label>
      <input id="q" type="search" name="q" defaultValue={query} />
      <button type="submit">Search</button>
    </form>
    <p role="status">{found.length} products for "{query}"{filters.length > 0 && `, only ${filters.join(', ')}`}</p>
    {found.length > 0 ? (
      <ul>{found.map((p) => <li key={p.id}><a href={p.url}>{p.name}</a></li>)}</ul>
    ) : (
      <>
        <p>Try fewer words. Lamps are listed by their shape, not by their number.</p>
        {filters.length > 0 && <a href={`/search?q=${encodeURIComponent(query)}`}>Search without the filters</a>}
        <h2>Close to your words</h2>
        <ul>{near.map((p) => <li key={p.id}><a href={p.url}>{p.name}</a></li>)}</ul>
      </>
    )}
  </search>
)
```

## Why

- The words stay in the field, so they can be corrected instead of typed again.
- An empty result says what was searched and gives three ways on: other words, without filters, something close.
- An active filter that is not visible looks like a shop with few products.
- The query is in the address, so the result can be sent to somebody and the back button works.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `a11y/input-label`.
- [ ] Search with a typing mistake, in small letters and without Polish signs: "lozko" finds "łóżko".
- [ ] Go to a product and back: the results and the place in them are the same.
- [ ] The number of results is announced without moving the focus.
