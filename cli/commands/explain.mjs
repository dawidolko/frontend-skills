/*
 * `explain <rule id | skill name | library id> [--json]`: prints a rule from the dictionary (title, severity, check kind, WCAG criteria, why,
 * fix, examples, sources, owning skill). Inside a project, placeholders name the project's own helpers. A deprecated
 * id is followed to the rule that replaced it. With the name of a skill it prints what the skill is for, its rules
 * section and the rules it teaches; with a part of the design library (palette/spruce-paper) what it is for and its values.
 * explanation: The same as { data, text } for the MCP server; throws a UsageError with the nearest ids for an unknown one.
 */
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { details, ENTRIES, entry } from '../../design/library.mjs'
import { findRule, loadRules, loadSkills } from '../lib/catalog.mjs'
import { fillHelpers } from '../lib/conventions.mjs'
import { parseArgs, rootOf, UsageError } from '../lib/io.mjs'
import { readProfile } from '../lib/profile.mjs'
import { json, printable, say } from '../lib/text.mjs'

function skillText(s, rules) {
  const own = rules.filter((r) => s.rules.includes(r.id))
  return {
    data: { name: s.name, title: s.title, area: s.area, requires: s.requires, description: s.description, rules: own.map((r) => r.id) },
    text: [
      `${s.name}  (${s.area}, for projects with: ${s.requires.join(', ')})`,
      s.description,
      `\nRules\n${/^## Rules\n+([\s\S]*?)\n+(?=## )/m.exec(s.body)?.[1] || ''}`,
      `\nChecked by\n${own.map((r) => `  ${r.id.padEnd(32)} ${r.check.padEnd(7)} ${r.title}`).join('\n')}`
    ].join('\n')
  }
}

function partText(part) {
  const parts = details(part)
  return {
    data: { id: part.id, name: part.name, ...Object.fromEntries(parts) },
    text: [`${part.id}  ${part.name}`, ...parts.map(([k, v]) => `\n${k}\n${v}`)].join('\n')
  }
}

async function ruleText({ rule: r, via }, helpers) {
  const fill = (t) => fillHelpers(t, helpers)
  const out = []
  if (via.length) out.push(`${via.join(' -> ')} was replaced by ${r.id}.\n`)
  out.push(`${r.id}  (${r.severity}, ${r.check}${r.wcag.length ? `, WCAG ${r.wcag.join(', ')}${r.level ? ` level ${r.level}` : ''}` : ''})`)
  out.push(fill(r.title), `\nWhy\n${fill(r.why)}`, `\nFix\n${fill(r.fix)}`)
  if (r.hasCheck) {
    const { default: impl } = await import(pathToFileURL(path.join(r.dir, 'check.mjs')).href)
    if (impl.fix) out.push(`\naudit --fix ${impl.fix === 'edit' ? 'applies it where no decision is needed' : 'proposes a change for you to decide'}.`)
  }
  if (r.examples) out.push(`\nExamples\n${r.examples}`)
  out.push(`\nSources\n${r.sources.map((s) => `- ${s.title}: ${s.url}`).join('\n')}`)
  if (r.requires.length) out.push(`\nRuns only in projects with: ${r.requires.join(', ')}`)
  out.push(`\nTaught by the skill ${r.skill}.`)
  const { id, severity, check, wcag, level, requires, sources, skill } = r
  return {
    data: { id, via, title: fill(r.title), severity, check, wcag, level, requires, why: fill(r.why), fix: fill(r.fix), sources, skill },
    text: out.join('\n')
  }
}

export async function explanation(id, root) {
  const rules = loadRules()
  const skill = id.includes('/') ? null : loadSkills().find((s) => s.name === id || s.name === `fe-${id}`)
  if (skill) return skillText(skill, rules)
  const part = entry(id)
  if (part) return partText(part)
  const found = findRule(rules, id)
  if (found) return ruleText(found, readProfile(root)?.helpers || {})
  const near = [...rules, ...ENTRIES].filter((r) => r.id.includes(id.split('/').pop())).map((r) => r.id)
  throw new UsageError(
    `no rule, skill or part of the library "${printable(id)}"${near.length ? `; did you mean ${near.slice(0, 5).join(', ')}?` : '; try: search <words>'}`
  )
}

export default async function explain(argv) {
  const args = parseArgs(argv, ['json', 'help'])
  const id = args._[0]
  if (args.help || !id) {
    if (!id && !args.help) throw new UsageError('name a rule or a skill, for example: explain a11y/img-alt (find one with: search alt text)')
    say('Usage: frontend-skills explain <rule id | skill name | library id> [--json]')
    return 0
  }
  const { data, text } = await explanation(id, rootOf(args))
  say(args.json ? json(data) : text)
  return 0
}
