/*
 * Steps several commands share: detecting a project into a fresh profile, turning a profile and a list of agents into
 * an install plan, and printing that plan (what will be written, updated, kept, refused; duplicates and notes) in a
 * few readable lines.
 * detectProject: Detects the project and returns { profile, previous, skills } without writing anything. choice (see
 * matchSkills) defaults to the one recorded in the profile.
 */
import { adapter } from '../../adapters/index.mjs'
import { loadSkills } from './catalog.mjs'
import { detectHelpers } from './conventions.mjs'
import { detectStack } from './detect.mjs'
import { applyPlan, planInstall } from './install.mjs'
import { today, version } from './io.mjs'
import { buildProfile, matchSkills, readProfile } from './profile.mjs'
import { printable } from './text.mjs'
import { estimateTokens } from './tokens.mjs'

export function detectProject(root, agents, wanted) {
  const previous = readProfile(root)
  const choice = wanted ?? previous?.choice ?? null
  const detected = detectStack(root)
  const helpers = detectHelpers(root)
  const skills = matchSkills(loadSkills(), detected.stack, choice)
  const profile = buildProfile({ detected, helpers, agents, skills, choice, previous, version: version(), today: today() })
  return { profile, previous, skills }
}

export const skillsOf = (profile) => {
  const names = new Set(profile?.skills || [])
  return loadSkills().filter((s) => names.has(s.name))
}

export function makePlan(root, { profile, agents, format }) {
  return planInstall({ root, skills: skillsOf(profile), agents, format, helpers: profile.helpers || {} })
}

export function describeProfile(profile) {
  const L = []
  for (const p of profile.projects) {
    const fw = Object.entries(p.frameworks).map(([k, v]) => (v ? `${k} ${v}` : k))
    const extra = [
      p.typescript ? `typescript${p.typescript !== 'unknown' ? ` ${p.typescript}` : ''}` : null,
      ...p.styling,
      ...(p.components || []),
      ...p.testing
    ].filter(Boolean)
    L.push(
      `  ${p.path === '.' ? 'project' : printable(p.path)}: ${printable([...fw, ...extra].join(', ')) || (p.plainHtml ? 'plain HTML site' : 'no front-end framework found')}`
    )
  }
  if (profile.monorepo) L.push(`  monorepo (${profile.monorepo.tool}): ${profile.monorepo.packages.length} packages`)
  for (const [id, h] of Object.entries(profile.helpers || {}))
    L.push(`  helper ${printable(id)}: ${printable(`${h.name || h.tool || h.file || ''}${h.prefix ? ` (prefix ${h.prefix})` : ''}`)}`)
  return L
}

export function showPlan(root, plan, { agents, skills, out }) {
  const dry = applyPlan(root, plan, { dryRun: true })
  out(`Agents: ${agents.map((a) => adapter(a).label).join(', ')}`)
  out(`Skills (${skills.length}): ${skills.map((s) => `${s.name} (~${estimateTokens(s.text)} tokens)`).join(', ') || 'none match this stack'}`)
  out(`Skills folders: ${plan.dirs.join(', ') || 'none'}`)
  const show = (label, list) => {
    if (!list.length) return
    out(`${label} (${list.length}):`)
    for (const p of list.slice(0, 40)) out(`  ${printable(p)}`)
    if (list.length > 40) out(`  … and ${list.length - 40} more`)
  }
  show('New files', dry.written)
  show('Updated', dry.updated)
  show('Removed (no longer planned)', dry.removed)
  show('Kept, changed by you', dry.kept)
  show('Not written, the file exists and is yours', dry.conflicts)
  if (dry.unchanged.length) out(`Unchanged: ${dry.unchanged.length} files`)
  for (const d of plan.duplicates) out(`Note: ${adapter(d.agent).label} reads ${d.dirs.join(' and ')}, so it lists each skill twice.`)
  for (const n of plan.notes) out(`Note: ${printable(n)}`)
  for (const h of plan.hints) out(`To do by hand: ${printable(h)}`)
  return dry
}
