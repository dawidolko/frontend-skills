# Worked example: a grid of cards

The task: "Show the workshop's things in columns."

## Bad

```css
.card { float: left; width: 33.33%; height: 220px; margin-right: 16px; }
.card:nth-child(3n) { margin-right: 0; }
.card p { height: 48px; overflow: hidden; }
```

The audit reports `css/no-fixed-height-text`, `css/no-float-layout`.

## Good

```css
.cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr)); gap: 1rem; }
.card { display: flex; flex-direction: column; }
.card p { flex: 1; }
```

## Why

- The grid counts the columns itself: one on a phone, four on a wide screen, with no media query.
- `gap` puts space between the cards only. The old margin needed an exception for every third one.
- A fixed height cuts the text as soon as somebody makes it bigger or translates it.
- `min(100%, 16rem)` keeps one column from being wider than a narrow screen.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `css/no-float-layout` and no `css/no-fixed-height-text`.
- [ ] Put a text three times as long into one card: nothing is cut and the row stays even.
- [ ] At 320, 768 and 1440 px the last row is not a single lost card stretched over the page.
- [ ] Space between things comes from `gap`, space inside them from `padding`.
