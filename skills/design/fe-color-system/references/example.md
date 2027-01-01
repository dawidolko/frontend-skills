# Worked example: colours with jobs

The task: "Show the state of each parcel, also in dark mode."

## Bad

```html
<style>
  .list { max-width: 30rem; margin: 0; padding: 20px; border-radius: 16px; background: #000000; color: #ffffff; font-family: Inter, system-ui, sans-serif; list-style: none; }
  .list li { display: flex; justify-content: space-between; padding: 12px 0; }
  .ok { color: #00ff00; }
  .wait { color: #ffff00; }
  .late { color: #ff0000; }
  .light { background: #ffffff; color: #000000; }
</style>
<ul class="list"><li>PL-4471 <b class="ok">●</b></li><li>PL-4472 <b class="wait">●</b></li><li>PL-4475 <b class="late">●</b></li></ul>
<ul class="list light"><li>PL-4471 <b class="ok">●</b></li><li>PL-4472 <b class="wait">●</b></li><li>PL-4475 <b class="late">●</b></li></ul>
```

The audit finds nothing here, because no script can judge it. A person or the agent checks `design/colour-roles`, `a11y/non-text-contrast`, `a11y/no-color-only`.

## Good

```html
<style>
  .parcels { color-scheme: light; --paper: #ffffff; --ink: #1a2230; --quiet: #566075; --line: #dde1e8; --ok: #0f5c3a; --ok-paper: #e0f2e7; --wait: #6b4700; --wait-paper: #fbedc8; --late: #9b1c1c; --late-paper: #fde4e1; }
  .parcels.night { color-scheme: dark; --paper: #1c2330; --ink: #eceff5; --quiet: #a9b3c4; --line: #364053; --ok: #9be0b9; --ok-paper: #173a2a; --wait: #f3d48a; --wait-paper: #3d3013; --late: #ffb9b0; --late-paper: #4a1f1f; }
  .pair { display: grid; grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr)); max-width: 46rem; }
  .parcels { padding: 1.25rem; background: var(--paper); color: var(--ink); font: 1rem/1.4 "IBM Plex Sans", system-ui, sans-serif; }
  .parcels h3 { margin: 0 0 0.5rem; font-size: 1.125rem; }
  .parcels ul { margin: 0; padding: 0; list-style: none; }
  .parcels li { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 0.75rem; padding: 0.75rem 0; border-top: 1px solid var(--line); }
  .parcels small { display: block; color: var(--quiet); font-size: 0.875rem; }
  .state { padding: 0.1875rem 0.5rem; border-radius: 0.1875rem; font-size: 0.875rem; font-weight: 600; }
  .ok { background: var(--ok-paper); color: var(--ok); }
  .wait { background: var(--wait-paper); color: var(--wait); }
  .late { background: var(--late-paper); color: var(--late); }
</style>
<div class="pair">
  <section class="parcels"><h3>Parcels, by day</h3>
    <ul><li><span>Lublin <small>PL-4471</small></span><b class="state ok">Delivered 9:12</b></li><li><span>Kraków <small>PL-4472</small></span><b class="state wait">At the locker</b></li><li><span>Mielec <small>PL-4475</small></span><b class="state late">A day late</b></li></ul></section>
  <section class="parcels night"><h3>Parcels, at night</h3>
    <ul><li><span>Lublin <small>PL-4471</small></span><b class="state ok">Delivered 9:12</b></li><li><span>Kraków <small>PL-4472</small></span><b class="state wait">At the locker</b></li><li><span>Mielec <small>PL-4475</small></span><b class="state late">A day late</b></li></ul></section>
</div>
```

## Why

- Full yellow on white cannot be seen, and full red and green look the same to one man in twelve. A state needs a word; the colour only helps.
- The names say the job: paper, ink, line, late. The dark theme changes the values, and no component has to know.
- Each state has a pair, a light paper and a dark ink of one hue, so the text always reaches 4.5:1.
- White on pure black glares. The dark paper has a little blue in it, and the colours are calmer there than in the light.
- `color-scheme` turns the fields, the scrollbars and the default colours dark as well.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills contrast "#5c4300" "#fff3cd"` passes, and so does the dark pair.
- [ ] Each role has a value in both themes.
- [ ] A warning is not only yellow: it has a word or an icon.
- [ ] `npx github:dawidolko/frontend-skills review` shows no colour that differs from a token by a hair.
