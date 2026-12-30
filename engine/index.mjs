/*
 * The static audit engine as the command uses it: it lists the project's files, loads the check of every static rule
 * (rules/<area>/<name>/check.mjs), reads each file at most once and hands them to engine/core.mjs, which runs the
 * checks. The profile can ignore rules and exclude files. With changed it reads only the files changed against a git
 * ref; with lines it keeps only the findings on lines that were added or edited there. The context a check receives
 * is described in docs/architecture.md.
 * readerOf: read(path) for the files under a root, each read once, with LF line endings. It answers "" for everything
 * that is not a regular file inside the root, so a path a check took from the project's own source cannot reach
 * another part of the disk.
 * factsOf: What a check may ask about the disk; see core.mjs.
 * runAudit: Runs the audit. options: { root, rules (from loadRules), profile, stack (Set of detected names),
 * changed (bool), lines (bool: only findings on changed lines, implies changed), base (git ref), scope (a
 * file or folder to limit the audit to), files (override list, for tests) }. Returns { findings, files,
 * rules, changedOnly, linesOnly, unread, read }, where unread names the files over LARGEST.
 */

import { readFileSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { normalizeText } from '../cli/lib/frontmatter.mjs'
import { globToRegExp } from '../cli/lib/glob.mjs'
import { activeChecks, CHECK_ERROR, fileContext, LARGEST, MARKUP_KINDS, runChecks, SCRIPT_KINDS, sortFindings, STYLE_KINDS } from './core.mjs'
import { imageSize } from './image-size.mjs'
import { changedFiles, changedLines, containedFile, listFiles } from './files.mjs'

export { sortFindings }

const CODE = new Set([...MARKUP_KINDS, ...STYLE_KINDS, ...SCRIPT_KINDS])

export async function loadChecks(rules) {
  const out = []
  for (const rule of rules) {
    if (!rule.hasCheck || rule.status !== 'active' || rule.check !== 'static') continue
    const mod = await import(pathToFileURL(path.join(rule.dir, 'check.mjs')).href)
    const impl = mod.default
    if (!impl || typeof impl.check !== 'function') throw new Error(`${rule.id}: check.mjs must export default { check(ctx) }`)
    out.push({ rule, impl, project: rule.applies.includes('project') })
  }
  return out
}

export function readerOf(root) {
  const texts = new Map()
  return (rel) => {
    if (!texts.has(rel)) {
      let t = ''
      const file = containedFile(root, rel)
      try {
        if (file) t = normalizeText(readFileSync(file, 'utf8'))
      } catch {
        t = ''
      }
      texts.set(rel, t)
    }
    return texts.get(rel)
  }
}

const keepsRatio = (blocks) =>
  blocks.some(
    (b) =>
      !b.atRule &&
      b.parents.every((p) => /^@layer\b/.test(p)) &&
      b.decls.some((d) => d.prop === 'height' && d.value.toLowerCase() === 'auto') &&
      b.prelude.split(',').some((s) => s.trim().toLowerCase() === 'img')
  )

function factsOf(root, files, read, stack) {
  let ratio = null
  return {
    imageSize(file, src) {
      if (!src || /^(?:[a-z][a-z0-9+.-]*:|\/\/)|[{}$<]/i.test(src)) return null
      let clean = src.replace(/[?#].*$/, '')
      try {
        clean = decodeURIComponent(clean)
      } catch {
        return null
      }
      const places = clean.startsWith('/')
        ? ['public', 'static', '.'].map((d) => path.posix.join(d, clean))
        : [path.posix.join(path.posix.dirname(file), clean)]
      const found = [...new Set(places.map((p) => containedFile(root, p)).filter(Boolean))]
      return found.length === 1 ? imageSize(new Uint8Array(readFileSync(found[0]))) : null
    },
    imagesKeepRatio() {
      ratio ??=
        stack.has('tailwind') || files.some((f) => /^(css|scss|less|html)$/.test(f.kind) && f.size < 2e6 && keepsRatio(fileContext(f, read(f.path)).css()))
      return ratio
    }
  }
}

export async function runAudit({ root, rules, profile = null, stack = new Set(), changed = false, lines = false, base, scope = '', files } = {}) {
  const exclude = (profile?.audit?.exclude || []).map((g) => globToRegExp(g))
  const all = (files || listFiles(root)).filter((f) => !exclude.some((re) => re.test(f.path)))
  const changedOnly = changed || lines ? changedFiles(root, base) : null
  const only = scope || changedOnly ? (file) => (!scope || file === scope || file.startsWith(`${scope}/`)) && (!changedOnly || changedOnly.has(file)) : null
  const active = activeChecks(await loadChecks(rules), { profile, stack })
  const read = readerOf(root)
  let findings = runChecks({ files: all, read, checks: active, only, profile, root, facts: factsOf(root, all, read, stack) })
  const edited = lines && changedOnly ? changedLines(root, base) : null
  if (edited) findings = findings.filter((f) => f.id === CHECK_ERROR || edited.has(f.file, f.line))
  return {
    findings,
    files: only ? all.filter((f) => only(f.path)).length : all.length,
    rules: active.length,
    changedOnly: changedOnly ? changedOnly.size : null,
    linesOnly: Boolean(edited),
    unread: all.filter((f) => f.size > LARGEST && CODE.has(f.kind) && (!only || only(f.path))).map((f) => f.path),
    read
  }
}
