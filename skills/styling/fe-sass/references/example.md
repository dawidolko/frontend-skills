# Worked example: a shared file for colours

The task: "Move the colours to their own file and use them in the card."

## Bad

```scss styles/card.scss
@import 'colours';

.card {
  color: darken($accent, 10%);
  width: percentage(1 / 3);
  @extend .panel;
}
```

The audit reports `sass/no-import`, `sass/no-extend-class`, `sass/no-global-builtins`, `sass/no-legacy-color-functions`.

## Good

```scss styles/card.scss
@use 'sass:color';
@use 'sass:math';
@use 'colours';
@use 'panel';

.card {
  @include panel.box;
  width: math.percentage(math.div(1, 3));
  color: color.adjust(colours.$accent, $lightness: -10%);
}
```

## Why

- `@import` puts every name into one common space and loads a file again each time. It goes away in Dart Sass 3. `@use` loads it once and shows where a name comes from.
- `/` for dividing is on its way out, because CSS uses it for other things now.
- `@extend .panel` rewrites every place where `.panel` stands, and the result depends on the order of files. A mixin gives the same lines only here.

## Checklist

- [ ] `npx sass styles:out` prints no deprecation warning.
- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no finding under `sass/`.
- [ ] Colours that change with the theme are CSS custom properties, because Sass is gone when the page runs.
- [ ] No file loads another one that loads it back.
