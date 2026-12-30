/*
 * a11y/justified-text: reports text-align: justify outside print styles.
 */
export default {
  check(ctx) {
    for (const b of ctx.css()) {
      if ([b.prelude, ...b.parents].some((p) => /^@media[^{]*\bprint\b/.test(p)) || b.atRule === 'page') continue
      for (const d of b.decls)
        if (d.prop === 'text-align' && d.value === 'justify') ctx.report(d, 'Justified text leaves uneven gaps between words; use text-align: start.')
    }
  }
}
