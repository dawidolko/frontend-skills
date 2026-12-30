/*
 * solid/no-removed-api: in a project on Solid 2 (from the profile, or a file that imports @solidjs/web), reports
 * imports from the removed solid-js/* entries, removed names imported from solid-js, and the classList, use:, attr:,
 * bool:, on: and oncapture: attributes on native elements.
 */
import { findInRaw } from '../../js/source.mjs'
import { isSolid, solidMajor } from '../solid.mjs'

const NOW = {
  Suspense: 'Loading',
  SuspenseList: 'Reveal',
  ErrorBoundary: 'Errored',
  Index: '<For keyed={false}>',
  mergeProps: 'merge',
  splitProps: 'omit',
  unwrap: 'snapshot',
  onMount: 'onSettled',
  createSelector: 'createProjection',
  createResource: 'an async createMemo with <Loading>',
  createComputed: 'createMemo',
  batch: 'the default batching, or flush()',
  startTransition: 'isPending or an optimistic value',
  useTransition: 'isPending or an optimistic value',
  on: 'the first function of createEffect',
  onError: '<Errored>',
  catchError: '<Errored>',
  produce: 'the draft that a store setter receives',
  createMutable: 'createStore',
  observable: 'createEffect',
  indexArray: 'mapArray'
}
const ENTRY = { web: '@solidjs/web', store: 'solid-js', h: '@solidjs/h', html: '@solidjs/html', universal: '@solidjs/universal' }

export default {
  check(ctx) {
    if (!isSolid(ctx) || solidMajor(ctx) < 2) return
    for (const { match, index } of findInRaw(ctx, /\bimport\s+(?:type\s+)?(?:\{([^}]*)\}|[\w$*\s,]+)\s*from\s*["']solid-js(?:\/([\w-]+))?["']/g)) {
      const line = ctx.lineOf(index)
      if (match[2] && ENTRY[match[2]]) ctx.report(line, `solid-js/${match[2]} does not exist in Solid 2; import from ${ENTRY[match[2]]}.`)
      for (const part of (match[1] || '').split(',')) {
        const name = part
          .trim()
          .replace(/^type\s+/, '')
          .split(/\s+as\s+/)[0]
        if (Object.hasOwn(NOW, name)) ctx.report(line, `${name} was removed in Solid 2; use ${NOW[name]}.`)
      }
    }
    for (const el of ctx.elements()) {
      if (el.component) continue
      for (const a of el.attrs.values())
        if (a.raw === 'classList') ctx.report(a, 'classList was removed in Solid 2; pass the object to class.')
        else if (/^(?:use|attr|bool|on|oncapture):/.test(a.raw))
          ctx.report(
            a,
            `${a.raw} was removed in Solid 2; use ${/^use/.test(a.raw) ? 'a ref function' : /^on/.test(a.raw) ? 'onClick-style handlers or a ref function' : 'the plain attribute'}.`
          )
    }
  }
}
