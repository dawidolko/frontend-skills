/*
 * perf/speculation-rules-valid: parses each <script type="speculationrules"> and reports content that is not JSON, an
 * action (prefetch, prerender) that is not a list, a rule with neither urls nor where (or with both), and an unknown
 * eagerness. Scripts whose content comes from a template expression are skipped.
 */
import { speculationScripts } from '../speculation.mjs'

const EAGERNESS = ['immediate', 'eager', 'moderate', 'conservative']

/* What is wrong with parsed rules, or null. */
function problem(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return 'the rules must be one JSON object'
  for (const action of ['prefetch', 'prerender']) {
    if (data[action] === undefined) continue
    if (!Array.isArray(data[action])) return `"${action}" must be a list of rules`
    for (const rule of data[action]) {
      if (!rule || typeof rule !== 'object') return `"${action}" holds something that is not a rule`
      if (rule.urls === undefined && rule.where === undefined) return `a "${action}" rule has neither "urls" nor "where"`
      if (rule.urls !== undefined && rule.where !== undefined) return `a "${action}" rule has both "urls" and "where"`
      if (rule.eagerness !== undefined && !EAGERNESS.includes(rule.eagerness)) return `"${rule.eagerness}" is not an eagerness; use ${EAGERNESS.join(', ')}`
    }
  }
  return null
}

export default {
  check(ctx) {
    for (const s of speculationScripts(ctx.elements('script'), ctx.text)) {
      if (s.src) ctx.report(s.el, 'A speculationrules script cannot have src; inline the rules or send the Speculation-Rules header.')
      else if (s.error) ctx.report(s.el, `The speculation rules are not valid JSON (${s.error}), so the browser ignores all of them.`)
      else {
        const p = problem(s.data)
        if (p) ctx.report(s.el, `Speculation rules: ${p}, so the browser ignores it.`)
      }
    }
  }
}
