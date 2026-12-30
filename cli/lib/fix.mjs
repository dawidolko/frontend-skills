/*
 * `audit --fix`: turns what the checks proposed (engine/fix.mjs) into changes of files. An edit is applied only where the
 * check said that one edit is right; everything else becomes a suggestion for a person. A file with uncommitted changes is
 * left alone, so that `git diff` afterwards shows this command's work and nothing else; --force lifts that. Line endings and
 * a byte order mark stay as they were.
 * planFixes: { files: [{ file, path, text, edits, done, next }], suggestions, blocked: [{ file, why, n }] }.
 * writeFixes: Writes the planned files.
 */
import { lstatSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { applyEdits } from '../../engine/fix.mjs'
import { changedFiles, containedFile } from '../../engine/files.mjs'

const LANG = /^[a-z]{2,3}(-[A-Za-z0-9]{2,8})*$/

export const isLang = (tag) => LANG.test(tag)

export function planFixes(root, findings, { lang = null, force = false } = {}) {
  const byFile = new Map()
  const suggestions = []
  for (const f of findings) {
    if (!f.fix) continue
    const edits = f.fix.edits || (lang && f.fix.withLang ? f.fix.withLang(lang) : null)
    if (!edits) {
      suggestions.push({ id: f.id, file: f.file, line: f.line, text: f.fix.suggest })
      continue
    }
    if (!byFile.has(f.file)) byFile.set(f.file, [])
    byFile.get(f.file).push({ finding: f, edits })
  }
  const dirty = force ? new Set() : changedFiles(root)
  const files = []
  const blocked = []
  for (const [file, groups] of byFile) {
    const stop = (why) => blocked.push({ file, why, n: groups.length })
    const real = containedFile(root, file)
    if (!real || lstatSync(path.join(root, file)).isSymbolicLink()) stop('a symbolic link')
    else if (!dirty) stop('no git history to go back to')
    else if (dirty.has(file)) stop('uncommitted changes')
    else {
      const bytes = readFileSync(real)
      const raw = bytes.toString('utf8')
      if (!Buffer.from(raw).equals(bytes)) {
        stop('not in UTF-8')
        continue
      }
      if (/\r\n/.test(raw) && /(^|[^\r])\n|\r(?!\n)/.test(raw)) {
        stop('mixed line endings')
        continue
      }
      const text = raw.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')
      const { text: fixed, done, skipped, edits } = applyEdits(text, groups)
      const lines = /\r\n/.test(raw) ? fixed.replace(/\n/g, '\r\n') : fixed
      const next = raw.startsWith('\uFEFF') ? `\uFEFF${lines}` : lines
      files.push({ file, path: real, text, edits, done: done.map((g) => g.finding), later: skipped.length, next })
    }
  }
  return { files, suggestions, blocked }
}

export function writeFixes(files) {
  for (const f of files) writeFileSync(f.path, f.next)
}
