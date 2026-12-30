const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export const Top = () => (
  <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' })}>
    Back to top
  </button>
)
