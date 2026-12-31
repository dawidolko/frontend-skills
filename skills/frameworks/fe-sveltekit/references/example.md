# Worked example: a form that adds to a basket

The task: "Let people add a note to an order." The first version kept the notes in the module.

## Bad

```ts src/routes/orders/[id]/+page.server.ts
const notes = []

export async function load({ params, fetch }) {
  const order = await fetch(`/api/orders/${params.id}`).then((r) => r.json())
  return { order, notes }
}

export const actions = {
  default: async ({ request }) => {
    const form = await request.formData()
    notes.push(form.get('note'))
  }
}
```

The audit reports `svelte/kit-shared-server-state`, `js/fetch-check-ok`.

## Good

```ts src/routes/orders/[id]/+page.server.ts
import { error, fail } from '@sveltejs/kit'
import { addNote, getOrder } from '$lib/server/orders'

export async function load({ params, locals }) {
  const order = await getOrder(params.id, locals.user)
  if (!order) error(404, 'There is no such order')
  return { order }
}

export const actions = {
  default: async ({ request, params, locals }) => {
    const note = String((await request.formData()).get('note') ?? '').trim()
    if (!note) return fail(400, { note, message: 'Write the note first.' })
    await addNote(params.id, note, locals.user)
  }
}
```

## Why

- A module on the server is shared by everybody. The note of one customer was shown to the next one.
- `$lib/server` cannot be loaded in the browser by mistake; SvelteKit stops the build.
- `fail` gives the text back, so the person does not type it again.
- The user comes from `locals`, set in `hooks.server.ts`. An id from the form can be anything.

## Checklist

- [ ] `npx svelte-check` passes, and the form works with JavaScript turned off.
- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `svelte/kit-shared-server-state`.
- [ ] Open the page as two people: nobody sees the data of the other.
- [ ] Send an empty form: the message is next to the field and the text is still there.
