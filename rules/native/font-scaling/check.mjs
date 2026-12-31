/*
 * native/font-scaling: reports allowFontScaling={false} on any component.
 */
export default {
  check(ctx) {
    for (const el of ctx.elements()) {
      const scaling = el.attrs.get('allowfontscaling')
      if (el.component && scaling?.dynamic && scaling.value.trim() === 'false')
        ctx.report(el, 'allowFontScaling={false} ignores the text size a person chose; limit it with maxFontSizeMultiplier if you must.')
    }
  }
}
