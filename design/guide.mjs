/*
 * DESIGN.md: the design system written for the next person and the next agent. It follows the DESIGN.md format (front
 * matter with tokens, then fixed sections, https://github.com/google-labs-code/design.md), so tools that know the format
 * can read it, and adds what a list of tokens cannot say: why this direction, which patterns the pages follow, which
 * chart answers which question, how the interface speaks, and what to avoid.
 */
import { COPY } from './data/copy.mjs'
import { FONTS } from './data/type.mjs'
import { ROLES } from './palette.mjs'

const q = JSON.stringify
const rows = (head, list) => [`| ${head.join(' | ')} |`, `|${head.map(() => ' --- |').join('')}`, ...list.map((r) => `| ${r.join(' | ')} |`)].join('\n')
const least = (n) => (Math.floor(n * 10) / 10).toFixed(1)
const CARD = {
  outline: 'a surface with a thin border',
  rule: 'a list with a rule above each entry, no boxes',
  fill: 'a flat block in `soft`; the first one may use `band`',
  lift: 'a surface with one soft shadow',
  tab: 'a surface with its category on a tab',
  divided: 'columns with a rule at the side, no boxes'
}
const TABLE = {
  rows: 'thin rules between rows, a strong one under the head',
  grid: 'all cells ruled',
  zebra: 'every second row in `sunken`',
  ledger: 'thin rules, a double rule under the sum'
}
const FONT_URL = (family) => `https://fonts.google.com/specimen/${family.replace(/ /g, '+')}`

export function designMd(s) {
  const { shape } = s.style
  const px = (name) => s.size.steps.find((t) => t.name === name).px
  const text = (family, size, weight, line, tracking) =>
    `    fontFamily: ${q(family)}\n    fontSize: ${size}px\n    fontWeight: ${weight}\n    lineHeight: ${line}${tracking ? `\n    letterSpacing: ${tracking}em` : ''}`
  const colours = (theme) =>
    Object.entries(s.hex[theme])
      .map(([role, hex]) => `    ${role}: "${hex}"`)
      .join('\n')
  const worst = [...s.checked].sort((a, b) => a.ratio / a.min - b.ratio / b.min)[0]
  const fonts = [...new Set([s.type.heading.family, s.type.body.family, s.type.mono])]
  const states = COPY.filter((c) =>
    ['empty-first', 'error-field-format', 'error-ours', 'loading-short', 'success-done', 'confirm-delete', 'button-action'].includes(c.id)
  )
  return `---
version: alpha
name: ${q(s.name)}
description: ${q(s.brief)}
colors:
  primary: "${s.hex[s.scheme].accent}"
  light:
${colours('light')}
  dark:
${colours('dark')}
typography:
  display:
${text(s.type.heading.family, px('display'), s.type.heading.weight, 1.1, s.type.heading.tracking)}
  heading:
${text(s.type.heading.family, px('2xl'), s.type.heading.weight, 1.15, s.type.heading.tracking)}
  body:
${text(s.type.body.family, px('base'), s.type.body.weight, 1.55)}
  label:
${text(s.type.body.family, px('sm'), s.type.body.bold, 1.4)}
rounded:
  block: ${s.radius}px
  control: ${s.control}px
  small: ${s.controlSmall}px
spacing:
${s.space.map((x) => `  "${x.name}": ${x.px}px`).join('\n')}
motion:
  state:
    duration: 160ms
    timingFunction: ease-out
components:
  button-primary:
    backgroundColor: "{colors.${s.scheme}.accent}"
    textColor: "{colors.${s.scheme}.on-accent}"
    rounded: "{rounded.control}"
  field:
    backgroundColor: "{colors.${s.scheme}.surface}"
    textColor: "{colors.${s.scheme}.ink}"
    rounded: "{rounded.control}"
---

# ${s.name}

Written by \`frontend-skills design\` from this brief: ${s.brief}

Files beside this one: \`tokens.css\` (use these variables, never a value), \`tokens.json\` (the same for design tools), \`theme.css\` (Tailwind CSS 4), \`components.css\` and \`preview.html\` (open it before you build a new page).

## Overview

**${s.style.name}**, in **${s.palette.name}**, set in **${s.type.name}**.

${s.reasons.map((r) => `- ${r.part[0].toUpperCase()}${r.part.slice(1)}: ${r.text}`).join('\n')}

The first theme is ${s.scheme}; both themes are complete.

## Colors

Name a colour by its job. ${s.checked.length} pairs of text and background were measured in both themes; the closest to its limit is \`${worst.text}\` on \`${worst.back}\` (${worst.theme}) with ${least(worst.ratio)}:1, where ${worst.min}:1 is needed.

${rows(
  ['Variable', 'Light', 'Dark', 'Job'],
  Object.entries(ROLES).map(([role, job]) => [`\`--${role}\``, `\`${s.hex.light[role]}\``, `\`${s.hex.dark[role]}\``, job])
)}

- One \`accent\` action per view. \`spark\` marks one thing and is never text.
- A state is a word and a shape first, a colour second.
- A new colour is a new role with a job and a measured pair, not a new value in a component.

## Typography

${rows(
  ['Family', 'Use', 'Licence'],
  fonts.map((f) => [
    `[${f}](${FONT_URL(f)})`,
    [f === s.type.heading.family && 'headings', f === s.type.body.family && 'text and controls', f === s.type.mono && 'code and aligned figures']
      .filter(Boolean)
      .join(', '),
    'SIL OFL 1.1'
  ])
)}

All of them have the Polish signs${
    fonts.some((f) => FONTS[f].note)
      ? ` (${fonts
          .filter((f) => FONTS[f].note)
          .map((f) => `${f}: ${FONTS[f].note.replace(/\.$/, '')}`)
          .join('; ')})`
      : ''
  }. Host the files yourself as WOFF2, with \`font-display: swap\`.

${rows(
  ['Step', 'Size', 'Use'],
  s.size.steps.map((t) => [
    `\`--text-${t.name}\``,
    `${t.px}px`,
    {
      xs: 'Marks in charts only',
      sm: 'Hints, table heads',
      base: 'Text and controls',
      lg: 'Leads, small headings',
      xl: 'Headings of blocks',
      '2xl': 'Headings of parts',
      '3xl': 'Headings of sections, key figures',
      display: 'One heading per page'
    }[t.name]
  ])
)}

Weights: ${s.type.heading.weight} for headings, ${s.type.body.weight} and ${s.type.body.bold} for text. Lines of 45 to 75 characters. Figures in columns use \`font-variant-numeric: tabular-nums\`.

## Layout

Spacing: ${s.space.map((x) => x.px).join(', ')} px (\`--space-1\` to \`--space-8\`). Inside a group use steps 1 to 3, between groups 4 and 5, between sections 6 and up. Controls are at least ${s.target} px high.

The pages of this product follow these patterns:

${s.patterns.map((p) => `### ${p.name}\n\n${p.parts.map((part, i) => `${i + 1}. ${part}`).join('\n')}\n\n${p.why} Avoid: ${p.avoid[0].toLowerCase()}${p.avoid.slice(1)}\n\nCheck: ${p.check}`).join('\n\n')}

## Elevation & Depth

${{ none: 'No shadows. Layers are told apart by `surface`, `sunken` and rules.', soft: 'A soft shadow only for what floats: menus, dialogs, a dragged item.', hard: 'One solid shadow, 5px right and down, in `ink`. Never blurred, never in another direction.', edge: 'No blur; a card is lifted by its border and tab.' }[shape.shadow]}

## Shapes

Blocks ${s.radius}px, controls ${s.control > 100 ? 'fully round' : `${s.control}px`}, small parts ${s.controlSmall}px. Borders ${Math.max(1, shape.border)}px. A block inside a block takes the smaller radius.

## Motion & Micro-interaction

160 ms for a change of state, nothing for decoration, nothing that moves by itself. With \`prefers-reduced-motion\` the state changes at once.

## Voice & Content Strategy

${rows(
  ['State', 'Say', 'Like this', 'Not'],
  states.map((c) => [c.name, c.says.join(', then '), c.good, c.bad].map((x) => x.replace(/\|/g, '\\|')))
)}

## Components

- Button: ${{ solid: 'filled with `accent`', outline: 'filled with `accent`, thick border', pill: 'filled, fully round', block: 'filled, with a solid shadow it moves into when pressed' }[shape.button]}; the second choice has a border and no fill. A verb and its object.
- Block: ${CARD[shape.card]}.
- Table: ${TABLE[shape.table]}; figures to the right.
- Field: label above, hint between label and field, error below with an icon and the fix.
- Dialog: a native \`dialog\`; the heading names the thing, the buttons say what happens.
- Empty, error, loading and success states are part of every list and form. See \`preview.html\`.

Charts for this product:

${s.charts.map((c) => `- **${c.name}**: ${c.question} ${c.use} Limit: ${c.limit[0].toLowerCase()}${c.limit.slice(1)} Not: ${c.instead[0].toLowerCase()}${c.instead.slice(1)}`).join('\n')}

## Do's and Don'ts

${s.style.do.map((d) => `- Do: ${d}`).join('\n')}
${s.style.dont.map((d) => `- Don't: ${d.replace(/^(Do not|No) /, (_, w) => (w === 'No' ? 'use ' : ''))}`).join('\n')}
- Don't use this style for: ${s.style.not[0].toLowerCase()}${s.style.not.slice(1)}
- Don't use these colours for: ${s.palette.avoid[0].toLowerCase()}${s.palette.avoid.slice(1)}
- Don't add purple gradients, glass, emoji as icons, three equal feature cards with icons, or claims without a source.
- After a change run \`npx github:dawidolko/frontend-skills audit\` and look at the page at 390 and 1440 px in both themes.
`
}
