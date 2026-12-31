# Worked example: a list of badges as a custom element

The task: "Make our list of badges usable in every framework, with Lit."

## Bad

```js
import { LitElement, css, html } from 'lit'
import { unsafeHTML } from 'lit/directives/unsafe-html.js'

class Badge extends LitElement {
  static styles = css`:host { display: inline-block; }`
  static properties = { items: { type: Array } }
  constructor() {
    super()
    this.setAttribute('role', 'status')
    this.items = []
  }
  add(item) {
    this.items.push(item)
  }
  render() {
    return html`${this.items.map((i) => unsafeHTML(i))}`
  }
}
customElements.define('badge', Badge)
```

The audit reports `webc/lit-unsafe-html`, `webc/valid-name`, `webc/host-hidden`, `webc/lit-immutable-updates`.

## Good

```js
import { LitElement, css, html } from 'lit'

class ShopBadge extends LitElement {
  static styles = css`
    :host { display: inline-block; }
    :host([hidden]) { display: none; }
  `
  static properties = { items: { type: Array } }
  constructor() {
    super()
    this.items = []
  }
  add(item) {
    this.items = [...this.items, item]
  }
  render() {
    return html`<ul>${this.items.map((i) => html`<li>${i}</li>`)}</ul>`
  }
}
customElements.define('shop-badge', ShopBadge)
```

## Why

- A name without a hyphen is refused by the browser.
- `document.createElement` fails when the constructor adds attributes. Set them in `connectedCallback`, or use `ElementInternals` for the role.
- Lit compares the array, not what is inside. `push` leaves the same array, so nothing is drawn.
- `display` on `:host` beats the `hidden` attribute.
- `unsafeHTML` runs whatever is in the text.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no finding under `webc/`.
- [ ] `document.createElement('shop-badge')` works in the console.
- [ ] The element works in a plain HTML page before it is used in a framework.
- [ ] Sizes and colours can be set from outside with custom properties or `::part`.
