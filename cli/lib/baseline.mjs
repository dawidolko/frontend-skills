/*
 * The baseline: the findings a project already had when it adopted the audit, kept in .frontend-skills/baseline.json
 * and committed with the project, so an old code base fails only on new problems. A finding is remembered by its
 * rule, its file and a hash of the text of its line (white space collapsed), not by the line number, so moving code
 * around does not bring old findings back, and editing the line does. The same line twice counts twice. An
 * unchecked file (CHECK_ERROR) is never recorded and never covered.
 * fingerprint: The stable identity of a finding: { rule, file, print }. read(file) returns the file's text.
 * readBaseline: The recorded findings as { rule: { file: { print: count } } }, or null when the project has
 * no baseline.
 * applyBaseline: Splits findings into { fresh, known, gone }: the ones not in the baseline, how many the
 * baseline covers, and how many recorded findings no longer exist (only meaningful after a whole-project
 * audit).
 */
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { CHECK_ERROR } from '../../engine/core.mjs'
import { projectFile } from './install.mjs'
import { today, UsageError, version } from './io.mjs'

export const BASELINE_PATH = '.frontend-skills/baseline.json'

const hash = (text) => createHash('sha256').update(text).digest('hex').slice(0, 16)

export function fingerprint(finding, read) {
  const text = finding.line ? (read(finding.file).split('\n')[finding.line - 1] ?? '') : (finding.message ?? '')
  return { rule: finding.id, file: finding.file, print: hash(text.replace(/\s+/g, ' ').trim()) }
}

export function readBaseline(root) {
  const file = path.join(root, ...BASELINE_PATH.split('/'))
  if (!existsSync(file)) return null
  let data
  try {
    data = JSON.parse(readFileSync(file, 'utf8'))
  } catch (err) {
    throw new UsageError(`${BASELINE_PATH} is not valid JSON (${err.message}); fix it or write it again with audit --update-baseline`)
  }
  if (data?.version !== 1 || !data.findings || typeof data.findings !== 'object') throw new UsageError(`${BASELINE_PATH} has an unknown format`)
  return data.findings
}

export function writeBaseline(root, all, read) {
  const findings = all.filter((f) => f.id !== CHECK_ERROR)
  const out = {}
  for (const f of findings) {
    const { rule, file, print } = fingerprint(f, read)
    out[rule] ??= {}
    out[rule][file] ??= {}
    out[rule][file][print] = (out[rule][file][print] || 0) + 1
  }
  const sorted = (o) => Object.fromEntries(Object.entries(o).sort(([a], [b]) => (a < b ? -1 : 1)))
  const byRule = sorted(Object.fromEntries(Object.entries(out).map(([rule, files]) => [rule, sorted(files)])))
  const target = projectFile(root, BASELINE_PATH)
  mkdirSync(path.dirname(target), { recursive: true })
  writeFileSync(target, `${JSON.stringify({ version: 1, tool: `frontend-skills ${version()}`, updated: today(), findings: byRule }, null, 2)}\n`)
  return findings.length
}

export function applyBaseline(findings, baseline, read) {
  const left = structuredClone(baseline)
  const fresh = []
  let known = 0
  for (const f of findings) {
    const { rule, file, print } = fingerprint(f, read)
    const files = left[rule]?.[file]
    if (rule !== CHECK_ERROR && files?.[print] > 0) {
      files[print]--
      known++
    } else fresh.push(f)
  }
  let gone = 0
  for (const files of Object.values(left)) for (const prints of Object.values(files)) for (const n of Object.values(prints)) gone += n
  return { fresh, known, gone }
}
