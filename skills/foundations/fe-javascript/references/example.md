# Worked example: loading a list that may fail

The task: "Load the opening hours and show them."

## Bad

```js
var hours = []
async function load() {
  try {
    const answer = await fetch('/api/hours')
    hours = await answer.json()
  } catch (e) {}
  if (hours.length == 0) throw 'no hours'
}
load()
```

The audit reports `js/fetch-check-ok`, `js/no-empty-catch`, `js/no-var`, `js/strict-equality`, `js/throw-error-objects`.

## Good

```js
export async function loadHours(signal) {
  const answer = await fetch('/api/hours', { signal })
  if (!answer.ok) throw new Error(`The server answered ${answer.status} for the opening hours`)
  const hours = await answer.json()
  if (hours.length === 0) throw new Error('The list of opening hours is empty')
  return hours
}
```

## Why

- `fetch` does not fail on 404 or 500. Without `ok` the error page went to `json()` and gave a puzzling message.
- The empty `catch` hid that. The caller has to know, because it is the caller who shows the message and the "Try again" button.
- A thrown string has no stack, so the log does not say where it came from.
- `==` compares after changing types: `'' == 0` is true.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no finding under `js/`.
- [ ] Turn the network off in the tools of the browser: the page says what happened and what to do.
- [ ] A second request that starts earlier than the first one ends cancels it with its `signal`.
- [ ] No promise is left without `await` or `catch`.
