export const Remove = ({ order, remove }) => (
  <button type="button" onClick={() => window.confirm('Are you sure?') && remove(order)}>
    Delete
  </button>
)
