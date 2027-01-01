/*
 * Photographs for ten more products. Each page opens in its own way with a real picture, and the block that makes the
 * product useful (the calendar, the menu, the player) follows it. The rest of the page comes from design/sections.mjs.
 * COVERS: product to { html(system, url, parts), css(system), photos, keeps }. parts: { signature, rows(list) }, the block
 * of design/signatures.mjs and the named rows of the product. keeps: The page shows that block, so its CSS is needed.
 */
import { photo } from './photos.mjs'
import { esc } from './text.mjs'

const words = (scene, to = '#form') =>
  `<h1>${esc(scene.title)}</h1><p class="lead">${esc(scene.lead)}</p><p class="actions"><a class="button" href="${to}">${esc(scene.action)}</a> <a class="button button-quiet" href="#more">${esc(scene.second)}</a></p>`

const shot = (id, url, caption, name = 'shot') =>
  `<figure class="${name}">${photo(id, url)}${caption ? `<figcaption>${esc(caption)}</figcaption>` : ''}</figure>`

const NIGHT = (back) => `.night { background: ${back}; color: #fff; }
.night .lead { color: #e9e6e3; }
.night .button { background: #fff; color: #141210; border-color: #fff; box-shadow: none; }
.night .button-quiet { background: none; color: #fff; }
.night .button-quiet:hover { background: #fff; color: #141210; }
.night :focus-visible { outline-color: #fff; }
.night h1 { color: #fff; }`

const BASE = `.open h1 { margin: 0; font-size: min(var(--text-display), 5rem); line-height: 1.02; overflow-wrap: break-word; }
.open .lead { margin: var(--space-4) 0 var(--space-5); }
.open img, .more img { display: block; inline-size: 100%; block-size: 100%; object-fit: cover; }
.more { padding-block: var(--space-7); }
.more h2 { font-size: var(--text-2xl); margin: 0 0 var(--space-5); }
.open figure, .more figure { margin: 0; }`

const houses = [
  ['willow', 0],
  ['oak', 1]
]

const stay = {
  keeps: true,
  photos: ['cabin', 'river', 'willow', 'oak'],
  html: (
    { scene },
    url,
    parts
  ) => `<section class="open stay-open"><div class="stay-text">${words(scene)}</div>${photo('cabin', url, { lazy: false })}</section>
<section class="more wrap" id="more" aria-labelledby="houses-title"><h2 id="houses-title">${esc(scene.table.title)}</h2><ul class="houses">${houses
    .map(([id, i]) => {
      const [name, sleeps, stove, low, high] = scene.table.rows[i].map(esc)
      return `<li>${photo(id, url)}<h3>${name}</h3><p class="figure">${high}</p><p>A night in summer. ${low} in low season.</p><p class="muted">Sleeps ${sleeps}. Stove: ${stove.toLowerCase()}.</p></li>`
    })
    .join('')}</ul></section>
<section class="nights"><div class="wrap">${parts.signature}</div></section>
<div class="wide">${photo('river', url)}</div>
${parts.rows(['cards', 'form'])}`,
  css: () => `${BASE}
.stay-open { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr); }
.stay-text { align-self: center; padding: var(--space-7) var(--space-6) var(--space-7) max(var(--gutter), (100vw - 76rem) / 2); }
.stay-open img { block-size: clamp(22rem, 50vw, 44rem); }
.houses { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-6); }
.houses img { aspect-ratio: 4 / 3; block-size: auto; border-radius: var(--radius); margin-block-end: var(--space-4); }
.houses h3 { margin: 0; font-size: var(--text-xl); }
.houses p { margin: var(--space-1) 0 0; }
.houses .figure { font-size: var(--text-3xl); }
.nights { background: var(--sunken); padding-block: var(--space-7); }
.nights .stay { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: var(--space-6) var(--space-7); align-items: center; }
.wide img { display: block; inline-size: 100%; block-size: clamp(14rem, 38vw, 34rem); object-fit: cover; }
@media (max-width: 860px) { .stay-open, .nights .stay { grid-template-columns: minmax(0, 1fr); } .stay-text { padding: var(--space-6) var(--gutter); } .stay-open img { order: -1; block-size: 70vw; } }
@media (max-width: 640px) { .houses { grid-template-columns: minmax(0, 1fr); } }`
}

const restaurant = {
  keeps: true,
  photos: ['evening-table', 'dumplings'],
  html: (
    { scene },
    url,
    parts
  ) => `<section class="open dine night"><div class="dine-pic">${photo('evening-table', url, { lazy: false })}</div><div class="wrap">${words(scene)}</div></section>
<section class="more wrap carte" id="more" aria-label="Menu">${parts.signature}${shot('dumplings', url, 'Dumplings with buckwheat and mint, made every morning')}</section>
${parts.rows(['form+table', 'cards'])}`,
  css: () => `${BASE}
${NIGHT('#120b08')}
.dine .wrap { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: 0 var(--space-7); align-items: start; padding-block: var(--space-6) var(--space-7); }
.dine h1 { grid-row: span 2; }
.dine .lead { margin-block-start: 0; }
.dine .actions { margin: 0; }
.dine-pic img { block-size: clamp(16rem, 42vw, 38rem); object-position: 60% 60%; }
.carte { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: var(--space-7); align-items: start; }
.carte .menu { columns: auto; }
.carte .shot img { aspect-ratio: 4 / 5; border-radius: var(--radius); }
.shot figcaption { margin-block-start: var(--space-2); font-size: var(--text-sm); color: var(--muted); }
@media (max-width: 860px) { .dine .wrap, .carte { grid-template-columns: minmax(0, 1fr); } .dine .lead { margin-block-start: var(--space-4); } .carte .shot img { aspect-ratio: 4 / 3; } }`
}

const DOGS = ['dog-terrier', 'dog-ginger', 'dog-black']

const cause = {
  keeps: true,
  photos: ['dog-cover', ...DOGS],
  html: (
    { scene },
    url,
    parts
  ) => `<section class="open appeal night">${photo('dog-cover', url, { lazy: false })}<div class="wrap"><div>${words(scene)}</div></div></section>
<section class="more wrap gift" id="more" aria-label="Give"><div><h2>What is missing</h2><p>The dogs sleep in two rooms now, next to borrowed heaters. The new boiler is paid in parts: the sooner the rest is here, the sooner all rooms are warm.</p></div>${parts.signature}</section>
<section class="more wrap dogs" aria-labelledby="dogs-title"><h2 id="dogs-title">${esc(scene.cards.title)}</h2><ul>${scene.cards.items.map(([name, age, text], i) => `<li>${photo(DOGS[i], url)}<h3>${esc(name)}</h3><p><strong>${esc(age)}</strong></p><p>${esc(text)}</p></li>`).join('')}</ul></section>
${parts.rows(['table+form'])}`,
  css: () => `${BASE}
${NIGHT('#020101')}
.appeal { position: relative; display: grid; align-items: center; min-block-size: clamp(30rem, 52vw, 44rem); overflow: hidden; }
.appeal > img { position: absolute; inset: 0; object-position: 50% 30%; }
.appeal .wrap { position: relative; }
.appeal .wrap > div { max-inline-size: 32rem; padding-block: var(--space-7); }
.gift { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); gap: var(--space-7); align-items: start; }
.gift p { max-inline-size: 44ch; }
.dogs { padding-block-start: 0; }
.dogs ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-5); }
.dogs img { aspect-ratio: 4 / 5; block-size: auto; border-radius: var(--radius); margin-block-end: var(--space-4); }
.dogs h3 { margin: 0; font-size: var(--text-xl); }
.dogs p { margin: var(--space-1) 0 0; }
@media (max-width: 860px) { .appeal { min-block-size: 0; } .appeal > img { position: static; block-size: 62vw; object-position: 78% 20%; } .appeal .wrap > div { padding-block: var(--space-4) var(--space-6); } .gift { grid-template-columns: minmax(0, 1fr); gap: var(--space-5); } }
@media (max-width: 640px) { .dogs ul { grid-template-columns: minmax(0, 1fr); } .dogs img { aspect-ratio: 1; } }`
}

const FLAT = [
  ['Area', '58 m²'],
  ['Floor', '3 of 3, with a lift'],
  ['Kitchen', '11 m², with a window'],
  ['Bathroom', '5 m²'],
  ['Energy class', 'C, new windows in 2021'],
  ['Pets', 'yes'],
  ['Rent', '2,600 zł a month']
]

const property = {
  photos: ['room-green', 'room-door', 'room-light'],
  html: (
    { scene },
    url,
    parts
  ) => `<section class="open wrap flat"><div class="flat-pics">${shot('room-green', url, 'The hall, at eight in the morning')}${shot('room-door', url, 'Living room, 24 m²')}${shot('room-light', url, 'Bedroom, 14 m², before the painting')}</div>
<div class="flat-text"><div>${words(scene)}</div><dl class="facts" id="more">${FLAT.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div></section>
${parts.rows(['table+form', 'cards'])}`,
  css: () => `${BASE}
.flat { padding-block: var(--space-4) var(--space-7); }
.flat-pics { display: grid; grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr); gap: var(--space-4); }
.flat-pics figure { position: relative; overflow: hidden; border-radius: var(--radius); }
.flat-pics figure:first-child { grid-row: span 2; }
.flat-pics figure:first-child img { aspect-ratio: 5 / 4; object-position: 50% 78%; }
.flat-pics figure:not(:first-child) { min-block-size: 0; }
.flat-pics figure:not(:first-child) img { position: absolute; inset: 0; }
.flat-pics figcaption { position: absolute; inset: auto auto var(--space-3) var(--space-3); padding: var(--space-1) var(--space-3); background: #10140f; color: #fff; font-size: var(--text-sm); border-radius: var(--control-small); }
.flat-text { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: var(--space-7); align-items: start; margin-block-start: var(--space-6); }
.flat-text .facts { margin: 0; }
@media (max-width: 860px) { .flat-text { grid-template-columns: minmax(0, 1fr); gap: var(--space-5); } }
@media (max-width: 640px) { .flat-pics { grid-template-columns: minmax(0, 1fr); gap: var(--space-3); } .flat-pics figure:not(:first-child) img { position: static; aspect-ratio: 4 / 3; } }`
}

const sale = {
  keeps: true,
  photos: ['building'],
  html: ({ scene }, url, parts) => `<section class="open plot"><div class="wrap">${words(scene)}</div>${photo('building', url, { lazy: false })}</section>
<section class="more wrap" id="more" aria-labelledby="flats-title"><h2 id="flats-title">Which flats are free</h2>${parts.signature}</section>
${parts.rows(['cards', 'table+form'])}`,
  css: () => `${BASE}
.plot .wrap { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: 0 var(--space-7); padding-block: var(--space-7) var(--space-6); }
.plot h1 { grid-row: span 2; max-inline-size: 12ch; }
.plot .lead { margin-block-start: 0; }
.plot .actions { margin: 0; align-self: end; }
.plot > img { block-size: clamp(16rem, 46vw, 42rem); object-position: 50% 80%; }
@media (max-width: 860px) { .plot .wrap { grid-template-columns: minmax(0, 1fr); padding-block: var(--space-6); } .plot .lead { margin-block-start: var(--space-4); } }`
}

const WORKS = [
  ['arrow-blue', 'Signs for the bus station', 'Rzeszów, 2026'],
  ['book', 'Forty walks around the reservoir', 'Book, 192 pages, 2025'],
  ['arrow-yellow', 'Numbers for a hospital', 'Krosno, 2025'],
  ['map', 'A map without roads', 'Print, 70 × 100 cm, 2024']
]

const portfolio = {
  photos: WORKS.map(([id]) => id),
  html: (
    { scene },
    url,
    parts
  ) => `<section class="open wrap desk"><h1>${esc(scene.title)}</h1><p class="lead">${esc(scene.lead)} <a href="#form">${esc(scene.action)}</a></p></section>
<section class="wrap shown-work" id="more" aria-label="Work"><ul>${WORKS.map(([id, name, where], i) => `<li>${photo(id, url, { lazy: i > 0 })}<h2><a href="#main">${name}</a></h2><p class="muted">${where}</p></li>`).join('')}</ul></section>
${parts.rows(['cards', 'table', 'form'])}`,
  css: () => `${BASE}
.desk { padding-block: var(--space-7) var(--space-6); }
.desk h1 { max-inline-size: 20ch; }
.desk .lead { margin-block-end: 0; }
.shown-work { padding-block-end: var(--space-6); }
.shown-work ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-6) var(--space-5); }
.shown-work li:first-child { grid-column: 1 / -1; }
.shown-work img { display: block; inline-size: 100%; block-size: auto; aspect-ratio: 1; object-fit: cover; }
.shown-work li:first-child img { aspect-ratio: 2 / 1; }
.shown-work h2 { margin: var(--space-3) 0 0; font-size: var(--text-xl); }
.shown-work a { color: inherit; text-decoration: none; }
.shown-work a:hover { text-decoration: underline; }
.shown-work p { margin: var(--space-1) 0 0; }
@media (max-width: 640px) { .shown-work ul { grid-template-columns: minmax(0, 1fr); } .shown-work li:first-child img { aspect-ratio: 8 / 5; } }`
}

const editorial = {
  photos: ['flood', 'gauge'],
  html: ({ scene }, url, parts) => `<article class="open wrap story"><h1>${esc(scene.title)}</h1>
${shot('flood', url, 'The valley on Tuesday morning. The fields on the left are usually dry.')}
<div class="story-text"><p class="lead">${esc(scene.lead)}</p><div><p>At four in the morning the water stood one hand under the bridge in Bolestraszyce. Zofia Dec, who has kept the pump house for thirty years, saw it because the dog would not sleep.</p><p>“The machine knew,” she says. “It wrote to a desk where nobody sits.” The office moved in April. The address in the system did not.</p></div>${shot('gauge', url, 'The gauge worked all night.')}</div>
<p class="actions"><a class="button" href="#more">${esc(scene.action)}</a> <a class="button button-quiet" href="#main">${esc(scene.second)}</a></p></article>
<div id="more">${parts.rows(['cards', 'table+form'])}</div>`,
  css: () => `${BASE}
.story { padding-block: var(--space-6) var(--space-6); }
.story h1 { max-inline-size: 22ch; margin-block-end: var(--space-6); font-size: min(var(--text-display), 4.5rem); }
.story > .shot img { block-size: clamp(14rem, 44vw, 36rem); object-position: 50% 70%; }
.story figcaption { padding-block: var(--space-2); font-size: var(--text-sm); color: var(--muted); }
.story-text { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.6fr) minmax(0, 1fr); gap: var(--space-6); align-items: start; margin-block: var(--space-5); }
.story .lead { margin: 0; }
.story-text div p { margin: 0 0 var(--space-4); max-inline-size: 60ch; }
.story-text .shot img { aspect-ratio: 4 / 3; }
@media (max-width: 860px) { .story-text { grid-template-columns: minmax(0, 1fr); gap: var(--space-4); } }`
}

const sport = {
  keeps: true,
  photos: ['runner'],
  html: ({ scene }, url, parts) => `<section class="open run night">${photo('runner', url, { lazy: false })}<div class="wrap">${words(scene)}</div></section>
<section class="more wrap" id="more" aria-labelledby="week-title"><h2 id="week-title">Your week</h2>${parts.signature}</section>
${parts.rows(['cards', 'table+form'])}`,
  css: () => `${BASE}
${NIGHT('#0b0401')}
.run > img { block-size: clamp(16rem, 44vw, 40rem); object-position: 30% 75%; }
.run .wrap { display: grid; grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr); gap: 0 var(--space-7); padding-block: var(--space-4) var(--space-7); }
.run h1 { grid-row: span 2; }
.run .lead { margin-block-start: 0; }
.run .actions { margin: 0; }
@media (max-width: 860px) { .run .wrap { grid-template-columns: minmax(0, 1fr); } .run .lead { margin-block-start: var(--space-4); } }`
}

const media = {
  keeps: true,
  photos: ['lift', 'tape'],
  html: (
    { scene },
    url,
    parts
  ) => `<section class="open tale night"><div class="tale-text">${words(scene, '#more')}</div>${photo('lift', url, { lazy: false })}</section>
<section class="more wrap" id="more" aria-label="Episodes">${parts.signature}</section>
${parts.rows(['table+cards'])}
<section class="reel"><div class="wrap">${photo('tape', url)}<p>A wedding, a choir, a voice you do not want to forget. If you have no player, we do.</p></div></section>
${parts.rows(['form'])}`,
  css: () => `${BASE}
${NIGHT('#1a0c04')}
.tale { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); }
.tale-text { align-self: center; padding: var(--space-7) var(--space-6) var(--space-7) max(var(--gutter), (100vw - 76rem) / 2); }
.tale img { block-size: clamp(22rem, 48vw, 42rem); }
.reel { background: #fff; color: #141414; }
.reel .wrap { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: center; gap: var(--space-6); }
.reel img { display: block; inline-size: 100%; block-size: auto; }
.reel p { margin: 0; max-inline-size: 24ch; font: var(--weight-heading) var(--text-2xl)/1.2 var(--font-heading); letter-spacing: var(--tracking-heading); }
@media (max-width: 860px) { .tale { grid-template-columns: minmax(0, 1fr); } .tale-text { padding: var(--space-5) var(--gutter) var(--space-6); } .tale img { order: -1; block-size: 64vw; } }
@media (max-width: 640px) { .reel .wrap { grid-template-columns: minmax(0, 1fr); gap: 0; padding-block-end: var(--space-6); } }`
}

const language = {
  keeps: true,
  photos: ['bar'],
  html: (
    { scene },
    url,
    parts
  ) => `<section class="open wrap scene"><div class="scene-text">${words(scene)}</div><div class="scene-show">${photo('bar', url, { lazy: false })}${parts.signature}</div></section>
<div id="more">${parts.rows(['table', 'cards', 'form'])}</div>`,
  css: () => `${BASE}
.scene { padding-block: var(--space-6) var(--space-7); }
.scene-text { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: 0 var(--space-7); }
.scene-text h1 { grid-row: span 2; }
.scene-text .lead { margin-block-start: 0; }
.scene-text .actions { margin: 0; }
.scene-show { position: relative; margin-block-start: var(--space-6); }
.scene-show > img { block-size: clamp(30rem, 54vw, 42rem); border-radius: var(--radius); object-position: 30% 50%; }
.scene-show .talk { position: absolute; inset: auto auto var(--space-5) var(--space-5); inline-size: min(27rem, 100% - 2 * var(--space-5)); }
@media (max-width: 860px) { .scene-text { grid-template-columns: minmax(0, 1fr); } .scene-text .lead { margin-block-start: var(--space-4); } .scene-show > img { block-size: 62vw; } .scene-show .talk { position: static; inline-size: auto; margin-block-start: var(--space-4); } }`
}

export const COVERS = { stay, restaurant, cause, property, sale, portfolio, editorial, sport, media, language }
