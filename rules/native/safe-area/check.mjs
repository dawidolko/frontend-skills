/*
 * native/safe-area: reports an import of SafeAreaView from the react-native package.
 */
const IMPORT = /\bimport\s*\{([^{}]*)\}\s*from\s*['"]react-native['"]/g

export default {
  check(ctx) {
    for (const m of ctx.text.matchAll(IMPORT))
      if (/\bSafeAreaView\b/.test(m[1]))
        ctx.report(
          ctx.lineOf(m.index + m[0].indexOf('SafeAreaView')),
          'SafeAreaView of react-native is deprecated; import it from react-native-safe-area-context.'
        )
  }
}
