/*
 * The tools of the MCP server: search, explain, audit, contrast and design, each a call of the function behind the
 * command of the same name. They read the project and answer with text; none of them writes a file, starts a program
 * other than git, or uses the network.
 * toolsFor: The tools for a project folder.
 */
import { homedir } from 'node:os'
import path from 'node:path'
import { STYLES } from '../../design/data/styles.mjs'
import { STACKS as DESIGN_STACKS, stackFiles } from '../../design/stacks.mjs'
import { loadChecks } from '../../engine/index.mjs'
import { STACKS, snippetAudit } from '../../engine/snippet.mjs'
import { runProjectAudit } from '../commands/audit.mjs'
import { measure } from '../commands/contrast.mjs'
import { make, stackOf, telling } from '../commands/design.mjs'
import { explanation } from '../commands/explain.mjs'
import { find, hitLines } from '../commands/search.mjs'
import { loadRules, SEVERITIES } from './catalog.mjs'
import { ToolError } from './mcp.mjs'
import { toJson } from './report.mjs'
import { json, printable } from './text.mjs'

const FILES = [
  'DESIGN.md',
  'tokens.css',
  'components.css',
  'theme.css',
  'tokens.json',
  'preview.html',
  ...DESIGN_STACKS.flatMap((s) => Object.keys(stackFiles(s)))
]
const text = (description, more = {}) => ({ type: 'string', maxLength: 300, description, ...more })
const readOnly = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false }

const inProject = (root, given) => {
  const rel = path.relative(root, path.resolve(root, given)).split(path.sep).join('/')
  if (rel === '..' || rel.startsWith('../') || path.isAbsolute(rel)) throw new ToolError(`${printable(given)} is outside the project ${printable(root)}`)
  return rel
}

const report = (counts, blocks) =>
  [`${SEVERITIES.map((s) => `${counts[s]} ${s}`).join(', ')}. A clean result is not a proof: automated checks find only part of the problems.`, ...blocks].join(
    '\n'
  )

const grouped = (findings, rules, helpers) => {
  const { counts, rules: byRule } = toJson({ findings, rules, failOn: 'none', helpers })
  return report(
    counts,
    Object.entries(byRule).map(([id, r]) => {
      const more = r.at.length > 20 ? ` and ${r.at.length - 20} more` : ''
      return `\n${id} (${r.s}, ${r.at.length}×)\n  fix: ${printable(r.fix)}\n  at: ${r.at.slice(0, 20).map(printable).join(', ')}${more}`
    })
  )
}

export function toolsFor(root) {
  let snippets = null
  const wide = [homedir(), path.parse(root).root].includes(root)

  async function auditProject({ path: given, changed = false }) {
    if (wide) throw new ToolError('The server was started in a home folder, not in a project. Start it with --cwd <project folder>, or pass code and kind.')
    const scope = given ? inProject(root, given) : ''
    const res = await runProjectAudit(root, { scope, changed })
    const what = `${res.files} ${res.files === 1 ? 'file' : 'files'} read, ${res.rulesRun} rules run${changed ? ', only files changed since the last commit' : ''}`
    if (!res.files) return `${what}. ${changed ? 'Nothing that the audit reads has changed.' : 'There is no file the audit reads at this path.'}`
    const known = res.baseline?.known ? `\n${res.baseline.known} findings recorded in the baseline are left out.` : ''
    return `${what}: ${grouped(res.findings, res.rules, res.helpers)}${known}`
  }

  async function auditSnippet({ code, kind }) {
    if (!kind) throw new ToolError(`Say what the code is with kind: ${Object.keys(STACKS).join(', ')}.`)
    const rules = loadRules()
    snippets ??= snippetAudit(await loadChecks(rules))
    const { findings, ran, needProject } = snippets({ text: code, kind })
    const placed = findings.map((f) => ({ ...f, file: 'line' }))
    return `${ran} rules run on the snippet; ${needProject} more need the whole project: ${grouped(placed, rules, {})}`
  }

  return [
    {
      name: 'search',
      title: 'Search rules, skills and the design library',
      description:
        'Finds front-end rules (accessibility, performance, SEO, security, React, Vue, Svelte, Angular, CSS), skills and parts of the design library (palette, type, style, pattern, chart, copy) by words. Every word must occur, so use one to three words. Read a hit with explain.',
      inputSchema: {
        type: 'object',
        properties: {
          query: text('One to three words, for example: focus dialog, palette warm, copy error'),
          part: { type: 'string', enum: ['all', 'rules', 'skills', 'library'], description: 'Where to look (default all)' },
          limit: { type: 'integer', minimum: 1, maximum: 50, description: 'How many hits (default 12)' }
        },
        required: ['query'],
        additionalProperties: false
      },
      annotations: readOnly,
      run({ query, part = 'all', limit = 12 }) {
        const { hits } = find(query, part)
        if (!hits.length) return 'Nothing found. Try fewer or other words.'
        const rest = hits.length > limit ? [`${hits.length - limit} more.`] : []
        return [...hitLines(hits.slice(0, limit)), ...rest].join('\n')
      }
    },
    {
      name: 'explain',
      title: 'Explain a rule, a skill or a part of the design library',
      description:
        'Gives a rule with why, fix, examples, WCAG criteria and sources; a skill with its rules; or the values of a palette, type pairing, style, page pattern, chart or copy pattern.',
      inputSchema: {
        type: 'object',
        properties: { id: text('An id from search or audit, for example a11y/img-alt, fe-forms, palette/spruce-paper') },
        required: ['id'],
        additionalProperties: false
      },
      annotations: readOnly,
      run: async ({ id }) => (await explanation(id, root)).text
    },
    {
      name: 'audit',
      title: 'Audit front-end code',
      description:
        'Checks source against the static rules and gives rule ids, the fix and the places. Without arguments it reads the whole project; path limits it to a file or folder, changed to files changed since the last commit. To check code that is not saved yet, pass code and kind instead. Changes nothing.',
      inputSchema: {
        type: 'object',
        properties: {
          path: text('A file or folder of the project', { maxLength: 1000 }),
          changed: { type: 'boolean', description: 'Only files changed since the last commit' },
          code: { type: 'string', maxLength: 400000, description: 'The code itself, instead of path' },
          kind: { type: 'string', enum: Object.keys(STACKS), description: 'What code is; jsx also stands for TSX, angular for a template' }
        },
        additionalProperties: false
      },
      annotations: readOnly,
      run(args) {
        if (args.code === undefined) return auditProject(args)
        if (args.path !== undefined || args.changed) throw new ToolError('Pass either code with kind, or path and changed.')
        return auditSnippet(args)
      }
    },
    {
      name: 'contrast',
      title: 'Measure the contrast of two colours',
      description:
        'The WCAG 2 contrast ratio of a text colour on a background, what it is enough for, and the nearest colours of the same hue that pass. Use it instead of guessing a ratio.',
      inputSchema: {
        type: 'object',
        properties: {
          text: text('The text colour: hex, name, rgb(), hsl(), hwb(), oklab() or oklch()'),
          background: text('The background colour, without transparency'),
          min: { type: 'number', minimum: 1, maximum: 21, description: 'The ratio to reach (default 4.5; 3 for large text, icons and borders)' }
        },
        required: ['text', 'background'],
        additionalProperties: false
      },
      annotations: readOnly,
      run: (args) => measure(args.text, args.background, args.min).text
    },
    {
      name: 'design',
      title: 'Make a design system from a brief',
      description:
        'Turns one line (what it is, how it should feel, who it is for; English or Polish) into a design system: style, colours in light and dark with every text pair measured, type, spacing and components, with the reasons. Returns the text of the files; writes nothing. The same brief always gives the same files.',
      inputSchema: {
        type: 'object',
        properties: {
          brief: text('For example: clinic booking, calm, for older people'),
          pick: { type: 'integer', minimum: 1, maximum: 3, description: 'Which of the three directions (default 1)' },
          style: { type: 'string', enum: STYLES.map((s) => s.id), description: 'Fix the style' },
          palette: text('Fix the colours: an id from search with part library, for example spruce-paper'),
          type: text('Fix the type pairing: an id from search with part library'),
          brand: text('Build the colours around the colour of a brand, for example #0b5fff'),
          scheme: { type: 'string', enum: ['light', 'dark'], description: 'Which theme comes first; both are always made' },
          name: text('The name on the preview page', { maxLength: 80 }),
          stack: { type: 'string', enum: DESIGN_STACKS, description: 'Components for this framework (default: what the project uses)' },
          files: { type: 'array', items: { type: 'string', enum: FILES }, description: 'Which files to return (default DESIGN.md and tokens.css)' }
        },
        required: ['brief'],
        additionalProperties: false
      },
      annotations: readOnly,
      run({ brief, pick = 1, files: wanted = ['DESIGN.md', 'tokens.css'], ...options }) {
        const { system, files, picks } = make(brief, { ...options, stack: options.stack ?? (wide ? 'css' : stackOf(root)) }, pick)
        const given = wanted.filter((name) => files[name] !== undefined)
        const rest = Object.keys(files).filter((name) => !given.includes(name))
        const blocks = given.map((name) => `===== ${name} =====\n${files[name]}`)
        const more = `Not shown: ${rest.join(', ')} (name them in files). To write everything into the project: npx github:dawidolko/frontend-skills design ${json(brief)}`
        return [...telling(system, picks, pick - 1), '', ...blocks, ...(rest.length ? [more] : [])].join('\n')
      }
    }
  ]
}
