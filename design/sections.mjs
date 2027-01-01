/*
 * The part of the preview page below the cover: which sections a product needs, in which order, and the form each takes.
 * A clinic shows people and then prices, a shop shows the basket next to the address, an event shows tickets as columns.
 * LAYOUTS: product to { rows, cards, table, aside }. rows: The rows of the page; "table+form" puts two parts side by side.
 * cards, table: The form of the list and of the table, drawn by VIEWS. aside: What stands next to the form, as label and value.
 * sections: The HTML of all rows. sectionsCss: What the forms need on top of the components.
 */
import { esc } from './text.mjs'

export const LAYOUTS = {
  health: {
    rows: ['form', 'cards+table'],
    cards: 'people',
    table: 'table',
    aside: [
      ['When', 'Tuesday 12 January, 9:40'],
      ['With', 'Anna Wolska, family doctor'],
      ['Where', 'Lipowa 6, room 4, ground floor'],
      ['To pay', '0 zł with insurance']
    ]
  },
  shop: { rows: ['cards', 'form+table'], cards: 'facts', table: 'table' },
  dashboard: { rows: ['cards+form', 'table'], cards: 'alerts', table: 'table' },
  trading: { rows: ['table', 'cards+form'], cards: 'alerts', table: 'table' },
  docs: { rows: ['table', 'cards+form'], cards: 'list', table: 'table' },
  launch: {
    rows: ['cards', 'table', 'form'],
    cards: 'steps',
    table: 'plans',
    aside: [
      ['First rota', 'in about ten minutes'],
      ['Import', 'from Excel or by hand'],
      ['Leave', 'whenever you like, with your data']
    ]
  },
  stay: {
    rows: ['table', 'cards', 'form'],
    cards: 'facts',
    table: 'plans',
    aside: [
      ['Arrival', 'from 15:00, the key is in the blue box'],
      ['Train', 'Dynów, 11 km, we can collect you'],
      ['Dogs', 'yes, no extra cost']
    ]
  },
  editorial: { rows: ['cards', 'table+form'], cards: 'stories', table: 'table' },
  admin: { rows: ['cards', 'table+form'], cards: 'facts', table: 'table' },
  portfolio: {
    rows: ['cards', 'table', 'form'],
    cards: 'steps',
    table: 'table',
    aside: [
      ['Next free month', 'March 2027'],
      ['Works', 'in Polish and English'],
      ['Studio', 'Zielona 8, Rzeszów']
    ]
  },
  restaurant: { rows: ['form+table', 'cards'], cards: 'list', table: 'table' },
  course: {
    rows: ['cards', 'table', 'form'],
    cards: 'cards',
    table: 'table',
    aside: [
      ['One lesson', 'about ten minutes'],
      ['Price', 'free for one child'],
      ['You see', 'what was right and what to repeat']
    ]
  },
  language: {
    rows: ['table', 'cards', 'form'],
    cards: 'steps',
    table: 'table',
    aside: [
      ['Group', 'up to 6 people'],
      ['Tuesday and Thursday', '18:30, 45 minutes'],
      ['First lesson', 'free, without a card']
    ]
  },
  money: { rows: ['cards', 'table+form'], cards: 'goals', table: 'table' },
  cause: { rows: ['cards', 'table+form'], cards: 'people', table: 'table' },
  event: { rows: ['table', 'cards+form'], cards: 'list', table: 'plans' },
  civic: {
    rows: ['form', 'table', 'cards'],
    cards: 'list',
    table: 'table',
    aside: [
      ['Your answers', 'are kept for 7 days'],
      ['Help', '17 000 00 00, until 15:30'],
      ['In person', 'Rynek 1, room 3']
    ]
  },
  freight: { rows: ['cards+form', 'table'], cards: 'alerts', table: 'table' },
  devtool: {
    rows: ['table', 'cards', 'form'],
    cards: 'facts',
    table: 'table',
    aside: [
      ['Works with', 'Node.js, Python, Go'],
      ['Licence', 'MIT'],
      ['Size', '9 MB, one file']
    ]
  },
  property: { rows: ['table+form', 'cards'], cards: 'list', table: 'table' },
  sale: { rows: ['cards', 'table+form'], cards: 'facts', table: 'table' },
  sport: { rows: ['cards', 'table+form'], cards: 'facts', table: 'table' },
  media: {
    rows: ['table+cards', 'form'],
    cards: 'list',
    table: 'table',
    aside: [
      ['We take', 'cassettes, reels, MiniDisc'],
      ['It takes', 'about three weeks'],
      ['You get', 'the tape and a file']
    ]
  }
}

const number = (text) => Number(text.replace(/[^\d]/g, ''))
const share = (text) => {
  const [have, whole] = text.split(' of ')
  return whole ? Math.round((number(have) / number(whole)) * 100) : 100
}

const each = (kind, items, one, tag = 'ul') => `<${tag} class="${kind}">
${items.map((item) => `<li>${one(item.map(esc), item)}</li>`).join('\n')}
</${tag}>`

const VIEWS = {
  cards: (items) =>
    `<div class="cards">
${items.map(([title, meta, text]) => `<article class="card"><h3>${esc(title)}</h3><p class="card-meta">${esc(meta)}</p><p>${esc(text)}</p></article>`).join('\n')}
</div>`,
  people: (items) => each('people', items, ([name, role, text]) => `<h3>${name}</h3><p class="lead-in">${role}</p><p>${text}</p>`),
  facts: (items) => each('big-facts', items, ([title, meta, text]) => `<h3>${title}</h3><p class="lead-in">${meta}</p><p>${text}</p>`),
  steps: (items) => each('steps', items, ([when, what, text]) => `<p class="step-when">${when}</p><h3>${what}</h3><p>${text}</p>`, 'ol'),
  list: (items) => each('rows', items, ([title, meta, text]) => `<h3><a href="#main">${title}</a></h3><p class="lead-in">${meta}</p><p>${text}</p>`),
  alerts: (items) => each('alerts', items, ([title, meta, text]) => `<h3><a href="#main">${title}</a></h3><p class="lead-in">${meta}</p><p>${text}</p>`),
  stories: (items) => each('stories', items, ([title, meta, text]) => `<p class="lead-in">${meta}</p><h3><a href="#main">${title}</a></h3><p>${text}</p>`),
  goals: (items) =>
    each(
      'goals',
      items,
      ([title, meta, text], raw) =>
        `<h3>${title}</h3><p class="lead-in">${meta}</p><span class="goal-bar" style="--size:${share(raw[1])}%" aria-hidden="true"></span><p>${text}</p>`
    )
}

const plans = (t) => {
  const price = t.price ?? t.num.at(-1)
  return `<ul class="plans">
${t.rows
  .map(
    (row) => `<li><h3>${esc(row[0])}</h3><p class="figure">${esc(row[price])}</p><p class="muted">${esc(t.head[price])}</p>
<dl class="facts">${row.map((v, i) => (i && i !== price && v ? `<div><dt>${esc(t.head[i])}</dt><dd>${esc(v)}</dd></div>` : '')).join('')}</dl></li>`
  )
  .join('\n')}
</ul>`
}

export function sections(scene, product, { table, form, rows = LAYOUTS[product].rows }) {
  const layout = LAYOUTS[product]
  const parts = {
    cards: () => VIEWS[layout.cards](scene.cards.items),
    table: () => (layout.table === 'plans' ? plans(scene.table) : table(scene.table)),
    form: () => `<p class="form-note">${esc(scene.form.note)}</p>${form(scene.form)}`
  }
  const part = (id) =>
    `<section class="part part-${id}" id="${id}" aria-labelledby="${id}-title"><h2 id="${id}-title">${esc(scene[id].title)}</h2>${parts[id]()}</section>`
  const alone =
    () => `<section class="ask" id="form" aria-labelledby="form-title"><div class="ask-text"><h2 id="form-title">${esc(scene.form.title)}</h2><p>${esc(scene.form.note)}</p>
<dl class="facts">${layout.aside.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>
${form(scene.form)}</section>`
  return rows
    .map((row) => {
      const ids = row.split('+')
      const inside = ids.length === 1 && ids[0] === 'form' ? alone() : ids.map(part).join('\n')
      return `<div class="row row-${ids.length === 2 ? 'two' : ids[0]}"><div class="wrap">${inside}</div></div>`
    })
    .join('\n')
}

export const sectionsCss = (app) => `.row { padding-block: ${app ? '0' : 'var(--space-7)'}; }
${app ? '' : '.row + .row:not(.row-form) { padding-block-start: 0; }\n.row-form { background: var(--sunken); }\n.row-form + .row.row { padding-block-start: var(--space-7); }'}
.part h2, .ask h2 { font-size: ${app ? 'var(--text-xl)' : 'var(--text-2xl)'}; margin: 0 0 ${app ? 'var(--space-3)' : 'var(--space-5)'}; }
.part h3 { font-size: var(--text-lg); line-height: 1.25; margin: 0; }
.part li p { margin: 0; max-inline-size: 52ch; }
.part h3 a { color: inherit; text-decoration: none; }
.part h3 a:hover { text-decoration: underline; }
.part ul, .part ol { list-style: none; margin: 0; padding: 0; }
.lead-in { font-weight: var(--weight-bold); }
.row-two > .wrap { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: var(--space-${app ? '5' : '7'}); align-items: start; }
.row-two .part-form { background: var(--${app ? 'surface' : 'sunken'}); border-radius: var(--radius); padding: var(--space-5); }
.row-two .part-form h2 { margin-block-end: var(--space-2); font-size: var(--text-xl); }
.row-two .part-form:first-child { background: none; padding: 0; }
.row-two .part-form:first-child h2 { font-size: var(--text-2xl); }
.part-form form .field:last-of-type, .ask form .field:last-of-type { margin-block-end: var(--space-6); }
.form-note { margin: 0 0 var(--space-5); }
.ask { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: var(--space-5) var(--space-7); align-items: start; }
.ask h2 { margin-block-end: var(--space-3); }
.ask-text > p { margin: 0 0 var(--space-5); max-inline-size: 42ch; }
.ask form { background: var(--surface); border: var(--border) solid var(--line); border-radius: var(--radius); padding: var(--space-6) var(--space-5); }
.people > li, .rows > li { display: grid; gap: var(--space-1); padding-block: var(--space-4); border-block-start: 1px solid var(--line); }
.row-cards .people { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-6); }
.row-cards .rows > li { grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr) minmax(0, 2fr); gap: var(--space-5); align-items: baseline; }
.big-facts { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-6); }
.big-facts > li { display: grid; align-content: start; gap: var(--space-1); }
.big-facts h3 { font: var(--weight-bold) var(--text-base)/1.3 var(--font-body); letter-spacing: 0; text-transform: none; font-stretch: normal; }
.big-facts .lead-in { font: var(--weight-heading) var(--text-xl)/1.15 var(--font-heading); letter-spacing: var(--tracking-heading); color: var(--accent-ink); }
.big-facts li > :last-child { margin-block-start: var(--space-1); }
.steps { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-5); }
.steps > li { position: relative; display: grid; align-content: start; gap: var(--space-1); padding-block-start: var(--space-5); border-block-start: 2px solid var(--ink); }
.steps > li::before { content: ""; position: absolute; inset: 0 auto auto 0; translate: 0 -55%; inline-size: 0.75rem; block-size: 0.75rem; border-radius: 50%; background: var(--ink); }
.step-when { font-weight: var(--weight-bold); color: var(--accent-ink); font-variant-numeric: tabular-nums; }
.alerts > li { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 0 var(--space-4); padding-block: var(--space-3); border-block-end: 1px solid var(--line); }
.alerts > li:first-child { border-block-start: 1px solid var(--line); }
.part .alerts h3 { font-size: var(--text-base); }
.alerts .lead-in { color: var(--danger); text-align: end; }
.alerts li > :last-child { grid-column: 1 / -1; color: var(--muted); }
.stories { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: 0 var(--space-7); }
.stories > li { display: grid; align-content: start; gap: var(--space-2); padding-block: var(--space-4); border-block-start: 1px solid var(--ink); }
.stories > li:first-child { grid-row: span 2; }
.stories > li:first-child h3 { font-size: var(--text-3xl); line-height: 1.08; }
.stories .lead-in { color: var(--accent-ink); }
.goals { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-6); }
.goals > li { display: grid; align-content: start; gap: var(--space-2); }
.goal-bar { --size: 0%; block-size: 0.75rem; border-radius: var(--control-small); background: linear-gradient(90deg, var(--data-1) var(--size), var(--sunken) 0); }
.plans { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr)); gap: var(--space-5); }
.plans > li { display: grid; align-content: start; gap: var(--space-1); padding: var(--space-5); background: var(--surface); border: var(--border) solid var(--line); border-radius: var(--radius); }
.plans h3 { margin-block-end: var(--space-4); }
.plans .figure { font-variant-numeric: normal; }
.plans .facts { margin-block-start: var(--space-4); }
.plans .facts div:last-child { border-block-end: 0; }
@media (max-width: 860px) { .row-two > .wrap, .ask, .people, .row-cards .people, .big-facts, .steps, .stories, .goals, .row-cards .rows > li { grid-template-columns: minmax(0, 1fr); } .row-cards .rows > li, .row-cards .people { gap: var(--space-1); } .big-facts, .goals { gap: var(--space-5); } .row-two > .wrap { gap: var(--space-7); } }
@media (max-width: 480px) { .ask form, .row-two .part-form:not(:first-child) { padding: var(--space-4); } }`
