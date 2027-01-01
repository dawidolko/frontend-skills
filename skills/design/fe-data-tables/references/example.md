# Worked example: invoices that can be compared

The task: "Show the invoices of the year, about 200 rows."

## Bad

```html
<style>
  table { width: 100%; max-width: 44rem; border-radius: 16px; background: #ffffff; box-shadow: 0 10px 30px rgb(0 0 0 / 10%); font-family: Inter, system-ui, sans-serif; text-align: center; }
  td { padding: 18px; border: 1px solid #eeeeee; }
  tr:first-child { background: linear-gradient(90deg, #6366f1, #a855f7); color: #ffffff; }
  .pill { padding: 4px 12px; border-radius: 999px; background: #dcfce7; }
</style>
<table>
  <tr><td>Number</td><td>Customer</td><td>Amount</td><td>Status</td></tr>
  <tr><td>FV/2027/118</td><td>Hotel Orzeł</td><td>1240.5 PLN</td><td><span class="pill">🟢</span></td></tr>
  <tr><td>FV/2027/117</td><td>Szkoła nr 5</td><td>86 PLN</td><td><span class="pill">🔴</span></td></tr>
  <tr><td>FV/2027/116</td><td>Ewa Lis</td><td>12480.00 PLN</td><td><span class="pill">🟢</span></td></tr>
</table>
```

The audit reports `a11y/table-headers`. A person or the agent checks `design/numeric-align`, `a11y/no-color-only`.

## Good

```html
<style>
  .invoices { --ink: #1a1f26; --quiet: #57606c; --line: #dfe3e8; --act: #0a5487; --late: #a32014; max-width: 52rem; padding: 1.25rem; background: #ffffff; color: var(--ink); font: 0.9375rem/1.4 "Public Sans", system-ui, sans-serif; }
  .invoices h3 { margin: 0 0 0.75rem; font-size: 1.375rem; }
  .views { display: flex; gap: 1.25rem; margin: 0; padding: 0; border-bottom: 1px solid var(--line); list-style: none; }
  .views a { display: block; padding: 0.625rem 0; color: var(--quiet); text-decoration: none; }
  .views [aria-current] { border-bottom: 3px solid var(--act); color: var(--ink); font-weight: 700; }
  .scroll { overflow-x: auto; }
  .invoices table { width: 100%; border-collapse: collapse; }
  .invoices :is(th, td) { padding: 0.6875rem 0.75rem; border-bottom: 1px solid var(--line); text-align: start; white-space: nowrap; }
  .invoices :is(th, td):first-child { padding-inline-start: 0; }
  .invoices :is(th, td):last-child { padding-inline-end: 0; }
  .invoices thead th { color: var(--quiet); font-weight: 600; }
  .invoices .sum { text-align: end; font-variant-numeric: tabular-nums; }
  .invoices tbody tr:hover { background: #f1f5f8; }
  .invoices tbody a { color: var(--act); font-weight: 600; }
  .invoices .late { color: var(--late); font-weight: 700; }
  .invoices tfoot :is(th, td) { border-bottom: 0; border-top: 2px solid var(--ink); font-weight: 700; }
  .invoices footer a { color: var(--act); font-weight: 600; }
  .invoices footer { display: flex; justify-content: space-between; margin-top: 0.75rem; color: var(--quiet); }
</style>
<section class="invoices" aria-labelledby="inv">
  <h3 id="inv">Invoices, January 2027</h3>
  <nav aria-label="Invoices by state"><ul class="views"><li><a href="?state=all" aria-current="page">All 214</a></li><li><a href="?state=due">To be paid 12</a></li><li><a href="?state=late">Late 3</a></li></ul></nav>
  <div class="scroll" tabindex="0" role="region" aria-labelledby="inv"><table>
    <thead><tr><th scope="col">Number</th><th scope="col">Customer</th><th scope="col">State</th><th scope="col" class="sum">Amount, zł</th></tr></thead>
    <tbody>
      <tr><th scope="row"><a href="/invoices/118">118/2027</a></th><td>Hotel Orzeł</td><td>Paid 13 January</td><td class="sum">1,240.50</td></tr>
      <tr><th scope="row"><a href="/invoices/117">117/2027</a></th><td>Szkoła nr 5</td><td class="late">9 days late</td><td class="sum">86.00</td></tr>
      <tr><th scope="row"><a href="/invoices/116">116/2027</a></th><td>Ewa Lis</td><td>Due 21 January</td><td class="sum">12,480.00</td></tr>
      <tr><th scope="row"><a href="/invoices/115">115/2027</a></th><td>Pracownia Ruda</td><td>Paid 11 January</td><td class="sum">318.90</td></tr>
    </tbody>
    <tfoot><tr><th scope="row" colspan="3">These four</th><td class="sum">14,125.40</td></tr></tfoot>
  </table></div>
  <footer><span>1 to 4 of 214</span><a href="?page=2">Next page</a></footer>
</section>
```

## Why

- Amounts are compared by their digits: on the right, with the same number of decimals and `font-variant-numeric: tabular-nums`.
- A green or red dot says nothing to somebody who does not tell them apart. The words also say when it is due.
- Only what is late has a colour. When every row has a bright label, none of them calls.
- Lines between the rows are enough. A grid with boxes adds ink to every cell and says nothing.
- `th` with `scope` lets a screen reader say which column and which invoice a number belongs to.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `a11y/table-headers`.
- [ ] The heading stays visible while scrolling, and does not cover the row with the focus.
- [ ] Sorting and filters are in the address.
- [ ] On a phone the two most important columns are visible without scrolling sideways.
