export const Pay = ({ isValid }) => (
  <form action={pay}>
    <button type="submit" disabled={!isValid}>
      Pay
    </button>
  </form>
)
