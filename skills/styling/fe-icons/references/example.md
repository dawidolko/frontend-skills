# Worked example: an icon in a button

The task: "Put a trash icon on the delete button." The project draws its icons from a sprite.

## Bad

```html
<button type="button"><img src="icon-trash.png"></button>
<a href="/help">🛟</a>
```

The audit reports `a11y/control-name`, `a11y/img-alt`, `perf/img-dimensions`, `design/emoji-icon`. A person or the agent checks `html/icon-from-set`.

## Good

```html
<button type="button">
  <svg aria-hidden="true" width="20" height="20"><use href="/icons.svg#trash"/></svg>
  Delete
</button>
<a href="/help">
  <svg aria-hidden="true" width="20" height="20"><use href="/icons.svg#help"/></svg>
  Help
</a>
```

## Why

- The picture had no text, so the button had no name.
- An icon from the sprite takes the colour of the text, is sharp at every size and is loaded once for the whole site.
- An emoji looks different on every system and is read aloud by its own name, here "ring buoy".
- Few icons are understood without a word. Trash next to "Delete" is quicker and clearer than trash alone.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `a11y/img-alt` and no `a11y/control-name`.
- [ ] The icon is `aria-hidden` when a word stands beside it.
- [ ] Width and height are set, so nothing jumps while the sprite loads.
- [ ] All icons in a view come from one set, with one line width.
