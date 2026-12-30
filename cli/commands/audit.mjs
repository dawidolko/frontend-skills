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
import { runAudit, sortFindings } from '../../engine/index.mjs'
import { applyBaseline, BASELINE_PATH, readBaseline, writeBaseline } from '../lib/baseline.mjs'
import { loadRules, loadSkills, SEVERITIES } from '../lib/catalog.mjs'
import { detectHelpers } from '../lib/conventions.mjs'
import { detectStack } from '../lib/detect.mjs'
import { parseArgs, rootOf, today, UsageError } from '../lib/io.mjs'
import { matchSkills, readProfile } from '../lib/profile.mjs'
import { toJson, toMarkdown, toSummary } from '../lib/report.mjs'
import { toSarif } from '../lib/sarif.mjs'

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
  const helpers = profile?.helpers || detectHelpers(root)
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
    result.findings.push(...(browser.findings || []))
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

export default async function audit(argv) {
  const args = parseArgs(argv, ['json', 'changed', 'lines', 'update-baseline', 'yes', 'help'])
  if (args.help) {
    process.stdout.write(HELP)
    return 0
  }
  const root = rootOf(args)
  const log = args.json ? () => {} : (s) => process.stderr.write(`${s}\n`)
  const update = !!args['update-baseline']
  if (update && (args._[0] || args.changed || args.lines || args.url))
    throw new UsageError('--update-baseline records the whole project; run it without a path, --changed, --lines or --url')
  if (args.sarif === true) throw new UsageError('--sarif needs a file name, for example --sarif frontend.sarif')
  const res = await runProjectAudit(root, {
    scope: args._[0] || null,
    changed: !!args.changed,
    lines: !!args.lines,
    baseline: args.baseline !== false && !update,
    base: typeof args.base === 'string' ? args.base : undefined,
    failOn: typeof args['fail-on'] === 'string' ? args['fail-on'] : undefined,
    url: typeof args.url === 'string' ? args.url : null,
    yes: !!args.yes,
    log
  })
  if (res.browser?.unavailable) {
    process.stderr.write(`frontend-skills: ${res.browser.unavailable}\n`)
    return 3
  }
  if (update) {
    const n = writeBaseline(root, res.findings, res.read)
    if (args.json) process.stdout.write(`${JSON.stringify({ v: 1, baseline: { file: BASELINE_PATH, recorded: n } })}\n`)
    else process.stdout.write(`Recorded ${n} finding(s) in ${BASELINE_PATH}. Commit it; from now on audit reports only new ones (--no-baseline shows all).\n`)
    return 0
  }
  const stats = { files: res.files, rules: res.rulesRun, changedOnly: res.changedOnly, linesOnly: res.linesOnly, baseline: res.baseline }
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
    writeFileSync(path.resolve(root, reportPath), md)
  }
  if (typeof args.sarif === 'string') {
    writeFileSync(
      path.resolve(root, args.sarif),
      `${JSON.stringify(toSarif({ findings: res.findings, rules: res.rules, helpers: res.helpers, read: res.read }), null, 2)}\n`
    )
    const skipped = res.findings.filter((f) => !f.line).length
    if (skipped) log(`${skipped} finding(s) of the running page are not in ${args.sarif}: SARIF results need a file.`)
  }
  const extra = { ...(res.baseline ? { baseline: res.baseline } : {}), ...(reportPath ? { report: reportPath } : {}) }
  if (args.json)
    process.stdout.write(`${JSON.stringify(toJson({ findings: res.findings, rules: res.rules, failOn: res.failOn, helpers: res.helpers, extra }))}\n`)
  else process.stdout.write(`${toSummary({ findings: res.findings, failOn: res.failOn, reportPath, stats })}\n`)
  return toJson({ findings: res.findings, rules: res.rules, failOn: res.failOn }).failed ? 1 : 0
}
