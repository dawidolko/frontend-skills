#!/usr/bin/env node
/*
 * Bundles the audit engine for the browser with no bundler: it follows the imports of engine/snippet.mjs and of every
 * rule's check.mjs, wraps each module in a function, and writes one script that sets self.frontendSkills = { version,
 * audit, rules }. It understands only the forms this repository uses (named imports, export default, exported const
 * and function) and stops on anything else or on an import from Node.js, so a check that cannot run in a browser
 * fails here and in test/bundle.test.mjs. Usage: node tools/bundle-engine.mjs [--out <file>]
 */
import { readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { loadRules, PACKAGE_ROOT } from '../cli/lib/catalog.mjs'
import { fillHelpers } from '../cli/lib/conventions.mjs'

const IMPORT = /^import\s+\{([^}]*)\}\s+from\s+'([^']+)'\s*;?[ \t]*$/gm

/* Adds a module and, before it, everything it imports; returns its number. modules: { ids: Map, code: [] }. */
function add(file, modules) {
  if (modules.ids.has(file)) {
    if (modules.ids.get(file) === null) throw new Error(`${file} is part of an import cycle`)
    return modules.ids.get(file)
  }
  let code = readFileSync(file, 'utf8')
  const name = path.relative(PACKAGE_ROOT, file).split(path.sep).join('/')
  modules.ids.set(file, null)
  code = code.replace(IMPORT, (_, names, from) => {
    if (!from.startsWith('.')) throw new Error(`${name} imports "${from}"; the browser engine can use only files of this repository`)
    const id = add(path.resolve(path.dirname(file), from), modules)
    return `const {${names.replace(/\bas\b/g, ':')}} = m[${id}];`
  })
  const exported = []
  code = code.replace(/^export default /m, 'e.default = ').replace(/^export (async function\*?|function\*?|const|let|class) (\w+)/gm, (_, kind, id) => {
    exported.push(id)
    return `${kind} ${id}`
  })
  const left = /^(?:import|export)\b.*$/m.exec(code)
  if (left) throw new Error(`${name}: tools/bundle-engine.mjs does not understand "${left[0]}"`)
  const id = modules.code.length
  /* The header comment of a file is for its readers in the repository. */
  code = code.replace(/^#!.*\n/, '').replace(/^\/\*[\s\S]*?\*\/\s*/, '')
  modules.ids.set(file, id)
  modules.code.push(`m[${id}] = (() => { const e = {};\n${code}\nreturn Object.assign(e, { ${exported.join(', ')} }) })();`)
  return id
}

/** The browser script as text. */
export function bundleEngine() {
  const version = JSON.parse(readFileSync(path.join(PACKAGE_ROOT, 'package.json'), 'utf8')).version
  const modules = { ids: new Map(), code: [] }
  const entry = add(path.join(PACKAGE_ROOT, 'engine', 'snippet.mjs'), modules)
  const rules = loadRules().filter((r) => r.check === 'static' && r.status === 'active' && r.hasCheck)
  const checks = rules.map((r) => {
    const id = add(path.join(r.dir, 'check.mjs'), modules)
    const rule = {
      id: r.id,
      title: fillHelpers(r.title, {}),
      severity: r.severity,
      applies: r.applies,
      stack: r.stack,
      requires: r.requires,
      fix: fillHelpers(r.fix, {}),
      source: r.sources[0]
    }
    return `{ rule: ${JSON.stringify(rule).replace(/</g, '\\u003c')}, impl: m[${id}].default, project: ${r.applies.includes('project')} }`
  })
  return `/* frontend-skills ${version}, the audit engine for the browser. MIT, https://github.com/dawidolko/frontend-skills */
(() => { 'use strict';
const m = [];
${modules.code.join('\n')}
const checks = [
${checks.join(',\n')}
];
self.frontendSkills = { version: ${JSON.stringify(version)}, audit: m[${entry}].snippetAudit(checks), rules: checks.map((c) => c.rule) };
})();
`
}

const isMain = process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url
if (isMain) {
  const i = process.argv.indexOf('--out')
  const text = bundleEngine()
  if (i !== -1 && process.argv[i + 1]) writeFileSync(path.resolve(process.argv[i + 1]), text)
  else process.stdout.write(text)
}
