# Worked example: invoices that can be compared

The task: "Show the invoices of the year, about 2,000 rows."

## Bad

```jsx
export const Invoices = ({ rows }) => (
  <table>
    <tbody>
      <tr><td>Number</td><td>Amount</td><td>Paid</td></tr>
      {rows.map((r) => <tr key={r.id}><td>{r.number}</td><td>{r.amount}</td><td>{r.paid ? '🟢' : '🔴'}</td></tr>)}
    </tbody>
  </table>
)
```

The audit reports `a11y/table-headers`. A person or the agent checks `design/numeric-align`, `perf/virtualize-long-lists`.

## Good

```jsx
const money = new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN' })

export const Invoices = ({ rows, page, pages, total }) => (
  <>
    <table>
      <caption>Invoices, {total}, page {page} of {pages}</caption>
      <thead>
        <tr><th scope="col">Number</th><th scope="col" className="number">Amount</th><th scope="col">State</th></tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.id}><th scope="row"><a href={`/invoices/${r.id}`}>{r.number}</a></th><td className="number">{money.format(r.amount)}</td><td>{r.paid ? 'Paid' : `Due ${r.due}`}</td></tr>
        ))}
      </tbody>
    </table>
    <nav aria-label="Pages of invoices">{page < pages && <a href={`?page=${page + 1}`}>Next page</a>}</nav>
  </>
)
```

## Why

- Amounts are compared by their digits. `.number` aligns them to the right with `font-variant-numeric: tabular-nums`.
- A green or red dot says nothing to somebody who does not tell them apart. The words also say when it is due.
- 2,000 rows are slow to draw and nobody reads them. The server sends a page, and search and filters do the rest.
- `th` with `scope` lets a screen reader say which column and which invoice a number belongs to.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `a11y/table-headers`.
- [ ] The heading stays visible while scrolling, and does not cover the row with the focus.
- [ ] Sorting and filters are in the address.
- [ ] On a phone the two most important columns are visible without scrolling sideways.
