export const go = (render, next) => document.startViewTransition(() => render(next))
