/*
 * native/text-in-view: reports words written directly between the tags of a View, SafeAreaView, ScrollView or
 * KeyboardAvoidingView imported from React Native. Expressions are not judged: what they give is known at run time.
 */
import { childrenOf, inner } from '../../../engine/helpers.mjs'

const BOX = /^(?:View|SafeAreaView|ScrollView|KeyboardAvoidingView)$/

const withoutBraces = (text) => {
  let depth = 0
  let out = ''
  for (const c of text) {
    if (c === '{') depth++
    if (depth === 0) out += c
    if (c === '}') depth = Math.max(0, depth - 1)
  }
  return out
}

export default {
  check(ctx) {
    if (!/['"]react-native['"]/.test(ctx.text)) return
    for (const el of ctx.elements()) {
      if (!el.component || !BOX.test(el.rawName)) continue
      let rest = inner(ctx, el)
      if (!rest) continue
      for (const c of childrenOf(ctx, el).reverse()) {
        if (c.index < el.contentStart) continue
        const end = (c.end ?? ctx.text.indexOf('/>', c.index) + 2) - el.contentStart
        rest = rest.slice(0, c.index - el.contentStart) + rest.slice(end)
      }
      const words = withoutBraces(rest).trim()
      if (words && !/[<>]/.test(words)) ctx.report(el, `<${el.rawName}> holds text directly; wrap it in <Text>.`)
    }
  }
}
