/*
 * Shared by the Solid checks: whether a JSX file is Solid code, and for which major version.
 * isSolid: False for a file that imports React or names it in a pragma. In a project that also depends on React or
 * Preact, a file must import from Solid to count, because plain JSX looks the same in both.
 * solidMajor: The major version from the project profile; without one, a file that imports @solidjs/web is version 2
 * and any other version 1.
 */
import { majorOf } from '../../engine/helpers.mjs'

const FROM_SOLID = /["'](?:solid-js|@solidjs\/)|@jsxImportSource\s+(?:solid-js|@solidjs\/)/
const FROM_REACT = /\bfrom\s*["'](?:react|preact)(?:\/[^"']*)?["']|@jsxImportSource\s+p?react/

export function isSolid(ctx) {
  if (FROM_SOLID.test(ctx.text)) return true
  if (FROM_REACT.test(ctx.text)) return false
  return !(ctx.profile?.projects || []).some((p) => 'react' in (p.frameworks || {}) || 'preact' in (p.frameworks || {}))
}

export const solidMajor = (ctx) => majorOf(ctx, 'solid') ?? (/["']@solidjs\/web["']/.test(ctx.text) ? 2 : 1)
