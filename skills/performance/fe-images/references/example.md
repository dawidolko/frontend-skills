# Worked example: a photo in a list of products

The task: "Show the photos of the products." The files come straight from the camera.

## Bad

```html
<img src="/photos/IMG_2041.jpg">
<picture>
  <source srcset="/photos/lamp.avif" type="image/avif">
</picture>
```

The audit reports `a11y/img-alt`, `html/picture-img`, `perf/img-dimensions`. A person or the agent checks `perf/srcset-sizes`, `perf/large-image`.

## Good

```html
<img src="/photos/bowl-640.avif" srcset="/photos/bowl-320.avif 320w, /photos/bowl-640.avif 640w, /photos/bowl-1280.avif 1280w" sizes="(min-width: 64rem) 20rem, 50vw" width="640" height="480" alt="Bowl with a dark glaze, 14 cm" loading="lazy" decoding="async">
<picture>
  <source srcset="/photos/lamp.avif" type="image/avif">
  <img src="/photos/lamp.jpg" width="640" height="480" alt="Table lamp with a green shade" loading="lazy">
</picture>
```

## Why

- `sizes` says how wide the photo will be. The browser then takes the smallest file that is sharp enough.
- `picture` only chooses. Without an `img` inside nothing is shown.
- Width and height keep the place free, also when CSS changes the size.
- `loading="lazy"` is right here, because the list is below the first screen.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `perf/img-dimensions` and no `html/picture-img`.
- [ ] In the network tab no photo is much larger than its place times the pixel ratio.
- [ ] The first photo of the page is not lazy.
- [ ] Each `alt` says what matters for this page, or is empty when the picture only decorates.
