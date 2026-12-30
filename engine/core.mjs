/*
 * The part of the audit engine that needs no file system: given files, a read function and loaded checks, it parses
 * each file at most once (markup, embedded and standalone CSS), runs every rule whose `applies` kinds, `stack` and
 * helpers match, and returns the findings. engine/index.mjs feeds it from disk for the command; the page at
 * skills.dawidolko.pl/check feeds it pasted code in the browser. It must import nothing from Node.js. A finding is
 * dropped when its line or the line above carries "fs-ignore <rule id>", or when the profile ignores the rule.
 * CHECK_ERROR: The id of a finding that says a file was not checked, or that a check of the whole project failed (then the
 * file is "."); no filter and no baseline may drop it. A check that throws never ends the audit.
 * LARGEST: The size in bytes above which a file is not read; the audit names such files.
 * styleContext: What a rule for stylesheets sees of a script with styles in it (parse/script-styles.mjs): only those styles. A
 * script is read twice, once by the rules for components and once by the rules for CSS; the latter offer no automatic fix there.
 * A .ts file is given to the rules for components as kind jsx, without elements, so what they look for in the text is found.
 * activeChecks: The checks that apply to this project: not ignored, stack matches, every required helper
 * recorded.
 * runChecks: Runs loaded checks ([{ rule, impl, project }]) over files ([{ path, kind, size }]) read through
 * read(path), which returns text with LF line endings. only(path), when given, limits the audit to part of
 * the project: file checks run on those files, while project checks still see every file (a token or a
 * container may be defined elsewhere) and report only inside the part. Returns the sorted findings [{ id,
 * severity, file, line, message, fix? }], where fix is what a check proposed (engine/fix.mjs). facts answers what only the
 * disk knows: imageSize(file, src) and imagesKeepRatio(), whether the styles let an image keep its shape when it is scaled.
 */
import { parseCss } from './parse/css.mjs'
import { lineIndex, parseMarkup } from './parse/markup.mjs'
import { parseScriptStyles } from './parse/script-styles.mjs'

export const MARKUP_KINDS = ['html', 'angular', 'vue', 'svelte', 'astro', 'jsx']
export const STYLE_KINDS = ['css', 'scss', 'less']
export const SCRIPT_KINDS = ['jsx', 'ts']

const IGNORE = /fs-ignore(?![\w-])([^\n]*)/

const ORDER = ['critical', 'serious', 'moderate', 'minor']

export const CHECK_ERROR = 'tooling/check-error'
export const LARGEST = 2 * 1024 * 1024

export function sortFindings(findings) {
  const order = (s) => ORDER.indexOf(s)
  return findings.sort(
    (a, b) =>
      order(a.severity) - order(b.severity) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0) || (a.file < b.file ? -1 : a.file > b.file ? 1 : a.line - b.line)
  )
}

export function fileContext(file, text, profile) {
  let markup = null
  let css = null
  const parse = () => {
    if (!markup) markup = MARKUP_KINDS.includes(file.kind) ? parseMarkup(text, file.kind) : { elements: [], styles: [], doctype: false, line: lineIndex(text) }
    return markup
  }
  return {
    file: file.path,
    kind: file.kind === 'ts' ? 'jsx' : file.kind,
    text,
    profile,
    elements(name) {
      const all = parse().elements
      if (!name) return all
      const names = Array.isArray(name) ? name : [name]
      return all.filter((e) => !e.component && names.includes(e.name))
    },
    get doctype() {
      return parse().doctype
    },
    lineOf(index) {
      return parse().line(index)
    },
    css() {
      if (css) return css
      if (STYLE_KINDS.includes(file.kind)) {
        css = parseCss(text, { scss: file.kind !== 'css', lineOf: lineIndex(text) }).blocks
      } else {
        const m = parse()
        css = []
        for (const st of m.styles) {
          if (!/^(css|scss|postcss|less)$/i.test(st.lang)) continue
          for (const block of parseCss(text.slice(st.start, st.end), { offset: st.start, lineOf: m.line, scss: st.lang !== 'css' }).blocks) css.push(block)
        }
      }
      return css
    }
  }
}

function styleContext(file, text, profile) {
  const lineOf = lineIndex(text)
  const styles = parseScriptStyles(text, lineOf)
  if (!styles) return null
  return { file: file.path, kind: 'scss', text: styles.text, profile, inScript: true, elements: () => [], doctype: false, lineOf, css: () => styles.blocks }
}

function ignoredAt(lines, line, id) {
  for (const l of [line, line - 1]) {
    const m = IGNORE.exec(lines[l - 1] || '')
    if (!m) continue
    const ids = m[1]
      .replace(/-->|\*\/|\}/g, ' ')
      .split(/[\s,]+/)
      .filter((x) => /^[a-z][a-z0-9]*\/[a-z0-9-]+$/.test(x))
    if (ids.length === 0 || ids.includes(id)) return true
  }
  return false
}

export function activeChecks(checks, { profile = null, stack = new Set() } = {}) {
  const ignore = new Set(profile?.audit?.ignore || [])
  const helpers = profile?.helpers || {}
  return checks.filter(
    ({ rule }) => !ignore.has(rule.id) && (rule.stack.length === 0 || rule.stack.some((s) => stack.has(s))) && rule.requires.every((h) => helpers[h])
  )
}

export function runChecks({ files, read, checks, only = null, profile = null, root = '.', facts = {} }) {
  const helpers = profile?.helpers || {}
  const findings = []
  const push = (rule, file, line, message, lines, fix) => {
    if (only && !only(file)) return
    if (lines && ignoredAt(lines, line, rule.id)) return
    findings.push({ id: rule.id, severity: rule.severity, file, line, message: message || rule.title, ...(fix ? { fix } : {}) })
  }

  const unchecked = (file, message) => findings.push({ id: CHECK_ERROR, severity: 'critical', file, line: 1, message })

  const run = (ctx, list, lines, fixes) => {
    const deep = []
    for (const { rule, impl } of list) {
      ctx.report = (at, message, fix) => {
        const line = typeof at === 'number' ? at : at?.line || 1
        push(rule, ctx.file, line, message, lines, fixes ? fix : undefined)
      }
      try {
        impl.check(ctx)
      } catch (err) {
        if (err instanceof RangeError && /call stack/i.test(err.message)) deep.push(rule.id)
        else unchecked(ctx.file, `${rule.id} failed: ${err.message}`)
      }
    }
    if (deep.length) {
      const named = `${deep.slice(0, 3).join(', ')}${deep.length > 3 ? ' and others' : ''}`
      unchecked(ctx.file, `Not checked by ${deep.length} rule${deep.length === 1 ? '' : 's'}: the code is nested too deeply to read (${named}).`)
    }
  }

  const perFile = checks.filter((c) => !c.project)
  for (const file of files) {
    if (only && !only(file.path)) continue
    const own = perFile.filter(({ rule }) => rule.applies.includes(file.kind === 'ts' ? 'jsx' : file.kind))
    const styling = SCRIPT_KINDS.includes(file.kind) ? perFile.filter(({ rule }) => rule.applies.includes('css')) : []
    if (own.length + styling.length === 0 || file.size > LARGEST) continue
    const text = read(file.path)
    const lines = text.split('\n')
    const shared = {
      helpers,
      imageSize: (src) => facts.imageSize?.(file.path, src) ?? null,
      imagesKeepRatio: () => facts.imagesKeepRatio?.() ?? false
    }
    run(Object.assign(fileContext(file, text, profile), shared), own, lines, true)
    let styles = null
    try {
      if (styling.length) styles = styleContext(file, text, profile)
    } catch (err) {
      unchecked(file.path, `The styles in this script were not checked: ${err.message}`)
    }
    if (styles) run(Object.assign(styles, shared), styling, lines, false)
  }

  for (const { rule, impl } of checks.filter((c) => c.project)) {
    const pctx = {
      root,
      files,
      profile,
      helpers,
      read,
      report(at, message) {
        push(rule, at.file || '.', at.line || 1, message, at.file ? read(at.file).split('\n') : null)
      }
    }
    try {
      impl.check(pctx)
    } catch (err) {
      unchecked('.', `${rule.id} failed: ${err.message}`)
    }
  }
  return sortFindings(findings)
}
