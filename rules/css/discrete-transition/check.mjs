/*
 * css/discrete-transition: reports a part of the transition shorthand that names display, overlay or
 * content-visibility without allow-discrete, unless the file sets transition-behavior somewhere (it may apply to
 * the same element through another rule).
 */
const DISCRETE = /(?:^|\s)(display|overlay|content-visibility)(?=\s|$)/

export default {
  check(ctx) {
    if (/transition-behavior\s*:/.test(ctx.text)) return
    for (const b of ctx.css())
      for (const d of b.decls) {
        if (d.prop !== 'transition') continue
        const part = d.value.split(/,(?![^(]*\))/).find((p) => DISCRETE.test(p.trim()) && !/allow-discrete/.test(p))
        if (part) {
          const name = DISCRETE.exec(part.trim())[1]
          ctx.report(
            d.line,
            `${name} does not transition without allow-discrete, so the element disappears before the exit animation; write "${part.trim()} allow-discrete".`
          )
        }
      }
  }
}
