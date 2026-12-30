/*
 * preview.html: one real page of the product the brief names, made only of the tokens and components of the system, with
 * the parts a design has to survive: navigation, form with an error, table, blocks, a dialog, an empty state, an error,
 * loading and success, in light and dark. Below the page stands the system itself: colours with their measured ratios,
 * type, spacing and controls. The file is complete: no script, font, picture or style is loaded, unless webFonts is set or
 * the reader presses "Load the web fonts".
 */
import { FONTS } from './data/type.mjs'
import { SIGNATURES } from './signatures.mjs'
import { attr, esc } from './text.mjs'

export function fontsUrl(s) {
  const families = new Map([
    [s.type.heading.family, [s.type.heading.weight]],
    [s.type.body.family, []],
    [s.type.mono, []]
  ])
  families.get(s.type.body.family).push(s.type.body.weight, s.type.body.bold)
  families.get(s.type.mono).push(400, 600)
  const query = [...families].map(([family, weights]) => {
    const axes = FONTS[family].axes
    const range = /wght (\d+)\.\.(\d+)/.exec(axes)
    const width = /wdth ([\d.]+)\.\.([\d.]+)/.exec(axes)
    const name = `family=${encodeURIComponent(family).replace(/%20/g, '+')}`
    if (!range) {
      const cuts = axes.split(' ').filter((n) => /^\d+$/.test(n))
      return cuts.length < 2 ? name : `${name}:wght@${cuts.join(';')}`
    }
    const wanted = weights.map((w) => Math.min(Number(range[2]), Math.max(Number(range[1]), w)))
    const span = `${Math.min(...wanted)}..${Math.max(...wanted, Math.min(...wanted) + 1)}`
    return width && family === s.type.heading.family && s.type.heading.width ? `${name}:wdth,wght@${width[1]}..${width[2]},${span}` : `${name}:wght@${span}`
  })
  return `https://fonts.googleapis.com/css2?${query.join('&')}&display=swap`
}

function layoutCss(s, frame) {
  const { shape } = s.style
  const center = shape.align === 'center'
  const flat = frame.app
  return `.wrap { inline-size: min(76rem, 100% - 2 * var(--gutter)); margin-inline: auto; }
:root { --gutter: clamp(1rem, 4vw, 3rem); }
.strip { --strip-back: #101113; --strip-text: #f2f3f4; --strip-edge: #8a8f98; --strip-ring: #ffd54a; display: flex; flex-wrap: wrap; gap: var(--space-2) var(--space-4); align-items: center; padding: var(--space-2) var(--gutter); background: var(--strip-back); color: var(--strip-text); font: 500 0.875rem/1.4 system-ui, sans-serif; }
.strip p { margin: 0 auto 0 0; }
.strip button { min-block-size: 2rem; padding: 0 var(--space-3); border: 1px solid var(--strip-edge); border-radius: 4px; background: none; color: inherit; font: inherit; cursor: pointer; }
.strip button[aria-pressed="true"] { background: var(--strip-text); color: var(--strip-back); }
.strip button:focus-visible { outline: 3px solid var(--strip-ring); }
.skip { position: absolute; inset: 0 auto auto 0; transform: translateY(-120%); background: var(--surface); color: var(--ink); padding: var(--space-3) var(--space-4); z-index: 1; }
.skip:focus { transform: none; }

.site-nav ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 0 var(--space-5); }
.site-nav a { display: inline-flex; align-items: center; min-block-size: var(--target); color: inherit; text-decoration: none; font-weight: 500; }
.site-nav a:hover { text-decoration: underline; text-decoration-thickness: 2px; }
.site-nav a[aria-current] { text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 0.4em; text-decoration-color: ${shape.nav === 'band' ? 'currentColor' : 'var(--accent-ink)'}; }
.brand { font-family: var(--font-heading); font-weight: var(--weight-heading); font-size: var(--text-xl); letter-spacing: var(--tracking-heading); line-height: 1.1; margin: 0; }
${
  flat
    ? `.app { display: grid; grid-template-columns: 14rem minmax(0, 1fr); }
.site-head { ${shape.nav === 'band' || s.palette.page !== 'dark' ? 'background: var(--band); color: var(--on-band);' : 'background: var(--sunken);'} padding: var(--space-5) var(--space-4); }
.site-head .brand { margin: 0 var(--space-3) var(--space-5); }
.site-nav ul { display: grid; gap: 2px; }
.site-nav a { display: flex; padding-inline: var(--space-3); border-radius: var(--control-small); }
.site-nav a[aria-current] { background: var(--paper); color: var(--ink); text-decoration: none; }
.site-head :focus-visible { outline-color: ${shape.nav === 'band' || s.palette.page !== 'dark' ? 'var(--band-focus)' : 'var(--focus)'}; }
.app main { padding: var(--space-6) var(--gutter) var(--space-7); display: grid; gap: var(--space-6); }
.app main .wrap { inline-size: 100%; }
.hero { display: grid; gap: var(--space-5); }
.hero-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: var(--space-4); }
.hero h1 { font-size: var(--text-3xl); margin: 0 0 var(--space-1); }
.hero p { margin: 0; }
.lower { display: grid; grid-template-columns: minmax(0, 1.8fr) minmax(17rem, 1fr); gap: var(--space-6); align-items: start; }
.section h2, .lower h2 { font-size: var(--text-xl); margin: 0 0 var(--space-4); }
.cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-4); }
.foot { grid-column: 1 / -1; }
@media (max-width: 860px) { .app, .lower { grid-template-columns: minmax(0, 1fr); } .site-nav ul { display: flex; flex-wrap: wrap; } .site-head .brand { margin-block-end: var(--space-2); } .site-head { padding-block: var(--space-3); } }`
    : `${
        shape.nav === 'masthead'
          ? `.site-head .wrap { padding-block: var(--space-5) 0; text-align: center; }
.site-head .brand { font-size: var(--text-3xl); margin-block-end: var(--space-4); }
.site-nav { border-block: 1px solid var(--ink); }
.site-nav ul { justify-content: center; }`
          : `.site-head${shape.nav === 'band' ? ' { background: var(--band); color: var(--on-band); }\n.site-head :focus-visible { outline-color: var(--band-focus); }\n.site-head' : ''} .wrap { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: var(--space-2) var(--space-6); padding-block: var(--space-4); }`
      }
${shape.motif === 'stripe' ? '.site-head { border-block-end: 8px solid var(--spark); }' : ''}
.hero { padding-block: var(--space-7); }
.hero h1 { font-size: var(--text-display); margin: 0; overflow-wrap: break-word; }
.lead { font-size: var(--text-lg); max-inline-size: 46ch; margin: var(--space-4) 0 var(--space-5); }
${HERO[shape.hero]}
${shape.hero === 'split' && shape.card === 'fill' ? BANDED : ''}
${center && shape.hero !== 'index' ? '.hero-text { text-align: center; display: grid; justify-items: center; }\n.hero-text .actions { justify-content: center; }' : ''}
${shape.motif === 'grid' ? '.hero { background-image: linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px); background-size: 40px 40px; background-position: center top; }\n.hero-text { background: var(--paper); padding: var(--space-5); margin: calc(var(--space-5) * -1); }' : ''}
${shape.motif === 'ticks' ? '.signature { border-block-start: 3px dashed var(--edge); padding-block-start: var(--space-6); }' : ''}
.section { padding-block: var(--space-7); }
.section h2 { font-size: var(--text-3xl); margin: 0 0 var(--space-5); }
${shape.motif === 'numbers' ? 'main { counter-reset: part; }\n.section h2 { counter-increment: part; }\n.section h2::before { content: counter(part) " "; color: var(--muted); font-weight: 400; }' : ''}
${shape.hero === 'index' || shape.hero === 'stack' ? `.section > .wrap { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 3fr); gap: var(--space-6); border-block-start: ${shape.card === 'rule' ? '1px solid var(--ink)' : '1px solid var(--line)'}; padding-block-start: var(--space-5); }\n.section { padding-block: var(--space-6); }\n.section h2 { font-size: var(--text-2xl); }\n@media (max-width: 760px) { .section > .wrap { grid-template-columns: minmax(0, 1fr); gap: var(--space-3); } }` : ''}
${CARDS[shape.card]}
.table-foot { margin-block-start: var(--space-5); }
.form-wrap { display: grid; grid-template-columns: minmax(0, 30rem) minmax(0, 1fr); gap: var(--space-7); align-items: start; }
.after p { margin: 0 0 var(--space-5); max-inline-size: 42ch; }
.after h3 { font-size: var(--text-lg); margin: 0 0 var(--space-3); }
.section-form { background: var(--${s.palette.page === 'coloured' ? 'surface' : 'sunken'}); }`
}
.foot { background: var(--band); color: var(--on-band); padding-block: var(--space-6); }
.foot .wrap { display: flex; flex-wrap: wrap; justify-content: space-between; gap: var(--space-4) var(--space-7); }
.foot p { margin: 0; }
.foot .muted { color: var(--band-muted); }
@media (max-width: 760px) { .cards, .form-wrap { grid-template-columns: minmax(0, 1fr) !important; } }

.system { padding-block: var(--space-7); border-block-start: 1px solid var(--line); }
.system h2 { font-size: var(--text-2xl); margin: 0 0 var(--space-4); }
.system h3.small { font-size: var(--text-base); font-family: var(--font-body); font-weight: var(--weight-bold); letter-spacing: 0; font-stretch: normal; text-transform: none; margin: 0 0 var(--space-3); }
.system section { margin-block-end: var(--space-7); }
.states { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-6); }
.dialog-shown { background: var(--scrim); padding: var(--space-6); display: grid; place-items: center; border-radius: var(--radius); }
.dialog-shown .dialog { position: static; margin: 0; }
.swatches { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(10rem, 1fr)); gap: var(--space-3); }
.swatches li { display: grid; align-content: space-between; min-block-size: 7rem; padding: var(--space-3); border: 1px solid var(--line); border-radius: var(--control-small); font-size: var(--text-sm); line-height: 1.35; }
.swatches b { display: block; }
.specimen { display: grid; gap: var(--space-4); margin: 0; }
.specimen div { display: grid; grid-template-columns: 9rem minmax(0, 1fr); gap: var(--space-4); align-items: baseline; }
.specimen dt { font-size: var(--text-sm); color: var(--muted); }
.specimen dd { margin: 0; overflow-wrap: anywhere; }
.scale { display: flex; flex-wrap: wrap; gap: var(--space-4); align-items: end; list-style: none; margin: 0; padding: 0; font-size: var(--text-sm); }
.scale i { display: block; background: var(--accent); margin-block-end: var(--space-1); }
@media (max-width: 760px) { .states { grid-template-columns: minmax(0, 1fr); } .specimen div { grid-template-columns: minmax(0, 1fr); gap: 0; } .dialog-shown { padding: var(--space-3); } }`
}

const BANDED = `.hero { background: var(--band); }
.hero-text { color: var(--on-band); }
.hero-text .button-quiet { color: var(--on-band); border-color: currentColor; }
.hero-text :focus-visible { outline-color: var(--band-focus); }`

const HERO = {
  split: `.hero .wrap { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); gap: var(--space-7); align-items: start; }
.hero h1 { font-size: min(var(--text-display), 4rem); }
@media (max-width: 960px) { .hero .wrap { grid-template-columns: minmax(0, 1fr); gap: var(--space-6); } }`,
  stack: `.hero .wrap { display: grid; gap: var(--space-7); }
.hero h1 { max-inline-size: 16ch; }`,
  panel: `.hero { padding-block-start: var(--space-4); }
.hero-text { background: var(--band); color: var(--on-band); border-radius: var(--radius); padding: var(--space-7) var(--space-6) calc(var(--space-7) + 2rem); }
.hero-text .button-quiet { background: transparent; color: var(--on-band); border-color: currentColor; }
.hero-text .button-quiet:hover { background: var(--on-band); color: var(--band); }
.hero-text .button:not(.button-quiet) { background: var(--on-band); color: var(--band); border-color: var(--on-band); }
.hero-text :focus-visible { outline-color: var(--band-focus); }
.hero h1 { max-inline-size: 18ch; }
.signature { background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); padding: var(--space-5); margin: -2rem var(--space-6) 0; }
@media (max-width: 760px) { .hero-text { padding: var(--space-6) var(--space-4) var(--space-7); } .signature { margin-inline: 0; padding: var(--space-4); margin-block-start: var(--space-4); } }`,
  poster: `.hero { padding-block: var(--space-6); }
.hero h1 { line-height: 0.95; padding-block-end: var(--space-5); border-block-end: var(--border-strong) solid var(--ink); }
.hero-more { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: 0 var(--space-6); }
.hero-more .actions { margin-block-end: var(--space-5); }
.signature { margin-block-start: var(--space-6); }`,
  index: `.hero .wrap { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 3fr); gap: var(--space-5) var(--space-6); }
.hero-text { display: contents; }
.hero h1 { grid-column: 1 / -1; max-inline-size: 22ch; }
.hero-more { grid-column: 1; }
.lead { margin-block-start: 0; font-size: var(--text-base); }
@media (max-width: 860px) { .hero .wrap { grid-template-columns: minmax(0, 1fr); } }`,
  plain: `.hero .wrap { display: grid; gap: var(--space-6); }
.hero h1 { font-size: min(var(--text-display), 3.5rem); max-inline-size: 24ch; }
.lead { max-inline-size: 58ch; margin-block: var(--space-3) var(--space-4); }`
}

const CARDS = {
  outline: '.cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-5); }',
  rule: `.cards { display: grid; }
.card { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 2fr); gap: var(--space-2) var(--space-6); border-block-start: 1px solid var(--line); padding-block: var(--space-4); }
.card h3 { margin: 0; grid-row: span 2; }
.card-meta { margin: 0; }
@media (max-width: 760px) { .card { grid-template-columns: minmax(0, 1fr); } }`,
  fill: `.cards { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr) minmax(0, 1fr); gap: var(--space-4); }
.card:first-child { background: var(--band); color: var(--on-band); }
.card:first-child h3 { font-size: var(--text-2xl); }`,
  lift: '.cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-5); }',
  tab: '.cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-5); }',
  divided:
    '.cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-5); }\n@media (max-width: 760px) { .cards { gap: var(--space-6); } }'
}

const cards = ({ items }) => `<div class="cards">
${items.map(([title, meta, text]) => `<article class="card"><h3>${esc(title)}</h3><p class="card-meta">${esc(meta)}</p><p>${esc(text)}</p></article>`).join('\n')}
</div>`

function table(t) {
  const klass = (i) => (t.num.includes(i) ? ' class="num"' : '')
  const cell = (value, i) => {
    if (t.state?.[0] === i && t.state[1][value]) return `<span class="state state-${t.state[1][value]}">${esc(value)}</span>`
    return t.code?.includes(i) ? `<code>${esc(value)}</code>` : esc(value)
  }
  const row = (r) => `<tr>${r.map((v, i) => (i ? `<td${klass(i)}>${cell(v, i)}</td>` : `<th scope="row"${klass(i)}>${cell(v, i)}</th>`)).join('')}</tr>`
  return `<div class="scroll" tabindex="0" role="region" aria-label="${attr(t.title)}"><table>
<thead><tr>${t.head.map((h, i) => `<th scope="col"${klass(i)}>${esc(h)}</th>`).join('')}</tr></thead>
<tbody>
${t.rows.map(row).join('\n')}
</tbody>${t.sum ? `\n<tfoot>${row(t.sum)}</tfoot>` : ''}</table></div>`
}

function field([id, label, type, autocomplete, hint, value, error]) {
  const ids = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean)
  const shared = `class="input" id="${id}" name="${id}"${autocomplete ? ` autocomplete="${autocomplete}"` : ''}${ids.length ? ` aria-describedby="${ids.join(' ')}"` : ''}${error ? ' aria-invalid="true"' : ''}`
  const control =
    type === 'textarea'
      ? `<textarea ${shared} rows="3">${esc(value)}</textarea>`
      : type === 'select'
        ? `<select ${shared}>${value
            .split('|')
            .map((o) => `<option>${esc(o)}</option>`)
            .join('')}</select>`
        : `<input ${shared} type="${type}" value="${attr(value)}">`
  return `<div class="field"><label for="${id}">${esc(label)}</label>${hint ? `<span class="hint" id="${id}-hint">${esc(hint)}</span>` : ''}${control}${error ? `<p class="field-error" id="${id}-error">${esc(error)}</p>` : ''}</div>`
}

const form = (f) => `<form novalidate>
${f.fields.map(field).join('\n')}
<button type="submit" class="button">${esc(f.submit)}</button>
</form>`

const dialog = (
  d,
  id,
  more = ''
) => `<dialog class="dialog" id="${id}" aria-labelledby="${id}-title"${more}><h2 id="${id}-title">${esc(d.title)}</h2><p>${esc(d.text)}</p>
<form method="dialog" class="actions"><button type="submit" class="button button-danger">${esc(d.yes)}</button><button type="submit" class="button button-quiet">${esc(d.no)}</button></form></dialog>`

function page(s, app) {
  const { scene } = s
  const nav = `<header class="site-head"><div class="wrap"><p class="brand">${esc(s.name)}</p>
<nav class="site-nav" aria-label="Main"><ul>${scene.nav.map((n, i) => `<li><a href="#main"${i === 0 ? ' aria-current="page"' : ''}>${esc(n)}</a></li>`).join('')}</ul></nav></div></header>`
  const actions = `<p class="actions"><a class="button" href="#form">${esc(scene.action)}</a> <a class="button button-quiet" href="#table">${esc(scene.second)}</a></p>`
  const hero = app
    ? `<section class="hero"><div class="hero-head"><div><h1>${esc(scene.title)}</h1><p class="muted">${esc(scene.lead)}</p></div>${actions}</div>
<div class="signature">${SIGNATURES[scene.signature].html}</div></section>`
    : `<section class="hero"><div class="wrap"><div class="hero-text"><h1>${esc(scene.title)}</h1>
<div class="hero-more"><p class="lead">${esc(scene.lead)}</p>
${actions}</div></div>
<div class="signature">${SIGNATURES[scene.signature].html}</div></div></section>`
  const open = `<button type="button" class="button button-quiet" data-open="ask">${esc(scene.dialog.open)}</button>`
  const foot = `<footer class="foot"><div class="wrap"><p class="brand">${esc(s.name)}</p><p class="muted">Sample content. Names, prices and numbers are invented.</p></div></footer>`
  if (app)
    return `<div class="app">${nav}
<main id="main" tabindex="-1">${hero}
<section class="section" aria-labelledby="cards-title"><h2 id="cards-title">${esc(scene.cards.title)}</h2>${cards(scene.cards)}</section>
<div class="lower"><section id="table" aria-labelledby="table-title"><h2 id="table-title">${esc(scene.table.title)}</h2>${table(scene.table)}<p class="actions" style="margin-block-start:var(--space-4)">${open}</p></section>
<section id="form" aria-labelledby="form-title"><h2 id="form-title">${esc(scene.form.title)}</h2><p class="muted">${esc(scene.form.note)}</p>${form(scene.form)}</section></div></main>
${foot}</div>`
  return `${nav}
<main id="main" tabindex="-1">${hero}
<section class="section" aria-labelledby="cards-title"><div class="wrap"><h2 id="cards-title">${esc(scene.cards.title)}</h2>${cards(scene.cards)}</div></section>
<section class="section" id="table" aria-labelledby="table-title"><div class="wrap"><h2 id="table-title">${esc(scene.table.title)}</h2><div>${table(scene.table)}<p class="actions table-foot">${open}</p></div></div></section>
<section class="section section-form" id="form" aria-labelledby="form-title"><div class="wrap"><h2 id="form-title">${esc(scene.form.title)}</h2><div class="form-wrap">${form(scene.form)}<div class="after"><p>${esc(scene.form.note)}</p><h3>And then</h3><p class="notice notice-success">${esc(scene.success)}</p></div></div></div></section></main>
${foot}`
}

const SHOWN = [
  ['paper', 'ink'],
  ['surface', 'ink'],
  ['sunken', 'muted'],
  ['band', 'on-band'],
  ['accent', 'on-accent'],
  ['soft', 'on-soft'],
  ['spark', 'on-spark'],
  ['danger-soft', 'danger'],
  ['warning-soft', 'warning'],
  ['success-soft', 'success']
]

function system(s) {
  const { scene } = s
  const ratio = (theme, text, back) => s.checked.find((c) => c.theme === theme && c.text === text && c.back === back)
  const shown = (n) => (Math.floor(n * 10) / 10).toFixed(1)
  const { steps } = s.size
  const px = (name) => steps.find((t) => t.name === name).px
  return `<div class="system"><div class="wrap">
<section aria-labelledby="states-title"><h2 id="states-title">The same page, when things go differently</h2>
<div class="states">
<div><h3 class="small">Nothing yet</h3><div class="empty"><h3>${esc(scene.empty[0])}</h3><p>${esc(scene.empty[1])}</p><a class="button" href="#main">${esc(scene.empty[2])}</a></div></div>
<div><h3 class="small">An error</h3><div class="notice notice-danger"><h3>${esc(scene.error[0])}</h3><p>${esc(scene.error[1])}</p><p><button type="button" class="button button-quiet">${esc(scene.error[2])}</button></p></div></div>
<div><h3 class="small">Loading</h3><p class="muted" style="margin-block-start:0">${esc(scene.loading)}</p><div class="skeleton" aria-hidden="true"><span></span><span></span><span></span></div></div>
<div><h3 class="small">Done</h3><p class="notice notice-success" style="margin:0">${esc(scene.success)}</p></div>
</div>
<div class="dialog-shown" style="margin-block-start:var(--space-6)">${dialog(scene.dialog, 'shown', ' open')}</div></section>
<section aria-labelledby="colour-title"><h2 id="colour-title">Colours: ${esc(s.palette.name)}</h2>
<ul class="swatches">${SHOWN.map(([back, text]) => {
    const [l, d] = [ratio('light', text, back), ratio('dark', text, back)]
    return `<li style="background:var(--${back});color:var(--${text})"><span><b>${back}</b>${text}</span><span class="num">${shown(l.ratio)}:1 light<br>${shown(d.ratio)}:1 dark</span></li>`
  }).join('')}</ul></section>
<section aria-labelledby="type-title"><h2 id="type-title">Type: ${esc(s.type.heading.family)}${s.type.heading.family === s.type.body.family ? '' : ` and ${esc(s.type.body.family)}`}</h2>
<dl class="specimen">
<div><dt>Display, ${px('display')} px</dt><dd style="font:var(--weight-heading) var(--text-display)/1.05 var(--font-heading);letter-spacing:var(--tracking-heading)${s.type.heading.width ? `;font-stretch:${s.type.heading.width}%` : ''}${s.type.heading.upper ? ';text-transform:uppercase' : ''}">Zażółć gęślą</dd></div>
<div><dt>Heading, ${px('2xl')} px</dt><dd style="font:var(--weight-heading) var(--text-2xl)/1.15 var(--font-heading);letter-spacing:var(--tracking-heading)${s.type.heading.width ? `;font-stretch:${s.type.heading.width}%` : ''}${s.type.heading.upper ? ';text-transform:uppercase' : ''}">${esc(scene.cards.items[0][0])}</dd></div>
<div><dt>Text, ${px('base')} px</dt><dd style="max-inline-size:var(--measure)">${esc(scene.dialog.text)} ${esc(scene.empty[1])}</dd></div>
<div><dt>Small, ${px('sm')} px</dt><dd style="font-size:var(--text-sm)">${esc(scene.form.note)}</dd></div>
<div><dt>Figures</dt><dd class="num" style="font-family:var(--font-mono)">0123456789 1,204.50 14:05</dd></div>
</dl></section>
<section aria-labelledby="space-title"><h2 id="space-title">Space and controls</h2>
<ul class="scale">${s.space.map((x) => `<li><i style="inline-size:var(--space-${x.name});block-size:var(--space-${x.name})"></i>${x.px}</li>`).join('')}</ul>
<p class="actions" style="margin-block-start:var(--space-5)"><button type="button" class="button">Main action</button> <button type="button" class="button button-quiet">Other action</button> <button type="button" class="button button-danger">Dangerous action</button> <span class="tag" style="align-self:center">Tag</span> <span class="tag tag-spark" style="align-self:center">Mark</span></p></section>
</div></div>`
}

export function previewHtml(s, { tokens, components, webFonts = false }) {
  const app = s.scene.kind === 'app'
  const fonts = fontsUrl(s)
  const start = s.scheme
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(s.name)}: design preview</title>
<meta name="description" content="${attr(`Preview of a design system for: ${s.brief}`)}">
<meta name="robots" content="noindex">
${webFonts ? `<link rel="stylesheet" href="${attr(fonts)}">\n` : ''}<style>
${tokens}
${components}
${layoutCss(s, { app })}
${SIGNATURES[s.scene.signature].css}
</style>
</head>
<body>
<a class="skip" href="#main">Skip to the content</a>
<aside class="strip" aria-label="Preview controls"><p>Preview: ${esc(s.brief)}</p>
<button type="button" data-theme-to="light" aria-pressed="${start === 'light'}">Light</button><button type="button" data-theme-to="dark" aria-pressed="${start === 'dark'}">Dark</button>${webFonts ? '' : '<button type="button" data-fonts>Load the web fonts</button>'}</aside>
${page(s, app)}
${system(s)}
${dialog(s.scene.dialog, 'ask')}
<script>
const root = document.documentElement
const buttons = document.querySelectorAll('[data-theme-to]')
const show = (theme) => {
  root.dataset.theme = theme
  for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.themeTo === theme))
}
for (const b of buttons) b.addEventListener('click', () => show(b.dataset.themeTo))
if (matchMedia('(prefers-color-scheme: ${start === 'dark' ? 'light' : 'dark'})').matches) show('${start === 'dark' ? 'light' : 'dark'}')
document.querySelector('[data-fonts]')?.addEventListener('click', (event) => {
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = '${fonts.replace(/'/g, '%27')}'
  document.head.append(link)
  event.currentTarget.remove()
})
for (const b of document.querySelectorAll('[data-open]')) b.addEventListener('click', () => document.getElementById(b.dataset.open).showModal())
for (const f of document.querySelectorAll('form:not([method])')) f.addEventListener('submit', (event) => event.preventDefault())
</script>
</body>
</html>
`
}
