/*
 * html/nested-form: reports a <form> with another <form> among its native ancestors. A component in between may
 * render its children in a portal, so the search stops there.
 */
export default {
  check(ctx) {
    for (const el of ctx.elements('form'))
      for (let p = el.parent; p && !p.component; p = p.parent)
        if (p.name === 'form') {
          ctx.report(el, `This form is inside the form of line ${p.line}, and the parser drops it; move it out and use the form attribute.`)
          break
        }
  }
}
