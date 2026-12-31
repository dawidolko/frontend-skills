# Worked example: two fonts without a flash

The task: "Use our two fonts."

## Bad

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Besley:wght@100..900&family=Epilogue:wght@100..900">
<link rel="preload" href="/fonts/besley.woff2" as="font" type="font/woff2">
<style>
  @font-face { font-family: Besley; src: url(/fonts/besley.ttf); }
</style>
```

The audit reports `perf/font-preload-crossorigin`, `perf/font-woff2`, `perf/font-display`, `perf/font-preconnect`. A person or the agent checks `perf/font-fallback-metrics`.

## Good

```html
<link rel="preload" href="/fonts/besley-latin-700.woff2" as="font" type="font/woff2" crossorigin>
<style>
  @font-face { font-family: Besley; src: url(/fonts/besley-latin-700.woff2) format('woff2'); font-weight: 700; font-display: swap; }
  @font-face { font-family: 'Besley Fallback'; src: local('Georgia'); size-adjust: 104%; ascent-override: 92%; }
  h1 { font-family: Besley, 'Besley Fallback', Georgia, serif; }
</style>
```

## Why

- Fonts from your own server save the way to two other hosts, and no visitor's address goes there.
- A font is always fetched with CORS. Without `crossorigin` the preloaded file is thrown away and loaded a second time.
- WOFF2 is compressed, a TTF is not. Only the needed weight and the needed signs are in the file.
- The fallback has the measures of the real font, so the lines do not move when it arrives. The two numbers have to be measured for each pair of fonts.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `perf/font-` finding.
- [ ] Block the fonts in the browser tools: the page can be read, and has almost the same height.
- [ ] At most two font files are preloaded, those of the first screen.
- [ ] Letters such as ą, ł, ż come from the same file as the others.
