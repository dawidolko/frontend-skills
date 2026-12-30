# Mobile reference

Depth for `fe-mobile`. Baseline data: web-features 3.51.0, read 2026-12-30.

## Targets [a11y/target-size]

| Source | Size |
| --- | --- |
| WCAG 2.2 AA (2.5.8) | 24 by 24 CSS pixels, or enough space around a smaller one |
| WCAG 2.2 AAA (2.5.5) | 44 by 44 |
| Working value here | 44 by 44, 8 between neighbours |

The drawing may be small while the target is large:

```css
.icon-button { display: grid; place-items: center; inline-size: 2.75rem; block-size: 2.75rem; }
.icon-button svg { inline-size: 1.25rem; block-size: 1.25rem; }
```

Keep a dangerous action away from a frequent one.

## Keyboard

| Field | Attributes |
| --- | --- |
| Email | `type="email" autocomplete="email"` |
| Code from a message | `inputmode="numeric" autocomplete="one-time-code"` |
| Amount | `inputmode="decimal"` |
| Search | `type="search" enterkeyhint="search"` |
| Name | `autocomplete="name" autocapitalize="words"` |
| Last field of a form | `enterkeyhint="done"` or `"send"` |

`inputmode` and `enterkeyhint` are Baseline Widely available. The keyboard shrinks only the visual viewport by default, so a bar fixed at the bottom may be covered. Let the bar flow at the end of the form, or follow `visualViewport`:

```js
const place = () => {
  const hidden = innerHeight - visualViewport.height - visualViewport.offsetTop
  bar.style.setProperty('--keyboard', `${Math.max(0, hidden)}px`)
}
visualViewport.addEventListener('resize', place)
visualViewport.addEventListener('scroll', place)
```

## Viewport and safe areas [responsive/safe-area]

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
```

```css
.page { padding-inline: max(1rem, env(safe-area-inset-left)) max(1rem, env(safe-area-inset-right)); }
.tabbar { position: sticky; inset-block-end: 0; padding-block-end: env(safe-area-inset-bottom); }
.full { min-block-size: 100svh; }
```

| Unit | Height |
| --- | --- |
| `svh` | browser bars visible: safe for the first screen |
| `lvh` | bars hidden |
| `dvh` | follows the bars; content may move while scrolling |

## Sheet from the bottom

```html
<button type="button" commandfor="sort" command="show-modal">Sort</button>
<dialog id="sort" class="sheet" aria-labelledby="sort-title" closedby="any">
  <h2 id="sort-title">Sort by</h2>
  <form method="dialog">
    <button value="new">Newest</button>
    <button value="price">Price, lowest first</button>
    <button value="cancel">Close</button>
  </form>
</dialog>
```

```css
.sheet { inline-size: 100%; max-inline-size: 40rem; max-block-size: 85dvh; margin-block-end: 0; border-radius: 1rem 1rem 0 0; }
body:has(.sheet[open]) { overflow: hidden; }
```

Invoker commands have been Baseline Newly available since December 2025 and `closedby` since December 2026: for older browsers open and close from a script. A handle for swiping is an addition to the close button.

## Gestures [a11y/drag-alternative]

- `touch-action: pan-y` on a carousel: the browser keeps vertical scrolling, you get the horizontal movement.
- React on `pointerup` or `click`, not on `pointerdown`, so that a finger can slide off a mistake (WCAG 2.5.2).
- Prefer CSS: `scroll-snap-type` makes a swipeable row with real scrolling, focus and momentum.
- A long press also opens the system menu; it is never the only way.
- Actions behind a swipe on a row are repeated in the menu of the row.

## Scrolling and other details

- `overscroll-behavior: contain` in panels stops the page behind (not Baseline yet, harmless without support).
- `:hover` styles belong in `@media (hover: hover)`, or they stick after a tap.
- `position: fixed` inside a transformed parent is fixed to that parent.
- A call is a link: `<a href="tel:+48600100200">`. An address is a link to a map.

## Sources

- WCAG 2.2, Understanding SC 2.5.8: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- WCAG 2.2, Understanding SC 2.5.7: https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html
- WebKit, Designing Websites for iPhone X: https://webkit.org/blog/7929/designing-websites-for-iphone-x/
- MDN, VisualViewport: https://developer.mozilla.org/en-US/docs/Web/API/VisualViewport
- MDN, touch-action: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/touch-action
- MDN, inputmode: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inputmode
- web.dev, The large, small, and dynamic viewport units: https://web.dev/blog/viewport-units
