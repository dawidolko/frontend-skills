/*
 * The audit of one pasted file, for the page skills.dawidolko.pl/check: no project, no profile and no network. It
 * runs every static rule that reads single files of that kind; rules that need the whole project (is there a
 * container anywhere? does anything honour reduced motion?) or a detected helper are left out and counted, so the page
 * can say what the command checks on top. tools/bundle-engine.mjs turns this file, the core and all checks into
 * one script for the browser; it must import nothing from Node.js.
 * STACKS: The stack a kind of file implies when there is no package.json to read.
 * snippetAudit: Returns audit({ text, kind }) => { findings, ran, needProject } for loaded checks ([{ rule,
 * impl, project }]).
 */
import { runChecks } from './core.mjs'

export const STACKS = {
  html: ['web', 'html'],
  css: ['web'],
  scss: ['web', 'sass'],
  less: ['web', 'less'],
  jsx: ['web', 'react', 'typescript'],
  vue: ['web', 'vue', 'typescript'],
  svelte: ['web', 'svelte', 'typescript'],
  astro: ['web', 'astro', 'typescript'],
  angular: ['web', 'angular', 'typescript']
}
const NAMES = { jsx: 'pasted.tsx', angular: 'pasted.component.html' }

export function snippetAudit(checks) {
  return function audit({ text, kind }) {
    const stack = new Set(STACKS[kind] || ['web'])
    const path = NAMES[kind] || `pasted.${kind}`
    const source = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')
    const fits = checks.filter(({ rule }) => rule.stack.length === 0 || rule.stack.some((s) => stack.has(s)))
    const single = fits.filter(({ rule, project }) => !project && rule.requires.length === 0 && rule.applies.includes(kind))
    const findings = runChecks({ files: [{ path, kind, size: source.length }], read: () => source, checks: single })
    return { findings, ran: single.length, needProject: fits.filter(({ project, rule }) => project || rule.requires.length > 0).length }
  }
}
