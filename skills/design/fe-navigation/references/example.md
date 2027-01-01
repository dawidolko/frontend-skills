# Worked example: a header where one always knows the place

The task: "Add the navigation of a shop with five parts."

## Bad

```html
<style>
  .nav { display: flex; align-items: center; justify-content: space-between; padding: 16px 24px; border-radius: 999px; background: rgb(255 255 255 / 70%); box-shadow: 0 8px 32px rgb(0 0 0 / 15%); font-family: Inter, system-ui, sans-serif; }
  .nav b { background: linear-gradient(90deg, #6366f1, #ec4899); background-clip: text; color: transparent; font-size: 22px; }
  .burger { width: 44px; height: 44px; border: 0; border-radius: 50%; background: #111827; color: #ffffff; }
</style>
<div class="nav">
  <button type="button" class="burger">☰</button>
  <b>Glina</b>
  <ul hidden>
    <li><a class="active" href="/kitchen">Kitchen</a></li>
    <li><a href="/lamps">Lamps</a></li>
  </ul>
  <button type="button" class="burger">🛒</button>
</div>
```

The audit reports `css/rem-units`, `design/emoji-icon`. A person or the agent checks `ux/visible-navigation`, `ux/current-location`, `a11y/skip-link`.

## Good

```html
<style>
  .shop { --ink: #1e1b18; --quiet: #625b54; --line: #d9d5d0; --mark: #8a1c3b; max-width: 60rem; background: #ffffff; color: var(--ink); font: 1rem/1.4 "Figtree", system-ui, sans-serif; }
  .shop a { color: inherit; text-decoration: none; }
  .shop .skip { position: absolute; transform: translateY(-200%); }
  .shop .skip:focus { transform: none; }
  .top { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem 2rem; padding: 1rem 1.5rem; }
  .top > a { font: 700 1.625rem/1 "Besley", Georgia, serif; }
  .top form { display: flex; flex: 1 1 16rem; border: 1px solid var(--quiet); }
  .top input { flex: 1; min-width: 0; min-height: 2.5rem; padding: 0 0.75rem; border: 0; font: inherit; }
  .top button { padding: 0 1rem; border: 0; background: var(--ink); color: #ffffff; font: inherit; font-weight: 600; }
  .top p { display: flex; gap: 1.25rem; margin: 0; font-weight: 600; }
  .parts { display: flex; flex-wrap: wrap; gap: 0 1.75rem; margin: 0; padding: 0 1.5rem; border-block: 1px solid var(--line); list-style: none; }
  .parts a { display: block; padding: 0.8125rem 0; border-bottom: 3px solid transparent; }
  .parts a:hover { border-color: var(--line); }
  .parts [aria-current] { border-color: var(--mark); font-weight: 700; }
  .within { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0.25rem 1.25rem; margin: 0; padding: 1rem 1.5rem; list-style: none; color: var(--quiet); }
  .within a:hover { color: var(--ink); text-decoration: underline; }
  .within [aria-current] { color: var(--ink); font-size: 1.5rem; font-weight: 700; }
</style>
<header class="shop">
  <a class="skip" href="#main">Skip to the content</a>
  <div class="top"><a href="/">Glina &amp; Dąb</a>
    <form action="/search" role="search"><input type="search" name="q" aria-label="Search the shop"><button type="submit">Search</button></form>
    <p><a href="/orders">Your orders</a><a href="/basket">Basket, 2 things</a></p></div>
  <nav aria-label="Main"><ul class="parts"><li><a href="/kitchen" aria-current="true">Kitchen</a></li><li><a href="/lamps">Lamps</a></li><li><a href="/furniture">Furniture</a></li><li><a href="/seconds">Seconds</a></li><li><a href="/delivery">Delivery</a></li></ul></nav>
  <nav aria-label="Kitchen"><ul class="within"><li><a href="/kitchen/bowls" aria-current="page">Bowls</a></li><li><a href="/kitchen/plates">Plates</a></li><li><a href="/kitchen/jugs">Jugs</a></li><li><a href="/kitchen/boards">Boards</a></li></ul></nav>
</header>
<main id="main"></main>
```

## Why

- What is hidden is found less. Five short words fit in a line, on a phone in two.
- The current part has a line under it, and the current shelf is as big as a heading: one look says where one is.
- `class="active"` shows the place only to the eye. `aria-current` says it, and the style can use it as a selector.
- The buttons had only a sign, and a screen reader has no good word for it. "Basket, 2 things" needs no picture.
- The skip link saves everybody with a keyboard a dozen stops on each page.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports nothing for the header.
- [ ] On every page exactly one item is marked as the current one.
- [ ] The names are the words customers use. Ask one of them where they would look for a lamp cable.
- [ ] With a menu button on a phone, the button says "Menu" and has `aria-expanded`.
