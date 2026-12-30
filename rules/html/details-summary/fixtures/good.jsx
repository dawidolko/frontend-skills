export const Item = ({ children, title }) => (
  <>
    <details><Title>{title}</Title>{children}</details>
    <details>{children}</details>
  </>
)
