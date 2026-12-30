export const Remove = ({ label }) => (
  <>
    <Button size="icon" aria-label="Delete order 42">
      <Trash2 aria-hidden="true" />
    </Button>
    <Button size="icon">
      <Trash2 />
      <span className="sr-only">Delete order 42</span>
    </Button>
    <Button size="icon">
      <Trash2 />
      {label}
    </Button>
    <Button size="sm">
      <Trash2 /> Delete
    </Button>
  </>
)
