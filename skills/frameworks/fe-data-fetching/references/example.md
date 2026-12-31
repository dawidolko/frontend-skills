# Worked example: a list of orders with a filter

The task: "Load the orders with the chosen status and let people cancel one."

## Bad

```tsx src/orders.tsx
import { useMutation, useQuery } from '@tanstack/react-query'

export function Orders({ status }: { status: string }) {
  const { data } = useQuery({
    queryKey: ['orders'],
    queryFn: () => fetch(`/api/orders?status=${status}`).then((r) => r.json())
  })
  const cancel = useMutation({ mutationFn: (id: string) => fetch(`/api/orders/${id}`, { method: 'DELETE' }) })
  return <ul>{data?.map((o: { id: string }) => <li key={o.id}>{o.id} <button type="button" onClick={() => cancel.mutate(o.id)}>Cancel</button></li>)}</ul>
}
```

The audit reports `state/query-key-deps`, `js/fetch-check-ok`, `state/query-error-state`.

## Good

```tsx src/orders.tsx
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

type Order = { id: string }

async function ask(url: string, options?: RequestInit) {
  const answer = await fetch(url, options)
  if (!answer.ok) throw new Error(`The server answered ${answer.status}`)
  return answer
}

export function Orders({ status }: { status: string }) {
  const client = useQueryClient()
  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ['orders', status],
    queryFn: async ({ signal }): Promise<Order[]> => (await ask(`/api/orders?status=${status}`, { signal })).json()
  })
  const cancel = useMutation({
    mutationFn: (id: string) => ask(`/api/orders/${id}`, { method: 'DELETE' }),
    onSuccess: () => client.invalidateQueries({ queryKey: ['orders'] })
  })
  if (isPending) return <p role="status">Loading the orders</p>
  if (isError) return <p role="alert">The orders did not load. <button type="button" onClick={() => refetch()}>Try again</button></p>
  if (data.length === 0) return <p>No orders with this status.</p>
  return <ul>{data.map((o) => <li key={o.id}>{o.id} <button type="button" onClick={() => cancel.mutate(o.id)}>Cancel order {o.id}</button></li>)}</ul>
}
```

## Why

- The status was not in the key, so another status showed the old list from the cache.
- `fetch` does not fail on 500. Without `ok` the query is a success with an error page inside.
- After a cancel nothing told the cache that the list is old.
- Loading, failed and empty are three different things for a person. `data?.map` showed the same blank place for all.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `state/query-key-deps` and no `state/invalidate-after-mutation`.
- [ ] Everything the request depends on is in its key.
- [ ] Change the filter quickly: the last choice wins.
- [ ] With the server stopped the page shows an error and a way to try again.
