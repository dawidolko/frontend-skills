# Worked example: the first screen of a shop

The task: "The page feels slow and jumps. Repair it."

## Bad

```html
<!doctype html>
<html lang="en">
<head>
  <title>Bowls and lamps made by hand</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Six makers, small series.">
  <script src="/slider.js"></script>
</head>
<body>
  <img src="/hero.jpg" alt="Three bowls on a table" loading="lazy">
  <script>
    window.addEventListener('unload', () => navigator.sendBeacon('/bye'))
  </script>
</body>
</html>
```

The audit reports `perf/lcp-image-priority`, `perf/bfcache-no-unload`, `perf/img-dimensions`, `perf/render-blocking-script`. A person or the agent checks `perf/layout-shift`, `perf/yield-long-tasks`.

## Good

```html
<!doctype html>
<html lang="en">
<head>
  <title>Bowls and lamps made by hand</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Six makers, small series.">
  <script src="/slider.js" defer></script>
</head>
<body>
  <img src="/hero.avif" alt="Three bowls on a table" width="1280" height="640" fetchpriority="high">
  <script>
    window.addEventListener('pagehide', () => navigator.sendBeacon('/bye'))
  </script>
</body>
</html>
```

## Why

- The picture is the largest thing on the first screen. `loading="lazy"` told the browser to wait with it.
- Without width and height the text below jumps when the picture arrives.
- The script in the head stopped everything for a slider that nobody touches in the first second.
- A page with an `unload` listener is not kept for the back button, so going back loads it again.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no finding under `perf/`.
- [ ] The largest element of the first screen is known, and it is in the HTML that the server sends.
- [ ] Measured before and after on the same machine, three times, with the middle value taken.
- [ ] The numbers of real visitors at the 75th percentile are the goal: LCP 2.5 s, INP 200 ms, CLS 0.1.
