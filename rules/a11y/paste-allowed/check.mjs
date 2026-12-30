/*
 * a11y/paste-allowed: reports a paste handler on a field that only cancels the paste: `return false` or
 * preventDefault() in the attribute, Vue's @paste.prevent and Svelte's on:paste|preventDefault. A handler that reads
 * clipboardData puts the text in itself and is left alone; a handler defined elsewhere cannot be judged here.
 */
const CANCELS = /preventDefault\s*\(|return\s+false/

export default {
  check(ctx) {
    for (const el of ctx.elements(['input', 'textarea'])) {
      const paste = el.attrs.get('onpaste')
      if (!paste || /clipboardData/.test(paste.value)) continue
      const modifier = /[.|]prevent(?:Default)?\b/.test(paste.raw)
      if ((modifier && !paste.value.trim()) || CANCELS.test(paste.value))
        ctx.report(paste, 'This handler blocks pasting, and with it password managers; remove it.')
    }
  }
}
