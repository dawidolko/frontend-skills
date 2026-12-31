# Worked example: a header where one always knows the place

The task: "Add the navigation of a shop with five parts."

## Bad

```html
<div class="nav">
  <button type="button" class="burger">☰</button>
  <ul hidden>
    <li><a class="active" href="/kitchen">Kitchen</a></li>
    <li><a href="/lamps">Lamps</a></li>
  </ul>
</div>
```

The audit finds nothing here, because no script can judge it. A person or the agent checks `ux/visible-navigation`, `ux/current-location`, `a11y/skip-link`.

## Good

```html
<a class="skip" href="#main">Skip to the content</a>
<nav aria-label="Main">
  <ul>
    <li><a href="/kitchen" aria-current="page">Kitchen</a></li>
    <li><a href="/lamps">Lamps</a></li>
    <li><a href="/furniture">Furniture</a></li>
    <li><a href="/delivery">Delivery</a></li>
    <li><a href="/basket">Basket (2)</a></li>
  </ul>
</nav>
<main id="main"></main>
```

## Why

- What is hidden is found less. Five short words fit in a line, on a phone in two.
- `class="active"` shows the place only to the eye. `aria-current` says it, and the style can use it as a selector.
- The button had only a sign, and a screen reader has no good word for it.
- The skip link saves everybody with a keyboard five stops on each page.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports nothing for the header.
- [ ] On every page exactly one item is marked as the current one.
- [ ] The names are the words customers use. Ask one of them where they would look for a lamp cable.
- [ ] With a menu button on a phone, the button says "Menu" and has `aria-expanded`.
