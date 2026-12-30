# Navigation reference

Depth for `fe-navigation`; widget keyboard models are in `fe-a11y-menus` and `fe-a11y-tabs-accordion`.

## Which pattern

| Situation | Pattern |
| --- | --- |
| Up to 7 destinations, a public site | bar at the top, footer with the rest |
| Many sections, daily work | sidebar that stays, groups with headings, can be collapsed |
| 3 to 5 equal destinations on a phone | bar at the bottom, icon and word |
| Many categories (shop) | top bar with panels that open on click, plus a page per category |
| Deep content (documentation) | sidebar tree, "On this page", previous and next, search |
| One task | no navigation except the way out |

A panel with many links needs a page of its own behind it, so that the entry works without the panel.

## Header that adapts

```html
<a class="skip-link" href="#content">Skip to content</a>
<header>
  <a href="/">Trail Shop</a>
  <button type="button" class="menu-button" aria-expanded="false" aria-controls="main-nav">Menu</button>
  <nav id="main-nav" aria-label="Main">
    <ul>
      <li><a href="/tents" aria-current="page">Tents</a></li>
      <li><a href="/shoes">Shoes</a></li>
    </ul>
  </nav>
</header>
<main id="content" tabindex="-1">…</main>
```

```css
.menu-button { display: none; }
@media (width < 48rem) {
  .js .menu-button { display: inline-flex; }
  .js nav:not(.open) { display: none; }
}
nav a[aria-current="page"] { font-weight: 600; text-decoration: underline; text-underline-offset: 0.4em; }
```

```js
button.addEventListener('click', () => {
  const open = nav.classList.toggle('open')
  button.setAttribute('aria-expanded', String(open))
})
nav.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || button.getAttribute('aria-expanded') !== 'true') return
  nav.classList.remove('open')
  button.setAttribute('aria-expanded', 'false')
  button.focus()
})
```

The class `js` is set by a script, so without JavaScript the links are simply there. Write "Menu" in words; three lines alone are not known to everybody.

## Sidebar of an application

- Group with small headings, order by use, not by alphabet.
- Collapsed to icons it needs a tooltip and an accessible name for each icon.
- Remember open groups per person. The current entry is scrolled into view.
- On a phone it becomes a dialog with a close button, or the most used entries move to the bottom.

## Current place [ux/current-location]

| Value of `aria-current` | For |
| --- | --- |
| `page` | the link to this page |
| `step` | the step of a process |
| `location` | the place in a tree or a table of contents |
| `true` | anything else, for example a parent section |

## Breadcrumbs

```html
<nav aria-label="Breadcrumb">
  <ol>
    <li><a href="/tents">Tents</a></li>
    <li><a href="/tents/two">For two</a></li>
    <li><a href="/tents/two/ridge" aria-current="page">Ridge 2</a></li>
  </ol>
</nav>
```

They show the structure of the site, not the history of the visit. Draw the separators in CSS. On a phone the direct parent is enough: "Back to For two". Search engines read them as `BreadcrumbList` (see `fe-structured-data`).

## Pages of a list

- Prefer numbered pages for things people look for again. "Load more" is fine when the address changes with it. Endless scrolling hides the footer and loses the place.
- Links, not buttons: `<a href="?page=3" aria-label="Page 3">3</a>`, with `aria-current="page"` on the current one, inside `<nav aria-label="Pages of results">`.
- Say how many there are: "41 to 60 of 312".
- After going back, the list has the same page, filters and scroll position.

## After a route change

```js
function afterNavigation() {
  document.title = `${heading.textContent} | Trail Shop`
  heading.tabIndex = -1
  heading.focus({ preventScroll: true })
}
```

Many frameworks announce the new title themselves; check with a screen reader before you add a second announcement.

## Sources

- GOV.UK Design System, Help users to navigate a service: https://design-system.service.gov.uk/patterns/navigate-a-service/
- GOV.UK Design System, Pagination: https://design-system.service.gov.uk/components/pagination/
- GOV.UK Design System, Breadcrumbs: https://design-system.service.gov.uk/components/breadcrumbs/
- W3C WAI, Menus tutorial: https://www.w3.org/WAI/tutorials/menus/structure/
- ARIA APG, Disclosure navigation: https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/
- MDN, aria-current: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-current
