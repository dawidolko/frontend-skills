export const go = (render, next) => {
  if (!document.startViewTransition) return render(next)
  return document.startViewTransition(() => render(next))
}
