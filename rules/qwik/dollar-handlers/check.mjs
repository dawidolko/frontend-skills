/*
 * qwik/dollar-handlers: reports a camel-case on… attribute without a trailing $ on a native element in a file that
 * uses Qwik (imports it, or wraps a component in component$). React islands made with qwikify$ live in files with
 * the @jsxImportSource react pragma and are skipped.
 */
export default {
  check(ctx) {
    if (/@jsxImportSource\s+react/.test(ctx.text) || !/["']@(?:builder\.io\/qwik|qwik\.dev\/core)|\bcomponent\$\s*\(/.test(ctx.text)) return
    for (const el of ctx.elements()) {
      if (el.component) continue
      for (const a of el.attrs.values()) if (/^on[A-Z]\w*$/.test(a.raw)) ctx.report(a, `Qwik ignores ${a.raw}; write ${a.raw}$.`)
    }
  }
}
