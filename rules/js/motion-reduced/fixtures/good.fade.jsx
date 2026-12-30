export const fade = (el) => {
  el.animate([{ opacity: 0 }, { opacity: 1 }], 150)
  el.scrollIntoView({ block: 'nearest' })
}
