# Worked example: a panel that slides in

The task: "Slide the basket in from the side, and let the bell move when something is new."

## Bad

```css
.basket { transition: all 0.8s; right: -400px; }
.basket.open { right: 0; }
.bell { animation: bell-swing 1s infinite; }
@keyframes bell-swnig { to { transform: rotate(10deg); } }
```

The audit reports `css/keyframes-typo`, `css/reduced-motion`.

## Good

```css
.basket { transform: translateX(100%); transition: transform 0.25s ease-out; }
.basket.open { transform: none; }
@media (prefers-reduced-motion: no-preference) {
  .bell { animation: bell-swing 0.4s ease-in-out 3; }
}
@media (prefers-reduced-motion: reduce) {
  .basket { transition: none; }
}
@keyframes bell-swing { to { transform: rotate(10deg); } }
```

## Why

- Moving `right` makes the browser lay the page out again in every frame. `transform` is done by the graphics card.
- `all` also animates what you did not think of, for example the colour when the theme changes.
- 0.8 s feels slow for something you do often. A quarter of a second is enough to see where it came from.
- An endless movement pulls the eye away from the text, and people with vestibular disorders can feel sick. Three swings say the same.
- The name of the keyframes was mistyped, so nothing ever moved.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `css/keyframes-typo` and no `css/reduced-motion`.
- [ ] Turn on "reduce motion" in the system: the page works and nothing slides.
- [ ] Slow the processor down four times in the browser tools: the movement stays smooth.
- [ ] Each movement answers a question, such as where something went. One that does not is removed.
