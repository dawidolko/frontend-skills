/*
 * `search <words> [--skills] [--rules] [--library] [--limit <n>] [--json]`: finds rules, skills and parts of the design
 * library (palette, type, style, pattern, chart, copy) by words, so nobody has to know an id. Every word must occur (in the
 * id, title, description, why or fix); a hit in the id or title counts most.
 * Words are compared without case and by their beginning, so "contrast" finds "contrasts".
 * find: The hits for a sentence in one part of the catalog (rules, skills, library) or in all of it; the MCP server uses it too.
 * hitLines: The hits as lines for a person or an agent.
 */
import { ENTRIES } from '../../design/library.mjs'
import { loadRules, loadSkills } from '../lib/catalog.mjs'
import { parseArgs, UsageError } from '../lib/io.mjs'
import { json, printable, say } from '../lib/text.mjs'

const HELP = `Usage: frontend-skills search <words> [options]

  --skills      only skills
  --rules       only rules
  --library     only the design library: palette, type, style, pattern, chart, copy
  --limit <n>   how many to show (default 12)
  --json        print the result as JSON

A kind is a word like any other: search palette warm, search chart share, search copy error
`

const plain = (s) =>
  String(s || '')
    .toLowerCase()
    .replace(/colour/g, 'color')
const has = (text, word) => {
  const i = text.indexOf(word)
  return i >= 0 && (i === 0 || !/[a-z0-9]/.test(text[i - 1]) || text.split(/[^a-z0-9]+/).some((w) => w.startsWith(word)))
}

const byScore = (a, b) => b.score - a.score || (a.id < b.id ? -1 : 1)

export function searchCatalog(words, { rules = [], skills = [], library = [] }) {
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
      })),
    ...library.map((e) => ({
      type: e.kind,
      id: e.id,
      title: `${e.name}: ${e.about}`,
      about: e.about,
      score: score([
        [8, e.id],
        [7, e.name],
        [5, e.words],
        [2, e.about]
      ])
    }))
  ]
  return hits.filter((h) => h.score).sort(byScore)
}

export function find(sentence, part = 'all') {
  const words = plain(sentence)
    .split(/[^a-z0-9:]+/)
    .filter(Boolean)
  if (!words.length) throw new UsageError('name what you look for, for example: search focus dialog')
  const wanted = (name) => part === 'all' || part === name
  const hits = searchCatalog(words, {
    rules: wanted('rules') ? loadRules() : [],
    skills: wanted('skills') ? loadSkills() : [],
    library: wanted('library') ? ENTRIES : []
  })
  return { words, hits }
}

export function hitLines(shown) {
  const wide = Math.max(6, ...shown.map((h) => h.type.length))
  return shown.map((h) => `${h.type.padEnd(wide)} ${h.id.padEnd(34)} ${h.title.length > 150 ? `${h.title.slice(0, 149).trimEnd()}…` : h.title}`)
}

export default async function search(argv) {
  const args = parseArgs(argv, ['skills', 'rules', 'library', 'json', 'help'])
  if (args.help) {
    process.stdout.write(HELP)
    return 0
  }
  const limit = args.limit === undefined ? 12 : Number(args.limit)
  if (!Number.isInteger(limit) || limit < 1) throw new UsageError('--limit must be a whole number above 0')
  const parts = ['skills', 'rules', 'library'].filter((p) => args[p])
  const found = (parts.length ? parts : ['all']).map((p) => find(args._.join(' '), p))
  const hits = found.flatMap((f) => f.hits).sort(byScore)
  const shown = hits.slice(0, limit)
  if (args.json) {
    say(json({ total: hits.length, hits: shown.map(({ type, id, title }) => ({ type, id, title })) }))
    return hits.length ? 0 : 1
  }
  if (!hits.length) {
    say(`Nothing found for "${printable(found[0].words.join(' '))}". Try fewer or other words, or list --rules for all rules.`)
    return 1
  }
  for (const line of hitLines(shown)) say(line)
  if (hits.length > shown.length) say(`${hits.length - shown.length} more (--limit ${hits.length}).`)
  say(`Read one with: frontend-skills explain ${shown[0].id}`)
  return 0
}
