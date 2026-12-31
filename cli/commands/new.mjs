/*
 * `new rule <area>/<name> [--static]` and `new skill <area>/<fe-name>`: for contributors, in a clone of this
 * repository. Writes the files the validator expects with every section in place, so `npm run validate` names what is
 * left to fill in. Never overwrites a file.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { RULE_AREAS, SKILL_AREAS } from '../lib/catalog.mjs'
import { parseArgs, rootOf, UsageError, version } from '../lib/io.mjs'
import { say } from '../lib/text.mjs'

const HELP = `Usage: frontend-skills new rule <area>/<name> [--static]
       frontend-skills new skill <area>/fe-<name>

  --static   also write check.mjs and the two fixtures of a rule checked in the source

Run it in a clone of the repository. Areas of rules: ${RULE_AREAS.join(', ')}.
Areas of skills: ${SKILL_AREAS.join(', ')}.
`

const rule = (id, isStatic) => `---
id: ${id}
title: One sentence that is true when the rule is kept.
severity: moderate
check: ${isStatic ? 'static' : 'manual'}
applies:
  - html
  - jsx
  - vue
  - svelte
  - astro
sources:
  - title: "Name of the public standard, section"
    url: https://example.org/
skill: fe-html
since: ${version()}
---

## Why

Who is hurt, and how, when the rule is broken.

## Fix

The smallest correct change, with the element or property in \`code\`.

## Examples

\`\`\`html
<!-- bad -->
<!-- good -->
\`\`\`
`

const check = (id) => `/*
 * ${id}: what it reports, and which cases it leaves alone because the source does not prove them.
 */
export default {
  check(ctx) {
    for (const el of ctx.elements()) if (el.name === 'example-element') ctx.report(el, 'Say what is wrong here and what to write instead.')
  }
}
`

const skill = (name, area) => `---
name: ${name}
description: What it does, for which files, in one or two sentences. Use when the person asks for this, or when that file is edited.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: ${name.replace(/^fe-/, '').replace(/-/g, ' ')}
  area: ${area}
  lane: A
  requires: web
  globs: "**/*.html"
  rules: "a11y/img-alt"
  version: ${version()}
---

# ${name.replace(/^fe-/, '').replace(/-/g, ' ')}

Read \`.frontend-skills/profile.json\` and \`.frontend-skills/lessons.md\` first when they exist; a confirmed lesson wins over this skill.

## Rules

- At most twelve, the most important first, with the rule id (a11y/img-alt).

## Do this

1. The steps in order.

## Check

- \`npx github:dawidolko/frontend-skills audit --changed\` and what a person has to look at.

## References

- [references/reference.md](references/reference.md): what it holds. Read it when you need the detail.
- [references/example.md](references/example.md): one task, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
`

const reference = (name) => `# Reference

Depth for \`${name}\`.

## Sources

- Name of the source: https://example.org/
`

const example = () => `# Worked example: the task in a few words

The task: "What somebody asks for."

## Bad

\`\`\`html
<img src="/bowl.jpg" width="640" height="480">
\`\`\`

The audit reports \`a11y/img-alt\`.

## Good

\`\`\`html
<img src="/bowl.jpg" width="640" height="480" alt="Bowl with a dark glaze">
\`\`\`

## Why

- What goes wrong for whom in the first version, and what the second one does about it.

## Checklist

- [ ] \`npx github:dawidolko/frontend-skills audit --changed\` reports nothing.
- [ ] What a person has to try.
- [ ] What a person has to look at.
- [ ] What has to be true before it is done.
`

export default async function create(argv) {
  const args = parseArgs(argv, ['static', 'help'])
  const out = say
  if (args.help) {
    process.stdout.write(HELP)
    return 0
  }
  const [kind, id = ''] = args._
  const areas = { rule: RULE_AREAS, skill: SKILL_AREAS }[kind]
  if (!areas) throw new UsageError('say what to create: new rule <area>/<name>, or new skill <area>/fe-<name>')
  const root = rootOf(args)
  let own = null
  try {
    own = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8')).name
  } catch {
    own = null
  }
  if (own !== 'frontend-skills') throw new UsageError('run this in a clone of the frontend-skills repository')
  const m = /^([a-z][a-z0-9]*)\/([a-z0-9]+(?:-[a-z0-9]+)*)$/.exec(id)
  if (!m || !areas.includes(m[1])) throw new UsageError(`the id is <area>/<name> with one of these areas: ${areas.join(', ')}`)
  if (kind === 'skill' && !m[2].startsWith('fe-')) throw new UsageError('the name of a skill starts with "fe-"')
  const base = `${kind}s/${id}`
  if (existsSync(path.join(root, base))) throw new UsageError(`${base} exists already`)
  const files =
    kind === 'skill'
      ? { 'SKILL.md': skill(m[2], m[1]), 'references/reference.md': reference(m[2]), 'references/example.md': example() }
      : {
          'rule.md': rule(id, args.static),
          ...(args.static
            ? { 'check.mjs': check(id), 'fixtures/bad.html': '<example-element></example-element>\n', 'fixtures/good.html': '<p>Text</p>\n' }
            : {})
        }
  for (const [name, text] of Object.entries(files)) {
    const file = path.join(root, base, name)
    mkdirSync(path.dirname(file), { recursive: true })
    writeFileSync(file, text)
    out(`${base}/${name}`)
  }
  out(
    kind === 'rule'
      ? 'Next: fill it in, add the id to metadata.rules of the skill it names, then npm run check.'
      : 'Next: fill it in, add it to docs/skills-plan.md, then npm run check.'
  )
  return 0
}
