/*
 * ui/base-ui-render: reports asChild on a part that this file imports from @base-ui/react (or from the older name
 * @base-ui-components/react). Parts that come from another module are not judged.
 */
import { scriptBlocks } from '../../js/source.mjs'

const IMPORT = /import\s*(?:type\s*)?\{([^}]*)\}\s*from\s*["']@base-ui(?:-components)?\/react(?:\/[\w-]+)?["']/g

export default {
  check(ctx) {
    const parts = new Set()
    for (const { text } of scriptBlocks(ctx))
      for (const m of text.matchAll(IMPORT))
        for (const part of m[1].split(',')) {
          const name = part
            .trim()
            .split(/\s+as\s+/)
            .pop()
          if (name) parts.add(name)
        }
    if (!parts.size) return
    for (const el of ctx.elements())
      if (el.component && el.attrs.has('aschild') && parts.has(el.rawName.split('.')[0]))
        ctx.report(el.attrs.get('aschild'), `Base UI ignores asChild; write <${el.rawName} render={<YourElement />}> and keep the text as its children.`)
  }
}
