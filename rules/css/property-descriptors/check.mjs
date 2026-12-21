/*
 * css/property-descriptors: reports an @property rule that misses syntax or inherits, or misses initial-value while
 * its syntax is not "*", or whose initial-value uses var(). Rules built by a preprocessor (interpolation) are skipped.
 */
export default {
  check(ctx) {
    for (const b of ctx.css()) {
      if (b.atRule !== 'property' || /#\{|\$|@\{/.test(b.prelude) || b.decls.some((d) => /#\{/.test(d.value))) continue
      const name = b.prelude.replace(/^@property\s+/, '')
      const get = (p) => b.decls.find((d) => d.prop === p)
      const missing = ['syntax', 'inherits'].filter((p) => !get(p))
      const syntax = get('syntax')?.value.replace(/["']/g, '').trim()
      if (!get('initial-value') && syntax !== '*') missing.push('initial-value')
      if (missing.length) ctx.report(b.line, `@property ${name} has no ${missing.join(' and no ')}, so the browser ignores the whole rule.`)
      else if (/\bvar\(/.test(get('initial-value')?.value || ''))
        ctx.report(get('initial-value').line, `The initial-value of ${name} cannot use var(), so the browser ignores the whole rule.`)
    }
  }
}
