/*
 * `audit [path] [--url <address>] [--json] [--changed] [--lines] [--base <ref>] [--fail-on <level>]
 * [--report <file>] [--no-report] [--sarif <file>] [--update-baseline] [--no-baseline]`: runs the static rules on the
 * project's source (and with --url the browser checks on a running page), leaves out the findings recorded in the
 * project's baseline, writes frontend-report.md (and SARIF when asked), prints a short summary or, with --json, the
 * condensed JSON for agents, and exits 1 when a finding is at or above the threshold. Also exported as
 * runProjectAudit() for `init`.
 * runProjectAudit: Runs the audit for a project and returns everything the outputs need.
 */
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { gzipSync } from 'node:zlib'
import { buildDirs } from '../../engine/files.mjs'
import { diffOf } from '../../engine/fix.mjs'
import { runAudit, sortFindings } from '../../engine/index.mjs'
import { applyBaseline, BASELINE_PATH, readBaseline, writeBaseline } from '../lib/baseline.mjs'
import { loadRules, loadSkills, SEVERITIES } from '../lib/catalog.mjs'
import { detectHelpers, sanitizeHelpers } from '../lib/conventions.mjs'
import { detectStack } from '../lib/detect.mjs'
import { isLang, planFixes, writeFixes } from '../lib/fix.mjs'
import { outputFile } from '../lib/install.mjs'
import { parseArgs, rootOf, today, UsageError } from '../lib/io.mjs'
import { matchSkills, readProfile } from '../lib/profile.mjs'
import { toJson, toMarkdown, toSummary } from '../lib/report.mjs'
import { toSarif } from '../lib/sarif.mjs'
import { complain, json, printable, say } from '../lib/text.mjs'

const HELP = `Usage: frontend-skills audit [path] [options]

  --url <address>     also check a running page (Lighthouse and axe-core in your Chrome; asks before fetching them)
  --changed           only files changed against --base (default HEAD), staged, unstaged or new
  --lines             only findings on the lines you added or edited (implies --changed)
  --base <ref>        the git ref for --changed and --lines, for example main
  --fail-on <level>   critical | serious | moderate | minor | none (default: profile audit.failOn or serious)
  --json              print the condensed JSON for agents instead of the summary
  --report <file>     where to write the Markdown report (default frontend-report.md)
  --no-report         do not write the report
  --sarif <file>      also write the findings as SARIF 2.1.0 (GitHub code scanning, editor viewers)
  --update-baseline   record today's findings in ${BASELINE_PATH}; later audits report only new ones
  --no-baseline       report the recorded findings too
  --fix               apply the fixes that need no decision, list the others; files with uncommitted changes are left alone
  --dry-run           with --fix: show the changes, write nothing
  --force             with --fix: also change files with uncommitted changes, or without git
  --lang <tag>        with --fix: the language for pages without lang, for example --lang pl
  --yes               fetch the browser tools without asking (with --url)
`

function buildSummary(root) {
  const out = []
  for (const dir of buildDirs(root)) {
    const walk = (abs, rel, depth) => {
      if (depth > 6) return
      for (const e of readdirSync(abs, { withFileTypes: true })) {
        const r = `${rel}/${e.name}`
        if (e.isDirectory()) walk(path.join(abs, e.name), r, depth + 1)
        else if (/\.(m?js|css)$/.test(e.name)) {
          const size = statSync(path.join(abs, e.name)).size
          if (size > 1000) out.push({ file: r, size, gzip: size > 5e6 ? 0 : gzipSync(readFileSync(path.join(abs, e.name))).length })
        }
      }
    }
    walk(path.join(root, ...dir.split('/')), dir, 0)
  }
  return out.sort((a, b) => b.gzip - a.gzip).slice(0, 10)
}

export async function runProjectAudit(
  root,
  { scope = null, changed = false, lines = false, base, failOn, url = null, yes = false, baseline = true, log = () => {} } = {}
) {
  const profile = readProfile(root)
  const detected = profile?.projects ? profile : detectStack(root)
  const stack = new Set(profile?.stack || detected.stack)
  const helpers = profile?.helpers ? sanitizeHelpers(profile.helpers) : detectHelpers(root)
  const rules = loadRules()
  const within = (scope || '')
    .replace(/\\/g, '/')
    .replace(/^\.\/?/, '')
    .replace(/\/$/, '')
  const result = await runAudit({
    root,
    rules,
    profile: { projects: detected.projects, ...(profile || {}), helpers },
    stack,
    changed,
    lines,
    base,
    scope: within
  })
  let browser = null
  if (url) {
    const { runBrowserAudit } = await import('../../engine/browser.mjs')
    browser = await runBrowserAudit({ url, rules, yes, log })
    for (const finding of browser.findings || []) result.findings.push(finding)
    sortFindings(result.findings)
  }
  const recorded = baseline ? readBaseline(root) : null
  let known = null
  if (recorded) {
    const split = applyBaseline(result.findings, recorded, result.read)
    result.findings = split.fresh
    known = { known: split.known, gone: scope || changed || lines ? 0 : split.gone }
  }
  const installed = new Set(profile?.skills || matchSkills(loadSkills(), [...stack]).map((s) => s.name))
  const manual = rules.filter(
    (r) => r.check === 'manual' && r.status === 'active' && installed.has(r.skill) && (r.stack.length === 0 || r.stack.some((s) => stack.has(s)))
  )
  const effectiveFailOn = failOn || profile?.audit?.failOn || 'serious'
  if (![...SEVERITIES, 'none'].includes(effectiveFailOn)) throw new UsageError(`--fail-on must be one of ${SEVERITIES.join(', ')}, none`)
  return { ...result, rulesRun: result.rules, rules, helpers, manual, browser, baseline: known, build: buildSummary(root), failOn: effectiveFailOn }
}

const plural = (n, one) => `${n} ${one}${n === 1 ? '' : 's'}`

function tellFixes({ files, suggestions, blocked }, dry) {
  const n = files.reduce((sum, f) => sum + f.done.length, 0)
  if (dry)
    for (const f of files) {
      say(`--- ${printable(f.file)}\n+++ ${printable(f.file)}`)
      for (const l of diffOf(f.text, f.edits)) say(l.length > 300 ? `${l.slice(0, 299)}…` : l)
      say('')
    }
  say(n ? `${dry ? 'Would fix' : 'Fixed'} ${plural(n, 'finding')} in ${plural(files.length, 'file')}:` : 'Nothing to fix without a decision.')
  for (const f of files) {
    const ids = new Map()
    for (const d of f.done) ids.set(d.id, (ids.get(d.id) || 0) + 1)
    say(`  ${printable(f.file)}  ${[...ids].map(([id, count]) => (count > 1 ? `${id} ${count}×` : id)).join(', ')}`)
    if (f.later) say(`  ${printable(f.file)}  ${plural(f.later, 'finding')} touch a place that was just changed: run the command again`)
  }
  for (const b of blocked) {
    const way = /git|uncommitted/.test(b.why) ? '; commit first, or use --force' : ''
    say(`Left alone, ${b.why}: ${printable(b.file)} (${plural(b.n, 'finding')}${way})`)
  }
  if (suggestions.length) say('Your decision:')
  for (const s of suggestions.slice(0, 20)) say(`  ${printable(s.file)}:${s.line}  ${s.id}  ${printable(s.text)}`)
  if (suggestions.length > 20) say(`  … and ${suggestions.length - 20} more (--json lists them)`)
  say('')
}

const fixesJson = ({ files, suggestions, blocked }, dry) => ({
  dryRun: dry,
  fixed: files.flatMap((f) => f.done.map((d) => ({ id: d.id, at: `${d.file}:${d.line}` }))),
  suggestions: suggestions.map((s) => ({ id: s.id, at: `${s.file}:${s.line}`, text: s.text })),
  leftAlone: blocked.map((b) => ({ file: b.file, why: b.why }))
})

export default async function audit(argv) {
  const args = parseArgs(argv, ['json', 'changed', 'lines', 'update-baseline', 'yes', 'help', 'fix', 'dry-run', 'force'])
  if (args.help) {
    process.stdout.write(HELP)
    return 0
  }
  const root = rootOf(args)
  const log = args.json ? () => {} : complain
  const update = !!args['update-baseline']
  if (update && (args._[0] || args.changed || args.lines || args.url))
    throw new UsageError('--update-baseline records the whole project; run it without a path, --changed, --lines or --url')
  if (args.sarif === true) throw new UsageError('--sarif needs a file name, for example --sarif frontend.sarif')
  for (const only of ['dry-run', 'force', 'lang']) if (args[only] && !args.fix) throw new UsageError(`--${only} works with --fix`)
  if (args.fix && (update || args.url)) throw new UsageError('--fix works on the source: run it without --url and --update-baseline')
  if (args.lang !== undefined && !(typeof args.lang === 'string' && isLang(args.lang))) throw new UsageError('--lang needs a language tag such as pl or en-GB')
  const options = {
    scope: args._[0] || null,
    changed: !!args.changed,
    lines: !!args.lines,
    baseline: args.baseline !== false && !update,
    base: typeof args.base === 'string' ? args.base : undefined,
    failOn: typeof args['fail-on'] === 'string' ? args['fail-on'] : undefined,
    url: typeof args.url === 'string' ? args.url : null,
    yes: !!args.yes,
    log
  }
  let res = await runProjectAudit(root, options)
  const fixes = args.fix ? planFixes(root, res.findings, { lang: args.lang, force: !!args.force }) : null
  if (fixes?.files.length && !args['dry-run']) {
    writeFixes(fixes.files)
    res = await runProjectAudit(root, options)
  }
  if (fixes && !args.json) tellFixes(fixes, !!args['dry-run'])
  if (res.browser?.unavailable) {
    complain(`frontend-skills: ${res.browser.unavailable}`)
    return 3
  }
  if (update) {
    const n = writeBaseline(root, res.findings, res.read)
    if (args.json) say(json({ v: 1, baseline: { file: BASELINE_PATH, recorded: n } }))
    else say(`Recorded ${n} finding(s) in ${BASELINE_PATH}. Commit it; from now on audit reports only new ones (--no-baseline shows all).`)
    return 0
  }
  const stats = { files: res.files, rules: res.rulesRun, changedOnly: res.changedOnly, linesOnly: res.linesOnly, baseline: res.baseline, unread: res.unread }
  let reportPath = null
  if (args.report !== false) {
    reportPath = typeof args.report === 'string' ? args.report : 'frontend-report.md'
    const md = toMarkdown({
      findings: res.findings,
      rules: res.rules,
      failOn: res.failOn,
      root: path.basename(root),
      date: today(),
      stats,
      manual: res.manual,
      browser: res.browser,
      build: res.build,
      helpers: res.helpers
    })
    writeFileSync(outputFile(root, reportPath), md)
  }
  if (typeof args.sarif === 'string') {
    writeFileSync(
      outputFile(root, args.sarif),
      `${JSON.stringify(toSarif({ findings: res.findings, rules: res.rules, helpers: res.helpers, read: res.read }), null, 2)}\n`
    )
    const skipped = res.findings.filter((f) => !f.line).length
    if (skipped) log(`${skipped} finding(s) of the running page are not in ${args.sarif}: SARIF results need a file.`)
  }
  const extra = {
    ...(fixes ? { fix: fixesJson(fixes, !!args['dry-run']) } : {}),
    ...(res.unread.length ? { unread: res.unread } : {}),
    ...(res.baseline ? { baseline: res.baseline } : {}),
    ...(reportPath ? { report: reportPath } : {})
  }
  if (args.json) say(json(toJson({ findings: res.findings, rules: res.rules, failOn: res.failOn, helpers: res.helpers, extra })))
  else say(toSummary({ findings: res.findings, failOn: res.failOn, reportPath, stats, fixable: fixes ? 0 : res.findings.filter((f) => f.fix?.edits).length }))
  return toJson({ findings: res.findings, rules: res.rules, failOn: res.failOn }).failed ? 1 : 0
}
