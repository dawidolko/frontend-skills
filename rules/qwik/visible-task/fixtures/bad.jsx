import { component$, useSignal, useVisibleTask$ } from '@builder.io/qwik'

export const Orders = component$(() => {
  const orders = useSignal([])

  useVisibleTask$(async () => {
    orders.value = await fetchOrders()
  })
  return <p>{orders.value.length}</p>
})
