# Solid 2 reference

Depth for `fe-solid`. Checked 2026-12-30 with `solid-js` 2.0. The move from version 1 is in [migrate.md](migrate.md).

## What stays live

| Code | Live? |
| --- | --- |
| `<p>{count()}</p>` | yes |
| `const n = count()` at the top, then `<p>{n}</p>` | no, read once |
| `const n = () => count() * 2`, then `<p>{n()}</p>` | yes |
| `function Row({ item })` | no, unpacked once |
| `<Row item={item()} />`, inside `props.item.name` | yes |
| `if (!user()) return <Login />` | no: use `<Show>` |

A write is visible after the current batch: after `setCount(1)`, `count()` returns the old value until `flush()` or the next microtask.

## Effects [solid/effect-split]

```tsx
createEffect(
  () => props.query,
  (query) => {
    const id = setTimeout(() => track(query), 500)
    return () => clearTimeout(id)
  }
)
```

- The first function reads and returns a value; the second acts and does not track.
- `{ defer: true }` as third argument skips the first run.
- Setup of a component with cleanup: `onSettled(() => { …; return () => … })`.
- A value that starts from a prop and can be edited is a writable derived signal: `const [name, setName] = createSignal(() => props.name)`.

## Control flow [solid/for-over-map]

```tsx
<Show when={user()} fallback={<Login />}>{(u) => <Profile user={u()} />}</Show>
<For each={orders()} fallback={<p>No orders yet.</p>}>{(order, i) => <Row order={order} position={i() + 1} />}</For>
<For each={cells()} keyed={false}>{(cell, i) => <Cell value={cell()} column={i} />}</For>
```

Keyed by identity, the item is a value and the index an accessor. With `keyed={false}` it is the other way round.

## Async data [solid/async-boundaries]

```tsx
const user = createMemo(() => fetchUser(props.id))

<Errored fallback={(error, reset) => <Retry onRetry={reset} message={String(error())} />}>
  <Loading fallback={<ProfileSkeleton />}>
    <section aria-busy={isPending(() => user())}><h2>{user().name}</h2></section>
  </Loading>
</Errored>
```

`Loading` shows its fallback for the first answer. When `props.id` changes later, the old content stays and `isPending` is true.

```tsx
const [todos, setTodos] = createOptimisticStore(() => api.list(), [])
const add = action(function* (todo) {
  setTodos((list) => { list.push(todo) })
  yield api.add(todo)
  refresh(todos)
})
```

Optimistic writes are undone when the action ends, also when it fails; tell the person why it failed.

## Stores and context

```tsx
const [state, setState] = createStore({ user: { name: 'Ola' }, items: [] })
setState((s) => { s.user.name = 'Ala' })

const Cart = createContext()
<Cart value={createCart()}><Shop /></Cart>
```

- The setter changes a draft; returning a new value replaces the array or the top level.
- `snapshot(state)` gives plain data for saving.
- A context without a provider throws, so no wrapper hook is needed.

## Refs

```tsx
<input ref={(el) => (field = el)} />
<button ref={[autofocus, tooltip({ text: 'Save' })]}>…</button>
```

At this moment the element is not in the document. Measure in `onSettled`.

## Tests

```tsx
const { getByRole } = render(() => <Counter />)
await user.click(getByRole('button', { name: 'Add one' }))
flush()
expect(getByRole('status')).toHaveTextContent('1')
```

## Sources

- Solid, Reactivity: https://docs.solidjs.com/concepts/reactivity
- Solid, Components and JSX: https://docs.solidjs.com/concepts/components-and-jsx
- Solid, Boundaries: https://docs.solidjs.com/concepts/boundaries
- Solid, Avoid unnecessary effects: https://docs.solidjs.com/guides/avoid-unnecessary-effects
- Solid, Testing: https://docs.solidjs.com/guides/testing
