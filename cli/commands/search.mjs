/*
 * `search <words> [--skills] [--rules] [--limit <n>] [--json]`: finds rules and skills by words, so nobody has to know
 * an id. Every word must occur (in the id, title, description, why or fix); a hit in the id or title counts most.
 * Words are compared without case and by their beginning, so "contrast" finds "contrasts".
 */
import { loadRules, loadSkills } from '../lib/catalog.mjs'
import { parseArgs, UsageError } from '../lib/io.mjs'
import { json, printable, say } from '../lib/text.mjs'

const plain = (s) =>
  String(s || '')
    .toLowerCase()
    .replace(/colour/g, 'color')
const has = (text, word) => {
  const i = text.indexOf(word)
  return i >= 0 && (i === 0 || !/[a-z0-9]/.test(text[i - 1]) || text.split(/[^a-z0-9]+/).some((w) => w.startsWith(word)))
}

export function searchCatalog(words, { rules, skills }) {
  const score = (fields) => {
    let total = 0
    for (const w of words) {
      const best = Math.max(...fields.map(([weight, text]) => (has(plain(text), w) ? weight : 0)))
      if (!best) return 0
      total += best
    }
    return total
  }
  const hits = [
    ...skills.map((s) => ({
      type: 'skill',
      id: s.name,
      title: s.title,
      about: s.description,
      score: score([
        [9, s.name],
        [8, s.title],
        [4, s.description],
        [1, s.body]
      ])
    })),
    ...rules
      .filter((r) => r.status === 'active')
      .map((r) => ({
        type: 'rule',
        id: r.id,
        title: r.title,
        about: r.why,
        score: score([
          [8, r.id],
          [6, r.title],
          [2, r.why],
          [2, r.fix]
        ])
      }))
  ]
  return hits.filter((h) => h.score).sort((a, b) => b.score - a.score || (a.id < b.id ? -1 : 1))
}

export default async function search(argv) {
  const args = parseArgs(argv, ['skills', 'rules', 'json', 'help'])
  const out = say
  if (args.help) {
    out('Usage: frontend-skills search <words> [--skills] [--rules] [--limit <n>] [--json]')
    return 0
  }
  const words = args._.flatMap((w) => plain(w).split(/[^a-z0-9:]+/)).filter(Boolean)
  if (!words.length) throw new UsageError('name what you look for, for example: search focus dialog')
  const limit = args.limit === undefined ? 12 : Number(args.limit)
  if (!Number.isInteger(limit) || limit < 1) throw new UsageError('--limit must be a whole number above 0')
  const both = !args.skills === !args.rules
  const hits = searchCatalog(words, { rules: both || args.rules ? loadRules() : [], skills: both || args.skills ? loadSkills() : [] })
  const shown = hits.slice(0, limit)
  if (args.json) {
    out(json({ total: hits.length, hits: shown.map(({ type, id, title }) => ({ type, id, title })) }))
    return hits.length ? 0 : 1
  }
  if (!hits.length) {
    out(`Nothing found for "${printable(words.join(' '))}". Try fewer or other words, or list --rules for all rules.`)
    return 1
  }
  for (const h of shown) out(`${h.type.padEnd(6)} ${h.id.padEnd(34)} ${h.title}`)
  if (hits.length > shown.length) out(`${hits.length - shown.length} more (--limit ${hits.length}).`)
  out(`Read one with: frontend-skills explain ${shown[0].id}`)
  return 0
}
