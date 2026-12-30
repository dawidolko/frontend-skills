/*
 * a11y/heading-order: reports a heading that is more than one level deeper than the heading before it. In a
 * component file the two headings must belong to the same tree and no component may stand between them, because
 * that component may render the level in between.
 */
const LEVEL = /^h([1-6])$/

const topOf = (el) => {
  let top = el
  while (top.parent) top = top.parent
  return top
}

export default {
  check(ctx) {
    let last = null
    for (const el of ctx.elements()) {
      if (el.component || el.name === 'slot' || el.name.includes('-')) {
        last = null
        continue
      }
      const level = Number(LEVEL.exec(el.name)?.[1])
      if (!level) continue
      if (last && level > last.level + 1 && (ctx.kind === 'html' || topOf(last.el) === topOf(el)))
        ctx.report(el, `<h${level}> follows <h${last.level}> (line ${last.el.line}); use <h${last.level + 1}> and set the size with CSS.`)
      last = { el, level }
    }
  }
}
