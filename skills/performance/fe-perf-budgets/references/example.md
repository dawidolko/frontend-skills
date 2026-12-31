# Worked example: a limit that stops a merge

The task: "Make sure that the page does not grow back."

## Bad

```json
{
  "name": "shop",
  "scripts": {
    "build": "vite build",
    "test": "vitest run"
  }
}
```

The audit finds nothing here, because no script can judge it. A person or the agent checks `perf/budget-in-ci`.

## Good

```json
{
  "name": "shop",
  "scripts": {
    "build": "vite build",
    "test": "vitest run",
    "size": "size-limit"
  },
  "size-limit": [
    { "name": "start page, script", "path": "dist/assets/index-*.js", "limit": "90 kB" },
    { "name": "styles", "path": "dist/assets/*.css", "limit": "20 kB" }
  ]
}
```

## Why

- A page gets heavier by a little every week, and nobody notices a little.
- The limit is what the page has now plus a small reserve, not a wish. Otherwise it is red from the first day and gets switched off.
- Bytes are the same on every machine. Times in CI are not, so they are a warning and not a stop.

## Checklist

- [ ] `npm run build && npm run size` passes here and runs in CI for each pull request.
- [ ] Add a large library on purpose: the check turns red and names the file.
- [ ] Raising a limit is a line in a pull request, with a reason.
- [ ] Once in a quarter the limits are lowered to what is reached.
