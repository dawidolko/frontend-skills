/*
 * Text shared by the adapters: the digest of a skill (its description, its "## Rules" section and the path of the
 * full skill) that glob-scoped rule files carry, the index of skills for agents that read no skills folder, and the
 * small YAML writers each agent's front matter needs. Every agent's exact syntax is documented in docs/agents.md.
 * digest: The body of a glob-scoped rule file; the description is left out when the front matter already
 * carries it.
 */
import { sections } from '../cli/lib/catalog.mjs'

export const rulesSection = (skill) => sections(skill.body).rules || ''

export function digest(skill, skillPath, { description = true } = {}) {
  return [
    `# ${skill.title} (frontend-skills)`,
    '',
    ...(description ? [skill.description, ''] : []),
    rulesSection(skill),
    '',
    `Before larger changes, read the full skill: \`${skillPath}\`. Explain any rule id with \`npx github:dawidolko/frontend-skills explain <id>\`.`,
    ''
  ].join('\n')
}

export function skillIndex(skills, pathOf) {
  return skills.map((s) => `- \`${s.name}\` (${s.title}): when editing ${s.globs.map((g) => `\`${g}\``).join(', ')}, first read \`${pathOf(s)}\`.`).join('\n')
}

const q = (s) => JSON.stringify(s)
export const yamlList = (key, items) => `${key}:\n${items.map((i) => `  - ${q(i)}`).join('\n')}`
export const yamlFlow = (key, items) => `${key}: [${items.map(q).join(', ')}]`
export const yamlQuoted = (key, v) => `${key}: ${q(v)}`
export const frontMatter = (lines) => `---\n${lines.join('\n')}\n---\n\n`

export const oneLine = (s) => s.replace(/\s+/g, ' ').trim()
