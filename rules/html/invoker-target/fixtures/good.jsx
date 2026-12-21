export const Filters = ({ id, ...rest }) => (
  <>
    <button type="button" popoverTarget={id}>Filters</button>
    <button type="button" popoverTarget="elsewhere">Rendered by another component</button>
    <Button commandFor="cart">A component decides what it renders</Button>
    <button type="button" commandFor="cart" {...rest}>Cart</button>
    <div id={id} popover="auto">…</div>
  </>
)
