#!/usr/bin/env node
/*
 * Keeps the documentation true. It writes a page per skill (docs/skills/), the index of all rules (docs/rules.md),
 * and the output shown in the command pages and READMEs: a comment such as "run: audit | in: fixtures/showcase/before |
 * lines: 12" in front of a code block makes this tool run that command on a copy of the folder and put what it printed
 * into the block ("after:" names a command to run there first), with a longer fence when the output has code blocks of its
 * own. It also compares the numbers of skills and rules the READMEs name with the dictionary. With --check it writes
 * nothing and fails when a file is out of date.
 * Usage: node tools/docs.mjs [--check]
 */
import { spawnSync } from 'node:child_process'
import { cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { packageCost } from '../cli/commands/tokens.mjs'
import { loadRules, loadSkills, PACKAGE_ROOT } from '../cli/lib/catalog.mjs'
import { LIBRARY } from '../design/system.mjs'

const CHECK = process.argv.includes('--check')
const NPX = 'npx github:dawidolko/frontend-skills'
const AREAS = {
  foundations: 'Foundations',
  design: 'Design and UX',
  styling: 'Styling',
  frameworks: 'Frameworks and component libraries',
  accessibility: 'Accessibility',
  performance: 'Performance',
  quality: 'Quality',
  workflow: 'Workflow'
}
const rules = loadRules().filter((r) => r.status === 'active')
const skills = loadSkills()
const cost = new Map(packageCost().map((c) => [c.name, c]))
const byId = new Map(rules.map((r) => [r.id, r]))
const stale = []

const cell = (s) => String(s).replace(/\|/g, '\\|').replace(/</g, '&lt;')
const site = (p) => `https://skills.dawidolko.pl/${p}`

function put(rel, text) {
  const file = path.join(PACKAGE_ROOT, rel)
  const now = existsSync(file) ? readFileSync(file, 'utf8').replace(/\r\n/g, '\n') : null
  if (now === text) return
  stale.push(rel)
  if (!CHECK) writeFileSync(file, text)
}

function skillPage(s) {
  const c = cost.get(s.name)
  const own = s.rules.map((id) => byId.get(id)).filter(Boolean)
  const section = (name) => new RegExp(`^## ${name}\\n+([\\s\\S]*?)\\n+(?=## |$(?![\\s\\S]))`, 'm').exec(s.body)?.[1] || ''
  const near = [...new Set([...s.text.matchAll(/`(fe-[a-z0-9-]+)`/g)].map((m) => m[1]))].filter((n) => n !== s.name)
  const from = `../../skills/${s.area}/${s.name}`
  return `<!-- Written by tools/docs.mjs from ${`skills/${s.area}/${s.name}/SKILL.md`}. Change the skill, not this page. -->

# ${s.title} (\`${s.name}\`)

${s.description}

| | |
| --- | --- |
| Area | ${AREAS[s.area]} |
| Installed when the project has | ${s.requires[0] === 'web' ? 'any front end' : s.requires.map((r) => `\`${r}\``).join(', ')} |
| Loaded for files like | ${cell(
    s.globs
      .slice(0, 6)
      .map((g) => `\`${g}\``)
      .join(' ')
  )}${s.globs.length > 6 ? ' and more' : ''} |
| Size (estimated tokens) | ${c.listing} always, ${c.body} when used${c.references.length ? `, ${c.references.map((r) => r.tokens).join(' and ')} for the reference` : ''} |
| Source | [SKILL.md](${from}/SKILL.md)${c.references.map((r) => `, [${r.file}](${from}/references/${r.file})`).join('')} |

## What it tells the agent

${section('Rules')}

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
${own.map((r) => `| [\`${r.id}\`](../../rules/${r.id}/rule.md) | ${r.severity} | ${{ static: 'audit', browser: 'audit --url', manual: 'a person' }[r.check]} | ${cell(r.title)} |`).join('\n')}

## Install only this one

\`\`\`sh
${NPX} init --only ${s.name}
\`\`\`
${near.length ? `\nIt works together with ${near.map((n) => `[\`${n}\`](${n}.md)`).join(', ')}.\n` : ''}
[All skills](README.md) · [Page on the website](${site(`skills/${s.name}/`)})
`
}

function skillIndex() {
  const parts = Object.entries(AREAS).map(([area, title]) => {
    const list = skills.filter((s) => s.area === area)
    return `## ${title}

| Skill | What for | For projects with | Listing | Body |
| --- | --- | --- | ---: | ---: |
${list.map((s) => `| [\`${s.name}\`](${s.name}.md) | ${cell(s.title)} | ${s.requires[0] === 'web' ? 'any front end' : s.requires.join(', ')} | ${cost.get(s.name).listing} | ${cost.get(s.name).body} |`).join('\n')}`
  })
  return `<!-- Written by tools/docs.mjs. -->

# All skills

${skills.length} skills in ${Object.keys(AREAS).length} areas. \`init\` installs those that fit your project; \`--only\` and \`--without\` narrow the choice by area or name. The last two columns are estimated tokens: the listing is always in the context of the agent, the body only when it uses the skill ([how this is measured](../tokens.md)).

${parts.join('\n\n')}
`
}

function ruleIndex() {
  const areas = [...new Set(rules.map((r) => r.id.split('/')[0]))]
  const count = (check) => rules.filter((r) => r.check === check).length
  return `<!-- Written by tools/docs.mjs. -->

# All rules

${rules.length} rules in ${areas.length} areas: ${count('static')} checked in the source by \`audit\`, ${count('browser')} on a running page by \`audit --url\`, ${count('manual')} for a person or the agent. Each links to its file with the reason, the fix, examples and sources; \`${NPX} explain a11y/img-alt\` prints the same.

${areas.map((a) => `[${a}](#${a})`).join(' · ')}

${areas
  .map(
    (a) => `## ${a}

| Rule | Severity | Check | In one sentence |
| --- | --- | --- | --- |
${rules
  .filter((r) => r.id.startsWith(`${a}/`))
  .map((r) => `| [\`${r.id}\`](../rules/${r.id}/rule.md) | ${r.severity} | ${r.check} | ${cell(r.title)} |`)
  .join('\n')}`
  )
  .join('\n\n')}
`
}

const ran = new Map()

function run(args, folder, before) {
  const key = `${folder}\n${before}\n${args}`
  if (ran.has(key)) return ran.get(key)
  const base = mkdtempSync(path.join(tmpdir(), 'fs-docs-'))
  try {
    const cwd = path.join(base, folder ? path.basename(folder) : 'project')
    cpSync(path.join(PACKAGE_ROOT, folder || 'fixtures/showcase/before'), cwd, { recursive: true })
    const start = (line) => {
      const argv = [...line.matchAll(/"([^"]*)"|(\S+)/g)].map((m) => m[1] ?? m[2])
      const r = spawnSync(process.execPath, [path.join(PACKAGE_ROOT, 'cli/index.mjs'), ...argv], { cwd, encoding: 'utf8' })
      if (r.status > 1) throw new Error(`${line}: ${r.stderr}`)
      return r
    }
    if (before) start(before)
    const r = start(args)
    ran.set(key, r.stdout.replace(/[ \t]+$/gm, '').trimEnd())
    return ran.get(key)
  } finally {
    rmSync(base, { recursive: true, force: true })
  }
}

function fill(rel) {
  const text = readFileSync(path.join(PACKAGE_ROOT, rel), 'utf8').replace(/\r\n/g, '\n')
  const next = text.replace(/(<!-- (run: [^>]+?) -->\n+)(`{3,})(\w*)\n[\s\S]*?\n\3(?!`)/g, (_, head, marker, _was, lang) => {
    const o = Object.fromEntries(marker.split(' | ').map((part) => [part.slice(0, part.indexOf(':')), part.slice(part.indexOf(':') + 1).trim()]))
    const all = run(o.run, o.in, o.after).split('\n')
    const max = o.lines ? Number(o.lines) : all.length
    const shown = all.length > max ? [...all.slice(0, max), `[… ${all.length - max} more lines]`] : all
    const inner = shown.join('\n')
    const fence = inner.includes('```') ? '````' : '```'
    return `${head}${fence}${lang}\n$ ${NPX} ${o.run}\n${inner}\n${fence}`
  })
  put(rel, next)
}

for (const s of skills) put(`docs/skills/${s.name}.md`, skillPage(s))
put('docs/skills/README.md', skillIndex())
put('docs/rules.md', ruleIndex())
const names = new Set(['README.md', ...skills.map((s) => `${s.name}.md`)])
for (const f of readdirSync(path.join(PACKAGE_ROOT, 'docs/skills')))
  if (!names.has(f)) {
    stale.push(`docs/skills/${f} (no such skill)`)
    if (!CHECK) rmSync(path.join(PACKAGE_ROOT, 'docs/skills', f))
  }
for (const f of readdirSync(path.join(PACKAGE_ROOT, 'docs/commands'))) fill(`docs/commands/${f}`)
for (const f of ['docs/reference.md', 'docs/reference.pl.md']) fill(f)
const wrong = []
for (const [rel, words] of [
  ['README.md', ['skills', 'rules']],
  ['README.pl.md', ['skille', encodeURIComponent('reguły')]]
]) {
  fill(rel)
  const text = readFileSync(path.join(PACKAGE_ROOT, rel), 'utf8')
  for (const [what, number] of [
    [words[0], skills.length],
    [words[1], rules.length]
  ])
    if (!text.includes(`badge/${what}-${number}-`)) wrong.push(`${rel}: the badge must say ${number} ${what}`)
  for (const [kind, items] of Object.entries(LIBRARY))
    if (!new RegExp(`design-library\\.md\\)[^\\n]*\\b${items.length}\\b`).test(text)) wrong.push(`${rel}: the library has ${items.length} of ${kind}`)
  const checked = rules.filter((r) => r.check === 'static').length
  if (!text.includes(` ${checked} `)) wrong.push(`${rel}: ${checked} rules are checked in the source`)
}
if (wrong.length || (CHECK && stale.length)) {
  process.stdout.write(`${[...wrong, ...(CHECK ? stale.map((f) => `${f}: out of date, run npm run docs`) : [])].join('\n')}\n`)
  process.exitCode = 1
} else process.stdout.write(CHECK ? 'The documentation matches the code.\n' : `${stale.length} file(s) written.\n`)
