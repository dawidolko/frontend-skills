# Qwik reference

Depth for `fe-qwik`. Checked 2026-12-30: `@builder.io/qwik` 1.20 is the stable line, `@qwik.dev/core` 2.0.0-rc.6 the release candidate of version 2.

## State

```tsx
export const Counter = component$<{ start: number }>((props) => {
  const count = useSignal(props.start)
  const double = useComputed$(() => count.value * 2)
  return (
    <button type="button" onClick$={() => count.value++}>
      Add one, double is {double.value}
    </button>
  )
})
```

`useStore({ items: [] })` tracks nested values. Read `store.items` where you need it; `const { items } = store` cuts the connection.

## What a dollar function may capture [qwik/serializable-state]

| Works | Does not work |
| --- | --- |
| strings, numbers, plain objects, arrays, `Date`, `URL`, `Map`, `Set` | class instances, open connections |
| signals, stores, `$()` functions | ordinary functions of the component |
| imports of the module | an exported `let` that the function changes (a build error in version 2) |

`noSerialize(value)` marks something that lives only in the browser; it is `undefined` after resuming, so check for it.

## Tasks

| Hook | Runs | For |
| --- | --- | --- |
| `useComputed$` | when its sources change | values that follow from others |
| `useTask$` | on the server, then on tracked changes | work before the rendering |
| `useVisibleTask$` | in the browser when visible | charts, maps, measuring [qwik/visible-task] |
| `useOnDocument`, `useOnWindow` | on the event | shortcuts, scrolling |

```tsx
useTask$(({ track, cleanup }) => {
  const q = track(() => query.value)
  const id = setTimeout(() => (debounced.value = q), 200)
  cleanup(() => clearTimeout(id))
})
```

## Loaders and actions

```tsx
export const useOrder = routeLoader$(async ({ params, status }) => {
  const order = await db.order(params.id)
  if (!order) status(404)
  return order
})

export const useRename = routeAction$(async ({ name }, { fail }) => {
  const saved = await db.rename(name)
  return saved ? { saved: true } : fail(409, { message: 'This name is taken. Choose another.' })
}, zod$({ name: z.string().trim().min(1) }))
```

`<Form action={rename}>` posts without a script and updates in place with one. Show `rename.value?.fieldErrors` beside the fields and keep the typed values.

Both are exported from a route file. Check the session inside of each action, not only in the layout.

## Events

- `preventdefault:submit`, `stoppropagation:click` are attributes, because the handler is loaded later.
- When a decision must fall during the event, use `sync$()` for that small part.
- `document:onKeyDown$` and `window:onScroll$` replace listeners by hand.

## Version 2

| Version 1 | Version 2 |
| --- | --- |
| `@builder.io/qwik`, `@builder.io/qwik-city` | `@qwik.dev/core`, `@qwik.dev/router` |
| `<QwikCityProvider>` | `useQwikRouter()` in the root |
| `useResource$` with `<Resource>` | async `useComputed$` inside `<Pending>` and `<Catch>` |
| `useVisibleTask$` with `eagerness` | the option is gone |

1. `npx @qwik.dev/core@latest migrate-v2` renames packages and identifiers.
2. Redirect old package names of third-party libraries with an override in the package manager.
3. Move mutated module variables into functions of a separate module.
4. Reads after an `await` in a computed function need `track()`.

## Sources

- Qwik, State: https://qwik.dev/docs/core/state/
- Qwik, Tasks and lifecycle: https://qwik.dev/docs/core/tasks/
- Qwik, Serialization: https://qwik.dev/docs/guides/serialization/
- Qwik, Route loaders: https://qwik.dev/docs/route-loader/
- Qwik, Actions: https://qwik.dev/docs/action/
