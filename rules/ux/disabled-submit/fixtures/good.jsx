export const Pay = ({ isValid, isSubmitting }) => (
  <form action={pay}>
    <button type="submit" disabled={isSubmitting}>
      Pay €89
    </button>
    <button type="button" disabled={!isValid}>
      Preview
    </button>
  </form>
)
