/*
 * The CSS a design system comes with. tokensCss: Every token as a custom property, light and dark. componentsCss: Button,
 * link, field, tag, state, card, table, notice, empty state, loading, dialog and navigation, drawn from the shape of the
 * chosen style and from tokens only. themeCss: The same tokens for Tailwind CSS 4.
 */
import { ROLES } from './palette.mjs'

const lines = (list) => list.map((l) => `  ${l}`).join('\n')
const rem = (px) => `${Number((px / 16).toFixed(4))}rem`

export function tokensCss(s) {
  const roles = (theme) => Object.entries(s.colours[theme]).map(([role, value]) => `--${role}: ${value};`)
  const { shape } = s.style
  const flip = s.scheme === 'dark' ? 'light' : 'dark'
  return `/* ${s.name}: design tokens written by frontend-skills design. Colours: ${s.palette.name}. Type: ${s.type.name}. Style: ${s.style.name}. */
:root {
  color-scheme: ${s.scheme};
${lines(roles(s.scheme))}

  --font-heading: ${s.fonts.heading};
  --font-body: ${s.fonts.body};
  --font-mono: ${s.fonts.mono};
  --weight-heading: ${s.type.heading.weight};
  --weight-bold: ${s.type.body.bold};
  --tracking-heading: ${s.type.heading.tracking}em;
${lines(s.size.steps.map((t) => `--text-${t.name}: ${t.css};`))}

${lines(s.space.map((x) => `--space-${x.name}: ${rem(x.px)};`))}
  --measure: 66ch;
  --scrim: rgb(0 0 0 / 55%);
  --radius: ${s.radius}px;
  --control: ${s.control}px;
  --control-small: ${s.controlSmall}px;
  --border: ${Math.min(2, shape.border)}px;
  --border-strong: ${Math.max(1, shape.border)}px;
  --target: ${rem(s.target)};
  --motion: 160ms;
}

@media (prefers-color-scheme: ${flip}) {
  :root:not([data-theme]) {
    color-scheme: ${flip};
${roles(flip)
  .map((l) => `    ${l}`)
  .join('\n')}
  }
}

:root[data-theme="${flip}"] {
  color-scheme: ${flip};
${lines(roles(flip))}
}
`
}

export function themeCss(s) {
  return `/* ${s.name} for Tailwind CSS 4: import this after "tailwindcss", for example in app.css:
   @import "tailwindcss";
   @import "./tokens.css";
   @import "./theme.css";
   Then use bg-paper, text-ink, bg-accent text-on-accent, font-heading, text-display, rounded-block, p-(--space-4).
   dark: follows data-theme on <html>; without it the colours still follow the system. */
@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));

@theme inline reference {
${lines(Object.keys(ROLES).map((role) => `--color-${role}: var(--${role});`))}
  --font-heading: var(--font-heading);
  --font-sans: var(--font-body);
  --font-mono: var(--font-mono);
${lines(s.size.steps.filter((t) => t.name !== 'base').map((t) => `--text-${t.name}: var(--text-${t.name});`))}
  --radius-block: var(--radius);
  --radius-control: var(--control);
}
`
}

const CARD = {
  outline: '.card { background: var(--surface); border: var(--border-strong) solid var(--line); border-radius: var(--radius); padding: var(--space-5); }',
  rule: '.card { border-block-start: 2px solid var(--ink); padding-block: var(--space-4) var(--space-5); }',
  fill: '.card { background: var(--soft); color: var(--on-soft); border-radius: var(--radius); padding: var(--space-5); }\n.card .muted { color: inherit; }',
  lift: '.card { background: var(--surface); border-radius: var(--radius); padding: var(--space-5); box-shadow: 0 1px 2px rgb(0 0 0 / 12%), 0 6px 16px rgb(0 0 0 / 8%); }',
  tab: `.card { background: var(--surface); border: 1px solid var(--edge); border-radius: 0 var(--radius) var(--radius); padding: var(--space-5); margin-block-start: 2em; position: relative; }
.card-meta { position: absolute; inset-block-end: 100%; inset-inline-start: -1px; background: var(--surface); border: 1px solid var(--edge); border-block-end: 0; border-radius: var(--control-small) var(--control-small) 0 0; padding: var(--space-1) var(--space-3); }`,
  divided: '.card { border-inline-start: var(--border-strong) solid var(--ink); padding: 0 var(--space-4); }'
}

const TABLE = {
  rows: 'th, td { border-block-end: 1px solid var(--line); }\nthead th { border-block-end: 2px solid var(--ink); }',
  grid: 'th, td { border: 1px solid var(--line); }\nthead th { background: var(--sunken); }',
  zebra: 'tbody tr:nth-child(odd) { background: var(--sunken); }\nthead th { border-block-end: 3px solid var(--ink); }',
  ledger:
    'th, td { border-block-end: 1px solid var(--line); }\nthead th { border-block: 1px solid var(--ink); }\ntfoot td, tfoot th { border-block: 1px solid var(--ink); box-shadow: 0 3px 0 -1px var(--paper), 0 4px 0 -1px var(--ink); font-weight: var(--weight-bold); }'
}

const LABEL = {
  plain: '.label { font-size: var(--text-sm); font-weight: var(--weight-bold); }',
  caps: '.label { font-size: var(--text-xs); font-weight: var(--weight-bold); text-transform: uppercase; letter-spacing: 0.06em; }',
  mono: '.label { font-family: var(--font-mono); font-size: var(--text-sm); font-weight: 500; }'
}

export function componentsCss(s) {
  const { shape } = s.style
  const { heading } = s.type
  const outline = shape.button === 'outline'
  const block = shape.button === 'block' || shape.shadow === 'hard'
  return `/* Components of ${s.name}. Every value is a token from tokens.css. */
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; background: var(--paper); color: var(--ink); font-family: var(--font-body); font-size: var(--text-base); font-weight: ${s.type.body.weight}; line-height: ${s.reading.size === 'large' ? 1.6 : s.scene.kind === 'app' ? 1.45 : 1.55}; text-wrap: pretty; }
h1, h2, h3 { font-family: var(--font-heading); font-weight: var(--weight-heading); letter-spacing: var(--tracking-heading);${heading.width ? ` font-stretch: ${heading.width}%;` : ''}${heading.upper ? ' text-transform: uppercase;' : ''} line-height: ${heading.upper ? 0.98 : 1.12}; text-wrap: balance; }
strong, b { font-weight: var(--weight-bold); }
a { color: var(--accent-ink); text-underline-offset: 0.18em; }
a:hover { text-decoration-thickness: 2px; }
:focus-visible { outline: 3px solid var(--focus); outline-offset: 2px; }
code, pre { font-family: var(--font-mono); }
.muted { color: var(--muted); }
.num { font-variant-numeric: tabular-nums; }
.figure { font-family: var(--font-heading); font-weight: var(--weight-heading); font-size: var(--text-3xl); line-height: 1; letter-spacing: var(--tracking-heading); font-variant-numeric: tabular-nums; margin: 0; }
${LABEL[shape.label]}
.visually-hidden { position: absolute; inline-size: 1px; block-size: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

.button { display: inline-flex; align-items: center; justify-content: center; gap: var(--space-2); min-block-size: var(--target); padding: var(--space-2) var(--space-5); border: ${outline || block ? '2px' : '1px'} solid ${block ? 'var(--ink)' : 'var(--accent)'}; border-radius: var(--control); background: var(--accent); color: var(--on-accent); font: inherit; font-weight: var(--weight-bold); line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background-color var(--motion), color var(--motion)${block ? ', translate var(--motion), box-shadow var(--motion)' : ''};${block ? ' box-shadow: 4px 4px 0 var(--ink);' : ''} }
.button:hover { background: var(--accent-hover); color: var(--on-accent); }
${block ? '.button:active { translate: 4px 4px; box-shadow: 0 0 0 var(--ink); }\n' : ''}.button-quiet { background: ${block ? 'var(--surface)' : 'transparent'}; color: var(--ink); border-color: ${block ? 'var(--ink)' : 'var(--edge)'}; }
.button-quiet:hover { background: var(--soft); color: var(--on-soft); }
.button-danger, .button-danger:hover { background: var(--danger); border-color: ${block ? 'var(--ink)' : 'var(--danger)'}; color: var(--on-danger); }
.button-danger:hover { text-decoration: underline; text-underline-offset: 0.2em; }
.actions { display: flex; flex-wrap: wrap; gap: var(--space-3); margin: 0; }

.tag { display: inline-block; padding: 0 var(--space-2); border-radius: var(--control-small); background: var(--soft); color: var(--on-soft); font-size: var(--text-sm); font-weight: var(--weight-bold); }
.tag-spark { background: var(--spark); color: var(--on-spark); }
.state { display: inline-flex; align-items: center; gap: var(--space-2); font-weight: var(--weight-bold); white-space: nowrap; }
.state::before { content: ""; flex: none; inline-size: 0.7em; block-size: 0.7em; background: currentColor; }
.state-ok { color: var(--success); }
.state-ok::before { border-radius: 50%; }
.state-wait { color: var(--warning); }
.state-wait::before { background: linear-gradient(currentColor 0 0) center / 100% 2px no-repeat; outline: 2px solid; outline-offset: -2px; }
.state-bad { color: var(--danger); }
.state-bad::before { clip-path: polygon(50% 0, 100% 100%, 0 100%); }
.state-now { color: var(--accent-ink); }
.state-now::before { clip-path: polygon(0 0, 100% 50%, 0 100%); }

${CARD[shape.card]}
${shape.shadow === 'hard' ? '.card { border-color: var(--ink); box-shadow: 5px 5px 0 var(--ink); }\n' : ''}.card h3 { font-size: var(--text-xl); margin: 0 0 var(--space-2); }
.card p { margin: 0; }
.card-meta { font-weight: var(--weight-bold); font-size: var(--text-sm); margin-block-end: var(--space-2); }

.scroll { position: relative; overflow-x: auto; }
table { inline-size: 100%; border-collapse: collapse; }
caption { text-align: start; font-weight: var(--weight-bold); padding-block-end: var(--space-3); }
th, td { padding: var(--space-3); text-align: start; vertical-align: top; }
thead th { font-size: var(--text-sm); font-weight: var(--weight-bold); vertical-align: bottom; }
th.num, td.num { text-align: end; white-space: nowrap; }
${TABLE[shape.table]}
tbody tr:hover { background: var(--soft); color: var(--on-soft); }
tbody tr:hover :is(.muted, .state) { color: inherit; }
tbody tr[aria-selected="true"] { background: var(--soft); color: var(--on-soft); }

.field { display: grid; gap: var(--space-1); margin: 0 0 var(--space-5); }
.field label { font-weight: var(--weight-bold); }
.hint { color: var(--muted); font-size: var(--text-sm); }
.input { inline-size: 100%; min-block-size: var(--target); padding: var(--space-2) var(--space-3); border: ${Math.max(1, Math.min(2, shape.border))}px solid var(--edge); border-radius: ${s.control > 100 ? 'var(--radius)' : 'var(--control)'}; background: ${shape.border >= 2 ? 'var(--surface)' : 'var(--surface)'}; color: var(--ink); font: inherit; }
textarea.input { min-block-size: 6.5em; resize: vertical; }
.input:hover { border-color: var(--ink); }
.input[aria-invalid="true"] { border-color: var(--danger); box-shadow: inset 0 0 0 1px var(--danger); }
.field-error { display: flex; gap: var(--space-2); margin: 0; color: var(--danger); font-weight: var(--weight-bold); }
.field-error::before { content: "!"; flex: none; display: grid; place-items: center; inline-size: 1.3em; block-size: 1.3em; margin-block-start: 0.12em; border-radius: 50%; background: var(--danger); color: var(--on-danger); font-size: 0.85em; }

.notice { padding: var(--space-4) var(--space-5); border-radius: var(--radius); background: var(--sunken); }
.notice > * { margin: 0 0 var(--space-3); }
.notice > :last-child { margin-block-end: 0; }
.notice h3 { font-size: var(--text-lg); }
.notice-danger { background: var(--danger-soft); border: 1px solid var(--danger); }
.notice-danger h3 { color: var(--danger); }
.notice-success { background: var(--success-soft); color: var(--success); font-weight: var(--weight-bold); }
.empty { padding: var(--space-6) var(--space-5); border: 1px dashed var(--edge); border-radius: var(--radius); }
.empty h3 { font-size: var(--text-xl); margin: 0 0 var(--space-2); }
.empty p { margin: 0 0 var(--space-4); max-inline-size: 42ch; }
.skeleton { display: grid; gap: var(--space-3); }
.skeleton span { block-size: 1em; background: var(--sunken); border-radius: var(--control-small); }
.skeleton span:nth-child(1) { inline-size: 55%; block-size: 1.6em; }
.skeleton span:nth-child(3) { inline-size: 82%; }
@media (prefers-reduced-motion: no-preference) { .skeleton span { animation: skeleton 1.4s ease-in-out infinite alternate; } }
@keyframes skeleton { to { opacity: 0.45; } }

.dialog { max-inline-size: min(30rem, calc(100vw - 2rem)); padding: var(--space-6); border: ${Math.max(shape.border >= 2 ? 2 : 0, 0)}px solid var(--ink); border-radius: var(--radius); background: var(--surface); color: var(--ink);${shape.shadow === 'hard' ? ' box-shadow: 6px 6px 0 var(--ink);' : ''} }
.dialog::backdrop { background: var(--scrim); }
.dialog h2 { font-size: var(--text-xl); margin: 0 0 var(--space-3); }
.dialog p { margin: 0 0 var(--space-5); }
.facts { margin: 0; }
.facts div { display: grid; grid-template-columns: minmax(7rem, 1fr) 2fr; gap: var(--space-4); padding-block: var(--space-2); border-block-end: 1px solid var(--line); }
.facts dt { color: var(--muted); }
.facts dd { margin: 0; font-weight: var(--weight-bold); }
@media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
`
}
