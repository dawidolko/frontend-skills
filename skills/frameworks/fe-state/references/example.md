# Worked example: a basket in a store

The task: "Keep the basket in Zustand and show the total in the header."

## Bad

```tsx
import { create } from 'zustand'

export const useBasketStore = create(() => ({ items: [{ id: 'bowl', price: 59 }] }))

export function Total() {
  const { items, count } = useBasketStore((s) => ({ items: s.items, count: s.items.length }))
  return <p>{count} things, {items.reduce((sum, i) => sum + i.price, 0)} zł</p>
}
```

The audit reports `state/selector-stable-result`. A person or the agent checks `state/no-server-state-in-store`.

## Good

```tsx
import { create } from 'zustand'

export const useBasketStore = create(() => ({ items: [{ id: 'bowl', price: 59 }] }))

export function Total() {
  const count = useBasketStore((s) => s.items.length)
  const sum = useBasketStore((s) => s.items.reduce((total, i) => total + i.price, 0))
  return <p>{count} things, {sum} zł</p>
}
```

## Why

- The selector returned a new object every time. Zustand compares with `===`, sees a change always, and React stops with "Maximum update depth exceeded".
- Two small selectors return a number each. The header renders only when a number changes, not when a name in the basket does.
- The prices come from the server and can change. The store keeps ids and quantities, the query cache keeps the products.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no finding under `state/`.
- [ ] For each value: is it in the address, on the server, in one component or shared? Only the last kind belongs in the store.
- [ ] What can be calculated is not stored.
- [ ] Reload the page and open its address in another browser: filters and tabs are as they were.
