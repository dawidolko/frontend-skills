/*
 * a11y/nav-label: when one tree holds two or more <nav> elements, reports each one that has no aria-label,
 * aria-labelledby or title, and a static label that two of them share. Elements with a spread are skipped, and so
 * are the branches of a v-if/v-else pair, which are never on the page together.
 */
import { mayHave, staticValue } from '../../../engine/helpers.mjs'

const topOf = (el) => {
  let top = el
  while (top.parent) top = top.parent
  return top
}
const conditional = (el) => ['v-if', 'v-else', 'v-else-if'].some((a) => el.attrs.has(a))

export default {
  check(ctx) {
    const groups = new Map()
    for (const el of ctx.elements('nav')) {
      if (conditional(el)) continue
      const key = ctx.kind === 'html' ? 'page' : topOf(el)
      groups.set(key, [...(groups.get(key) || []), el])
    }
    for (const group of groups.values()) {
      if (group.length < 2) continue
      const seen = new Map()
      for (const el of group) {
        const label = staticValue(el, 'aria-label')?.trim().toLowerCase()
        if (!['aria-label', 'aria-labelledby', 'title'].some((a) => mayHave(el, a)))
          ctx.report(el, `This page part has ${group.length} <nav> elements and this one has no name; add aria-label.`)
        else if (label && seen.has(label)) ctx.report(el, `Two <nav> elements are both named "${label}" (line ${seen.get(label)}); give each its own name.`)
        else if (label) seen.set(label, el.line)
      }
    }
  }
}
