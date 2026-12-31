# Worked example: a product card a screen reader can use

The task: "Show a product with its picture, a name that opens the page and a heart that saves it."

## Bad

```html
<div class="card">
  <img src="/kettle.jpg" width="320" height="240">
  <div class="name" onclick="openProduct(42)">Copper kettle</div>
  <button type="button"><svg aria-hidden="true"><use href="#heart"/></svg></button>
</div>
```

The audit reports `a11y/control-name`, `a11y/img-alt`, `a11y/no-click-on-static`, `js/no-inline-handlers`.

## Good

```html
<article class="card">
  <img src="/kettle.jpg" width="320" height="240" alt="Copper kettle with a wooden handle">
  <h3><a href="/products/42">Copper kettle</a></h3>
  <button type="button" aria-pressed="false" aria-label="Save Copper kettle"><svg aria-hidden="true"><use href="#heart"/></svg></button>
</article>
```

## Why

- Without `alt` a screen reader reads the file name. The picture says something the name does not, so its text says that.
- A `div` with a click cannot be reached with Tab and cannot be opened in a new tab. The name leads to a page, so it is a link.
- The heart had no name at all. `aria-label` names the action and the product, and `aria-pressed` says whether it is saved.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no critical finding.
- [ ] Every control can be reached with Tab, in the order you read them, and shows where the focus is.
- [ ] Reading only the names of the controls aloud still tells you what each one does.
- [ ] The page has one `h1`, and the heading of the card is one level under the heading of its list.
- [ ] At 200 % zoom no text is cut off.
