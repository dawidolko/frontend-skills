# Worked example: a button that counts

The task: "Let people like a photo, and remember it."

## Bad

```tsx
import { component$, useSignal, useVisibleTask$ } from '@builder.io/qwik'

export const Like = component$(() => {
  const liked = useSignal(false)
  useVisibleTask$(() => {
    liked.value = false
  })
  return <button type="button" onClick={() => (liked.value = !liked.value)}>Like</button>
})
```

The audit reports `qwik/dollar-handlers`, `qwik/visible-task`.

## Good

```tsx
import { $, component$, useSignal } from '@builder.io/qwik'

export const Like = component$<{ id: string }>(({ id }) => {
  const liked = useSignal(false)
  const toggle = $(async () => {
    liked.value = !liked.value
    await fetch(`/api/photos/${id}/like`, { method: liked.value ? 'PUT' : 'DELETE' }).then((answer) => {
      if (!answer.ok) liked.value = !liked.value
    })
  })
  return <button type="button" aria-pressed={liked.value} onClick$={toggle}>Like</button>
})
```

## Why

- `onClick` is not known to Qwik. `onClick$` marks the place where the code may be cut off and loaded on the first click.
- `useVisibleTask$` loads and runs code as soon as the button is seen. The first value belongs in `useSignal`.
- What a function with `$` uses is written into the page, so it has to be plain data.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `qwik/dollar-handlers`.
- [ ] The network tab shows no script of the component before the first click.
- [ ] Each `useVisibleTask$` has a comment that says why nothing else would do.
- [ ] With the server stopped the button goes back to its old state.
