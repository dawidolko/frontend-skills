# Data table reference

Depth for `fe-data-tables`; screen reader details are in `fe-a11y-tables`. Versions checked 2026-12-30: TanStack Table 9.3.

## Table, grid or list

| Need | Element |
| --- | --- |
| Compare values across rows | `<table>` |
| Open one of many things | `<ul>` of cards or rows |
| Edit cells like a spreadsheet | `role="grid"` with arrow keys (APG Grid); expensive, only when needed |
| Name and value of one thing | `<dl>` |

## Base

```html
<div class="table-scroll" role="region" aria-labelledby="orders-caption" tabindex="0">
  <table>
    <caption id="orders-caption">Orders in December</caption>
    <thead>
      <tr>
        <th scope="col">Order</th>
        <th scope="col" aria-sort="descending"><button type="button">Date <span aria-hidden="true">↓</span></button></th>
        <th scope="col" class="num">Total, €</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row"><a href="/orders/4821">4821, Ola Nowak</a></th>
        <td><time datetime="2026-12-29">29 Dec</time></td>
        <td class="num">1,284.50</td>
      </tr>
    </tbody>
  </table>
</div>
```

```css
.table-scroll { overflow-x: auto; }
table { border-collapse: collapse; inline-size: 100%; }
th, td { padding: 0.625rem 0.75rem; text-align: start; vertical-align: baseline; }
.num { text-align: end; font-variant-numeric: tabular-nums; }
tbody tr { border-block-end: 1px solid var(--border); }
thead th { position: sticky; inset-block-start: 0; background: var(--surface); }
```

A sticky header sticks to the nearest scrolling box. A wrapper with `overflow-x: auto` is one, so give it a height with its own vertical scroll, or let the page scroll and drop the wrapper on wide screens.

## Density and lines

| Density | Row height | For |
| --- | --- | --- |
| Compact | 32 to 36px | daily work with a mouse |
| Normal | 40 to 48px | most products |
| Roomy | 56px | rows with a picture, touch |

One thin line between rows is enough. Do not add stripes on top of lines, hover and selection colours.

## Small screens

| Task on the phone | Form |
| --- | --- |
| Compare | scroll sideways, first column `position: sticky; inset-inline-start: 0`, a shadow that shows there is more |
| Find one and open it | two-line rows: name and total on top, date and state below |
| Check a few numbers | fewer columns, chosen by you, with "All columns" |

Changing `display` of table elements in CSS can remove the table from the accessibility tree. Render a list instead of a restyled table, or test with a screen reader.

## Sorting, selection, actions

- First click sorts in the useful direction: numbers and dates descending, names ascending.
- Compare text with `Intl.Collator`, numbers as numbers, empty values last in both directions.
- Header checkbox: none, some (`indeterminate`), all on this page. Then a line: "20 selected. Select all 312".
- The bar with bulk actions appears without moving the rows under the pointer.
- "Delete 3 orders" asks or can be undone (`fe-ui-states`).
- The menu of a row is a button "Actions for order 4821".

## Long lists [perf/virtualize-long-lists]

1. Page on the server: 25 to 100 rows, with page, sort and filter in the address.
2. For a log or a timeline, load by cursor and keep the position on return.
3. Only then render a window of rows. The browser's own search, printing and screen readers see just that window: set `aria-rowcount` on the table and `aria-rowindex` on rows, and offer an export.

## TanStack Table 9 (React)

Version 9 takes only the features you name, so the bundle holds only those, and `useReactTable` became `useTable`.

```tsx
import { createColumnHelper, createSortedRowModel, FlexRender, rowSortingFeature, sortFn_basic, tableFeatures, useTable } from '@tanstack/react-table'

const features = tableFeatures({ rowSortingFeature, sortedRowModel: createSortedRowModel(), sortFns: { basic: sortFn_basic } })
const column = createColumnHelper<typeof features, Order>()
const columns = column.columns([
  column.accessor('id', { header: 'Order' }),
  column.accessor('total', { header: 'Total, €', sortFn: 'basic', cell: (info) => money.format(info.getValue()) })
])

export function Orders({ data }: { data: Order[] }) {
  const table = useTable({ features, columns, data })
  return table.getRowModel().rows.map((row) => (
    <tr key={row.id}>{row.getAllCells().map((cell) => <td key={cell.id}><FlexRender cell={cell} /></td>)}</tr>
  ))
}
```

The library gives you state and no markup: roles, `aria-sort` and labels stay your work. `data` and `columns` must keep the same reference between renders.

## Sources

- GOV.UK Design System, Table: https://design-system.service.gov.uk/components/table/
- W3C WAI, Tables tutorial: https://www.w3.org/WAI/tutorials/tables/
- ARIA APG, Sortable table example: https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/
- TanStack Table: https://tanstack.com/table/latest
- MDN, aria-rowcount: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-rowcount
- web.dev, How large DOM sizes affect interactivity: https://web.dev/articles/dom-size-and-interactivity
