export const Bar = ({ value, label, ...rest }) => (
  <>
    <div role="progressbar" aria-valuenow={value} aria-label={label} />
    <progress value={value} {...rest} />
  </>
)
