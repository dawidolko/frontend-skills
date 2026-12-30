import { confirm } from './confirm.js'

export const Remove = ({ order, remove, toast }) => {
  const ask = async () => {
    if (await confirm({ title: 'Delete the order?' })) remove(order)
    toast.alert('Order deleted, not alert()')
  }
  return (
    <button type="button" onClick={ask}>
      Delete order
    </button>
  )
}
