/*
 * css/animation-timeline-order: reports animation-timeline or animation-range (and its start and end) when the
 * animation shorthand comes later in the same block and does not itself name a timeline. Other blocks are not
 * compared, because which one applies depends on the cascade.
 */
const RESET = /^animation-(timeline|range(-start|-end)?)$/

export default {
  check(ctx) {
    for (const b of ctx.css()) {
      const last = b.decls.findLastIndex((d) => d.prop === 'animation' && !/\b(scroll|view)\(|(?:^|\s)--/.test(d.value))
      const early = b.decls.find((d, i) => i < last && RESET.test(d.prop) && !d.important)
      if (!early || b.decls.some((d, i) => i > last && d.prop === early.prop)) continue
      ctx.report(early.line, `The animation shorthand below resets ${early.prop}; write animation first.`)
    }
  }
}
