/*
 * The audit as SARIF 2.1.0, the format code scanning tools read (GitHub code scanning, the SARIF viewers of VS Code
 * and other editors): one run, the rules that have findings with their fix and a link to the dictionary, and one
 * result per finding with its file, line and a fingerprint that survives moved lines. Findings of a running page
 * (--url) have no file and are left out; the caller says how many.
 */
import { fingerprint } from './baseline.mjs'
import { fillHelpers } from './conventions.mjs'
import { version } from './io.mjs'

const SITE = 'https://skills.dawidolko.pl'
const LEVEL = { critical: 'error', serious: 'error', moderate: 'warning', minor: 'note' }

/** The SARIF log as an object. read(file) returns the text of a file. */
export function toSarif({ findings, rules, helpers = {}, read }) {
  const byId = new Map(rules.map((r) => [r.id, r]))
  const inFiles = findings.filter((f) => f.line)
  const ids = [...new Set(inFiles.map((f) => f.id))]
  const describe = (id) => {
    const r = byId.get(id)
    if (!r) return { id }
    return {
      id,
      name: id,
      shortDescription: { text: fillHelpers(r.title, helpers) },
      help: { text: fillHelpers(r.fix, helpers), markdown: `${fillHelpers(r.fix, helpers)}\n\n${r.sources.map((s) => `- [${s.title}](${s.url})`).join('\n')}` },
      helpUri: `${SITE}/rules/${id}/`,
      defaultConfiguration: { level: LEVEL[r.severity] },
      properties: { severity: r.severity, tags: [r.area, ...r.wcag.map((w) => `WCAG ${w}`)] }
    }
  }
  return {
    $schema: 'https://json.schemastore.org/sarif-2.1.0.json',
    version: '2.1.0',
    runs: [
      {
        tool: { driver: { name: 'frontend-skills', semanticVersion: version(), informationUri: SITE, rules: ids.map(describe) } },
        columnKind: 'utf16CodeUnits',
        results: inFiles.map((f) => ({
          ruleId: f.id,
          ruleIndex: ids.indexOf(f.id),
          level: LEVEL[f.severity],
          message: { text: f.message },
          locations: [
            {
              physicalLocation: {
                artifactLocation: { uri: f.file.split('/').map(encodeURIComponent).join('/'), uriBaseId: '%SRCROOT%' },
                region: { startLine: f.line }
              }
            }
          ],
          partialFingerprints: { 'frontendSkills/v1': fingerprint(f, read).print }
        }))
      }
    ]
  }
}
