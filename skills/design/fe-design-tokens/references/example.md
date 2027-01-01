# Worked example: one card, two brands

The task: "The climbing wall buys the same ticket page as the pool. Give it their look."

## Bad

```html
<style>
  :root { --blue: #0b57d0; --blue-2: #0b57d0; --button-blue-new: #0c58d1; }
  .pass { max-width: 20rem; padding: 18px; border: 1px solid #e5e7eb; border-radius: 13px; background: #ffffff; font-family: Inter, system-ui, sans-serif; }
  .pass b { color: #0b57d0; }
  .pass button { padding: 11px 19px; border: 0; border-radius: 9px; background: var(--blu); font: inherit; }
</style>
<div class="pass"><b>Ten visits</b><p>Use them within three months.</p><button type="button">Buy for 180 zł</button></div>
```

The audit reports `css/design-tokens`. A person or the agent checks `css/token-tiers`.

## Good

```html
<style>
  .pool { --green-700: #0b6157; --action: var(--green-700); --on-action: #ffffff; --surface: #e5f3f0; --text: #10302c; --corner: 1.25rem; --type: "Figtree", system-ui, sans-serif; }
  .climb { --yellow-400: #f7c600; --action: var(--yellow-400); --on-action: #1d1a10; --surface: #26241f; --text: #f6f3ea; --corner: 0; --type: "Barlow Condensed", system-ui, sans-serif; }
  .brands { display: grid; grid-template-columns: repeat(auto-fit, minmax(17rem, 1fr)); gap: 1rem; max-width: 46rem; }
  .pass { padding: 1.5rem; border-radius: var(--corner); background: var(--surface); color: var(--text); font: 1.125rem/1.4 var(--type); }
  .pass h3 { margin: 0 0 2.5rem; font-size: 1rem; font-weight: 600; }
  .pass b { display: block; font-size: 2.75rem; line-height: 1; letter-spacing: -0.02em; }
  .pass p { margin: 0.5rem 0 1.5rem; }
  .pass button { padding: 0.75rem 1.25rem; border: 0; border-radius: calc(var(--corner) * 0.6); background: var(--action); color: var(--on-action); font: inherit; font-weight: 700; }
</style>
<div class="brands">
  <section class="pool"><div class="pass"><h3>Pływalnia Fala</h3><b>10 visits</b><p>Three months to use them.</p><button type="button">Buy for 180 zł</button></div></section>
  <section class="climb"><div class="pass"><h3>Ścianka Uchwyt</h3><b>10 visits</b><p>Three months to use them.</p><button type="button">Buy for 180 zł</button></div></section>
</div>
```

## Why

- `--blue` says what it looks like today. `--action` says when to use it, and survives a second brand.
- The card is written once. Only the second level of names changes: action, surface, text, corner, type.
- Three names for one value mean that a change reaches a third of the places.
- `var(--blu)` has a typing mistake. CSS says nothing and the button has lost its colour.
- The raw value has a name of its own, but components use only the second level.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `css/token-typo` and no `css/design-tokens`.
- [ ] Change `--blue-600`: every action on the page changes, and nothing else.
- [ ] Each token is used at least once. One that is not is removed.
- [ ] Design files and code use the same names, for example through `tokens.json`.
