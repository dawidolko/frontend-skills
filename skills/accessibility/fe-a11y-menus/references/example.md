# Worked example: navigation with a list under one item

The task: "Add a Services item to the site navigation that opens a list of three pages."

## Bad

```html
<nav aria-label="Main">
  <ul role="menubar">
    <li role="none"><a role="menuitem" href="/">Home</a></li>
    <li role="none"><a role="menuitem" aria-haspopup="true">Services</a>
      <ul role="menu"><li role="none"><a role="menuitem" href="/repairs">Repairs</a></li></ul>
    </li>
  </ul>
</nav>
```

The audit reports `a11y/popup-button-expanded`, `a11y/menu-not-for-site-nav`. A person or the agent checks `a11y/menu-keyboard`.

## Good

```html
<nav aria-label="Main">
  <ul>
    <li><a href="/">Home</a></li>
    <li><button type="button" aria-expanded="false" aria-controls="services">Services</button>
      <ul id="services" hidden>
        <li><a href="/repairs">Repairs</a></li>
      </ul>
    </li>
  </ul>
</nav>
```

## Why

- `menu` means an application menu: arrow keys, Home, End, letters, and Tab leaves it. A list of pages is not one, and nobody had written those keys.
- With `role="menuitem"` the links lose the word "link" and the list loses its count.
- Services opens something and leads nowhere, so it is a button. `aria-expanded` says whether the list is open.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `a11y/menu-not-for-site-nav`.
- [ ] Tab reaches every link, and Escape closes the list and returns to the button.
- [ ] The list opens with a click or Enter. Hover may open it too, but never as the only way.
- [ ] The page you are on has `aria-current="page"`.
