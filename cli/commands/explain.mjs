/*
 * `explain <rule id | skill name | library id> [--json]`: prints a rule from the dictionary (title, severity, check kind, WCAG criteria, why,
 * fix, examples, sources, owning skill). Inside a project, placeholders name the project's own helpers. A deprecated
 * id is followed to the rule that replaced it. With the name of a skill it prints what the skill is for, its rules
 * section and the rules it teaches; with a part of the design library (palette/spruce-paper) what it is for and its values.
 */
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { details, ENTRIES, entry } from '../../design/library.mjs'
import { findRule, loadRules, loadSkills } from '../lib/catalog.mjs'
import { fillHelpers } from '../lib/conventions.mjs'
import { parseArgs, rootOf, UsageError } from '../lib/io.mjs'
import { readProfile } from '../lib/profile.mjs'
import { json, printable, say } from '../lib/text.mjs'

function explainSkill(s, rules, { asJson, out }) {
  const own = rules.filter((r) => s.rules.includes(r.id))
  if (asJson) {
    out(json({ name: s.name, title: s.title, area: s.area, requires: s.requires, description: s.description, rules: own.map((r) => r.id) }))
    return
  }
  out(`${s.name}  (${s.area}, for projects with: ${s.requires.join(', ')})`)
  out(s.description)
  out(`\nRules\n${/^## Rules\n+([\s\S]*?)\n+(?=## )/m.exec(s.body)?.[1] || ''}`)
  out(`\nChecked by\n${own.map((r) => `  ${r.id.padEnd(32)} ${r.check.padEnd(7)} ${r.title}`).join('\n')}`)
}

export default async function explain(argv) {
  const args = parseArgs(argv, ['json', 'help'])
  const out = say
  const id = args._[0]
  if (args.help || !id) {
    if (!id && !args.help) throw new UsageError('name a rule or a skill, for example: explain a11y/img-alt (find one with: search alt text)')
    out('Usage: frontend-skills explain <rule id | skill name | library id> [--json]')
    return 0
  }
  const rules = loadRules()
  const skill = id.includes('/') ? null : loadSkills().find((s) => s.name === id || s.name === `fe-${id}`)
  if (skill) {
    explainSkill(skill, rules, { asJson: args.json, out })
    return 0
  }
  const part = entry(id)
  if (part) {
    const parts = details(part)
    if (args.json) out(json({ id: part.id, name: part.name, ...Object.fromEntries(parts.map(([k, v]) => [k, v])) }))
    else out([`${part.id}  ${part.name}`, ...parts.map(([k, v]) => `\n${k}\n${v}`)].join('\n'))
    return 0
  }
  const found = findRule(rules, id)
  if (!found) {
    const near = [...rules, ...ENTRIES].filter((r) => r.id.includes(id.split('/').pop())).map((r) => r.id)
    throw new UsageError(
      `no rule, skill or part of the library "${printable(id)}"${near.length ? `; did you mean ${near.slice(0, 5).join(', ')}?` : '; try: search <words>'}`
    )
  }
  const r = found.rule
  const fill = (t) => fillHelpers(t, readProfile(rootOf(args))?.helpers || {})
  if (args.json) {
    out(
      json({
        id: r.id,
        via: found.via,
        title: fill(r.title),
        severity: r.severity,
        check: r.check,
        wcag: r.wcag,
        level: r.level,
        requires: r.requires,
        why: fill(r.why),
        fix: fill(r.fix),
        sources: r.sources,
        skill: r.skill
      })
    )
    return 0
  }
  if (found.via.length) out(`${found.via.join(' -> ')} was replaced by ${r.id}.\n`)
  out(`${r.id}  (${r.severity}, ${r.check}${r.wcag.length ? `, WCAG ${r.wcag.join(', ')}${r.level ? ` level ${r.level}` : ''}` : ''})`)
  out(fill(r.title))
  out(`\nWhy\n${fill(r.why)}`)
  out(`\nFix\n${fill(r.fix)}`)
  if (r.hasCheck) {
    const { default: impl } = await import(pathToFileURL(path.join(r.dir, 'check.mjs')).href)
    if (impl.fix) out(`\naudit --fix ${impl.fix === 'edit' ? 'applies it where no decision is needed' : 'proposes a change for you to decide'}.`)
  }
  if (r.examples) out(`\nExamples\n${r.examples}`)
  out(`\nSources\n${r.sources.map((s) => `- ${s.title}: ${s.url}`).join('\n')}`)
  if (r.requires.length) out(`\nRuns only in projects with: ${r.requires.join(', ')}`)
  out(`\nTaught by the skill ${r.skill}.`)
  return 0
}
