# Worked example: scripts that wait their turn

The task: "Add the chat and a map of the workshop."

## Bad

```html
<!doctype html>
<html lang="en">
<head>
  <title>Orders of the workshop</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Orders and exports.">
  <script src="https://chat.example.com/widget.js"></script>
  <link rel="preload" href="/app.css">
  <style>@import url('/print.css');</style>
</head>
<body>
  <iframe src="https://maps.example.com/embed" title="Map of the workshop"></iframe>
</body>
</html>
```

The audit reports `perf/preload-as`, `perf/render-blocking-script`. A person or the agent checks `perf/third-party-cost`.

## Good

```html
<!doctype html>
<html lang="en">
<head>
  <title>Orders of the workshop</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Orders and exports.">
  <link rel="stylesheet" href="/app.css">
  <link rel="stylesheet" href="/print.css" media="print">
  <script src="https://chat.example.com/widget.js" async></script>
</head>
<body>
  <iframe src="https://maps.example.com/embed" title="Map of the workshop" loading="lazy" width="600" height="400"></iframe>
</body>
</html>
```

## Why

- When the server of the chat is slow, the whole page waits for it. `async` cuts that.
- `preload` without `as` is not used, and the file is loaded twice. A stylesheet in the head is found early anyway.
- `@import` is found only after the first stylesheet has arrived: one more trip.
- The map is far down the page. `loading="lazy"` fetches it when somebody comes near, and its size keeps the place free.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no finding under `perf/`.
- [ ] Block each foreign host once: the page still works.
- [ ] The files with a hash in the name are cached for a year, the HTML is not.
- [ ] For each foreign script somebody knows who asked for it and when it goes.
