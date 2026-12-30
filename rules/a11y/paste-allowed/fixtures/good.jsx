export const Code = ({ setCode }) => (
  <input
    name="code"
    onPaste={(e) => {
      e.preventDefault()
      setCode(e.clipboardData.getData('text').replace(/\D/g, ''))
    }}
  />
)
