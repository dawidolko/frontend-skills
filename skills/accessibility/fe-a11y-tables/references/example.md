# Worked example: a price list that says its columns

The task: "Show the prices of our repairs."

## Bad

```html
<table>
  <tr><td><b>Repair</b></td><td><b>Price</b></td><td><b>Time</b></td></tr>
  <tr><td>Chair leg</td><td>40 zł</td><td>2 days</td></tr>
  <tr><td>Lamp cable</td><td>25 zł</td><td>1 day</td></tr>
</table>
```

The audit reports `a11y/table-headers`. A person or the agent checks `a11y/table-caption`.

## Good

```html
<table>
  <caption>Repairs, prices with tax</caption>
  <thead>
    <tr><th scope="col">Repair</th><th scope="col">Price</th><th scope="col">Time</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Chair leg</th><td>40 zł</td><td>2 days</td></tr>
    <tr><th scope="row">Lamp cable</th><td>25 zł</td><td>1 day</td></tr>
  </tbody>
</table>
```

## Why

- Bold text looks like a heading only to the eye. With `th` a screen reader says "Lamp cable, Price, 25 zł" instead of "25 zł".
- `scope` settles which cells a heading belongs to.
- The caption names the table in the list of tables, and it is the right place for "with tax".

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `a11y/table-headers`.
- [ ] Cover everything except one cell: its row and column headings still explain it.
- [ ] At 320 px the table scrolls inside its own box, and that box can be reached with Tab.
- [ ] A table that can be sorted has a button in the heading and `aria-sort` on the `th`.
