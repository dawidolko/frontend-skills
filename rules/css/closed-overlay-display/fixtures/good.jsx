export const Panel = ({ isOpen, ...rest }) => (
  <>
    <dialog className="open:flex flex-col gap-4" aria-labelledby="t"><h2 id="t">Filters</h2></dialog>
    <dialog open className="flex" aria-label="Always open" />
    <dialog className="flex" {...rest} />
    <div className="flex"><button popoverTarget="m" type="button">Menu</button></div>
  </>
)
