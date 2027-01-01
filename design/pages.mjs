/*
 * Whole pages for the products that live from pictures. Here the photographs come first and the layout follows them, so
 * these products do not use the sections of design/sections.mjs. Colours, type and spacing still come from the tokens.
 * PAGES: product to { html(system, url, parts), css(system), photos }. html: Everything inside <main>. url: See design/photos.mjs.
 */
import { COVERS } from './covers.mjs'
import { photo } from './photos.mjs'
import { esc } from './text.mjs'

const GOODS = [
  ['bowls', 'Small bowl', '12 cm, white glaze', '59 zł'],
  ['mugs', 'Mug with a wide ear', '0.35 l, iron rim', '64 zł'],
  ['jars', 'Jar with a lid', '0.6 l, ash glaze', '128 zł'],
  ['bottles', 'Cut-lip bottle', '18, 24 and 30 cm', 'from 110 zł'],
  ['jugs', 'Dark clay jug', '1 l, glazed inside', '142 zł'],
  ['sake', 'Bottle and two cups', 'One of each was made', '236 zł']
]

const BASKET = [
  ['bowls', 'Small bowl', '2', '118 zł'],
  ['jugs', 'Dark clay jug', '1', '142 zł']
]

const shop = {
  photos: ['bowls-wide', 'shards', ...GOODS.map(([id]) => id)],
  html: ({ scene }, url) => `<section class="cover">${photo('bowls-wide', url, { lazy: false })}
<div class="wrap cover-text"><h1>${esc(scene.title)}</h1><div><p class="lead">${esc(scene.lead)}</p><p class="actions"><a class="button" href="#shelf">${esc(scene.action)}</a></p></div></div></section>
<section class="wrap shelf" id="shelf" aria-labelledby="shelf-title"><h2 id="shelf-title">On the shelf now</h2>
<ul>${GOODS.map(([id, name, about, price]) => `<li><a href="#main">${photo(id, url)}<span class="shelf-name">${name}</span></a><span class="shelf-price">${price}</span><span class="shelf-about">${about}</span></li>`).join('\n')}</ul></section>
<section class="seconds" aria-labelledby="seconds-title">${photo('shards', url)}
<div><h2 id="seconds-title">Not every pot survives the kiln</h2><p>This one we kept. Bowls that only came out with a crooked rim or a bubble in the glaze are on the seconds shelf, for 40% less. The mark is always in the picture.</p><p><a class="button button-quiet" href="#main">${esc(scene.second)}</a></p></div></section>
<div class="wrap order"><section aria-labelledby="basket-title"><h2 id="basket-title">${esc(scene.table.title)}</h2>
<ul class="basket">${BASKET.map(([id, name, count, price]) => `<li>${photo(id, url, { alt: '' })}<span><strong>${name}</strong><br><span class="muted">${count} ${count === '1' ? 'piece' : 'pieces'}</span></span><span class="num">${price}</span></li>`).join('')}</ul>
<dl class="sum"><div><dt>Delivery</dt><dd>0 zł</dd></div><div><dt>To pay, with tax</dt><dd>260 zł</dd></div></dl>
<p class="muted">${esc(scene.cards.items[0][1])}. ${esc(scene.cards.items[1][2])}</p></section>
<section id="form" aria-labelledby="form-title"><h2 id="form-title">${esc(scene.form.title)}</h2>@form</section></div>`,
  css: ({ style }) => `.cover img { display: block; inline-size: 100%; block-size: clamp(16rem, 36vw, 34rem); object-fit: cover; object-position: 60% 62%; }
.cover-text { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: var(--space-4) var(--space-7); align-items: start; padding-block: var(--space-6) var(--space-8); }
.cover h1 { margin: 0; max-inline-size: 12ch; font-size: var(--text-display); line-height: 1; }
.cover .lead { margin: 0 0 var(--space-5); }
.shelf { padding-block-end: var(--space-8); }
.shelf h2, .order h2 { font-size: var(--text-2xl); margin: 0 0 var(--space-5); }
.shelf ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-6) var(--space-4); }
.shelf li { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 0 var(--space-3); align-content: start; }
.shelf a { grid-column: 1 / -1; color: var(--ink); text-decoration: none; }
.shelf img { display: block; inline-size: 100%; block-size: auto; aspect-ratio: 1; object-fit: cover; border-radius: ${style.shape.radius > 12 ? 'var(--control)' : 'var(--radius)'}; }
.shelf-name { display: block; margin-block-start: var(--space-3); font-weight: var(--weight-bold); }
.shelf a:hover .shelf-name { text-decoration: underline; text-underline-offset: 0.2em; }
.shelf-about { grid-row: 2; color: var(--muted); font-size: var(--text-sm); }
.shelf-price { grid-row: 2; grid-column: 2; font-variant-numeric: tabular-nums; }
.seconds { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); background: #22201f; color: #f4f1ee; }
.seconds img { display: block; inline-size: 100%; block-size: 100%; min-block-size: 26rem; object-fit: cover; }
.seconds > div { align-self: center; padding: var(--space-7) max(var(--gutter), (100vw - 76rem) / 2) var(--space-7) var(--space-7); }
.seconds h2 { font-size: var(--text-3xl); margin: 0 0 var(--space-4); color: inherit; text-wrap: balance; }
.seconds p { margin: 0 0 var(--space-5); max-inline-size: 44ch; }
.seconds .button { background: none; color: inherit; border-color: currentColor; }
.seconds .button:hover { background: #f4f1ee; color: #22201f; }
.seconds :focus-visible { outline-color: #f4f1ee; }
.order { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: var(--space-7) var(--space-8); padding-block: var(--space-8); align-items: start; }
.basket { list-style: none; margin: 0; padding: 0; }
.basket li { display: grid; grid-template-columns: 5rem minmax(0, 1fr) auto; gap: var(--space-4); align-items: center; padding-block: var(--space-3); border-block-end: 1px solid var(--line); }
.basket img { display: block; inline-size: 5rem; block-size: 5rem; object-fit: cover; border-radius: var(--control-small); }
.sum { margin: var(--space-4) 0; display: grid; gap: var(--space-2); }
.sum div { display: flex; justify-content: space-between; }
.sum dd { margin: 0; font-variant-numeric: tabular-nums; }
.sum div:last-child { font-weight: var(--weight-bold); font-size: var(--text-lg); }
@media (max-width: 860px) { .cover-text, .seconds, .order { grid-template-columns: minmax(0, 1fr); } .seconds img { min-block-size: 0; aspect-ratio: 4 / 3; } .seconds > div { padding: var(--space-6) var(--gutter); } .cover-text { padding-block: var(--space-5) var(--space-6); } }
@media (max-width: 640px) { .shelf ul { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-5) var(--space-3); } .shelf li { grid-template-columns: minmax(0, 1fr); } .shelf-price, .shelf-about { grid-column: 1; grid-row: auto; } }`
}

const TALKS = [
  ['10:00', 'Why chairs break', 'Lena Brzoza', 'Hall'],
  ['11:00', 'Bricks, by hand', 'Marek Pych', 'Yard'],
  ['12:00', 'Forty years of one bridge', 'Tomasz Gil', 'Hall'],
  ['13:00', 'Dinner at the long table', '', 'Tracks'],
  ['14:30', 'What the mender knows', 'Three repairers, one hour', 'Hall'],
  ['16:00', 'Paint that lasts', 'Ida Lem', 'Yard']
]

const SHOPS = [
  ['bicycle', 'True a wheel', 'Friday 14:00', '6 places left'],
  ['phone', 'Open a phone', 'Saturday 10:00', '2 places left'],
  ['plane', 'Sharpen a plane', 'Sunday 11:00', '11 places left']
]

const event = {
  photos: ['tools', ...SHOPS.map(([id]) => id)],
  html: ({ scene }, url) => `<section class="bill"><div class="wrap"><h1>${esc(scene.title)}</h1>
<div class="bill-more"><p class="lead">${esc(scene.lead)}</p><p class="actions"><a class="button" href="#form">${esc(scene.action)}</a> <a class="button button-quiet" href="#day">${esc(scene.second)}</a></p></div></div>
<div class="print">${photo('tools', url, { lazy: false })}</div></section>
<section class="wrap day" id="day" aria-labelledby="day-title"><div class="day-head"><h2 id="day-title">Friday 14 May</h2><ul><li><a href="#day" aria-current="true">Friday</a></li><li><a href="#day">Saturday</a></li><li><a href="#day">Sunday</a></li></ul></div>
<ol>${TALKS.map(([time, title, who, room]) => `<li><span class="day-time">${time}</span><h3>${title}</h3><span>${who}</span><span class="day-room">${room}</span></li>`).join('\n')}</ol></section>
<section class="wrap hands" aria-labelledby="hands-title"><h2 id="hands-title">${esc(scene.cards.title)}</h2>
<ul>${SHOPS.map(([id, title, time, left]) => `<li><div class="print">${photo(id, url)}</div><h3><a href="#main">${title}</a></h3><p>${time}<br>${left}</p></li>`).join('\n')}</ul></section>
<section class="gate" id="form" aria-labelledby="gate-title"><div class="wrap"><h2 id="gate-title">${esc(scene.table.title)}</h2>
<form novalidate><fieldset><legend class="visually-hidden">Which ticket?</legend>${scene.table.rows
    .map(
      ([name, what, price, after], i) =>
        `<label><input type="radio" name="ticket" value="${i}"${i ? '' : ' checked'}><span class="gate-name">${esc(name)}</span><span class="gate-what">${esc(what)}</span><span class="gate-price">${esc(price)}</span><span class="gate-after">${price === after ? 'the same price in May' : `${esc(after)} after 31 March`}</span></label>`
    )
    .join('\n')}</fieldset>
<p class="gate-go"><button type="submit" class="button">${esc(scene.form.submit)}</button><span>${esc(scene.form.note)}</span></p></form></div></section>`,
  css: ({ hex, palette }) => `.bill .wrap { padding-block: var(--space-6) var(--space-6); }
.bill h1 { margin: 0; font-size: clamp(3.25rem, 11.5vw, 10rem); line-height: 0.92; }
.bill-more { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: var(--space-4) var(--space-7); align-items: end; margin-block-start: var(--space-6); }
.bill .lead { margin: 0; max-inline-size: 40ch; }
.bill .actions { margin: 0; }
.print { background: ${palette.page === 'coloured' ? hex.light.paper : hex.light.soft}; overflow: hidden; }
.print img { display: block; inline-size: 100%; block-size: 100%; object-fit: cover; mix-blend-mode: multiply; }
.bill .print img { block-size: clamp(16rem, 42vw, 40rem); object-position: 50% 60%; }
.day { padding-block: var(--space-8) var(--space-7); }
.day-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: var(--space-3) var(--space-6); margin-block-end: var(--space-5); }
.day h2, .hands h2, .gate h2 { font-size: var(--text-3xl); margin: 0; }
.day ul, .day ol, .hands ul { list-style: none; margin: 0; padding: 0; }
.day ul { display: flex; gap: var(--space-5); }
.day ul a { display: flex; align-items: center; min-block-size: var(--target); color: inherit; text-decoration: none; }
.day ul a:hover, .day ul a[aria-current] { text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 0.35em; }
.day ol li { display: grid; grid-template-columns: 6.5rem minmax(0, 1.5fr) minmax(0, 1fr) 5rem; gap: var(--space-4); align-items: baseline; padding-block: var(--space-4); border-block-start: var(--border-strong) solid var(--ink); }
.day ol li:last-child { border-block-end: var(--border-strong) solid var(--ink); }
.day h3 { margin: 0; font-size: var(--text-xl); line-height: 1.15; }
.day-time { font-size: var(--text-xl); font-variant-numeric: tabular-nums; }
.day-room { text-align: end; }
.hands { padding-block: 0 var(--space-8); }
.hands ul { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-5); margin-block-start: var(--space-5); }
.hands .print { aspect-ratio: 4 / 5; border-radius: var(--radius); }
.hands h3 { margin: var(--space-4) 0 var(--space-1); font-size: var(--text-xl); line-height: 1.15; }
.hands h3 a { color: inherit; text-decoration: none; }
.hands h3 a:hover { text-decoration: underline; }
.hands p { margin: 0; }
.gate { --gate: #15140f; --gate-text: ${palette.page === 'coloured' ? hex.light.paper : '#fff'}; background: var(--gate); color: var(--gate-text); padding-block: var(--space-8); }
.gate h2 { color: inherit; margin-block-end: var(--space-5); }
.gate fieldset { border: 0; margin: 0; padding: 0; }
.gate label { display: grid; grid-template-columns: 2rem minmax(0, 1fr) minmax(0, 1.4fr) 15rem; gap: 0 var(--space-4); align-items: center; padding-block: var(--space-4); border-block-start: 1px solid color-mix(in srgb, currentColor 45%, transparent); cursor: pointer; }
.gate input { inline-size: 1.5rem; block-size: 1.5rem; margin: 0; accent-color: var(--gate-text); grid-row: span 2; }
.gate-name { font: var(--weight-heading) var(--text-xl)/1.15 var(--font-heading); grid-row: span 2; }
.gate-what { grid-row: span 2; }
.gate-price { font: var(--weight-heading) var(--text-3xl)/1 var(--font-heading); text-align: end; }
.gate-after { text-align: end; font-size: var(--text-sm); }
.gate-go { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-3) var(--space-5); margin: var(--space-5) 0 0; }
.gate .button { background: var(--gate-text); color: var(--gate); border-color: var(--gate-text); box-shadow: none; }
.gate :focus-visible { outline-color: var(--gate-text); }
.gate + *, .foot { border-block-start: 1px solid color-mix(in srgb, currentColor 30%, transparent); }
@media (max-width: 860px) { .bill-more { grid-template-columns: minmax(0, 1fr); } .day ol li { grid-template-columns: 4.5rem minmax(0, 1fr); gap: 0 var(--space-3); } .day ol li > span:nth-of-type(n + 2) { grid-column: 2; text-align: start; } .gate label { grid-template-columns: 2rem minmax(0, 1fr) auto; gap: var(--space-1) var(--space-3); } .gate input { grid-area: 1 / 1; } .gate-name { grid-area: 1 / 2; } .gate-price { grid-area: 1 / 3; font-size: var(--text-2xl); } .gate-what { grid-area: 2 / 2 / auto / span 2; } .gate-after { grid-area: 3 / 2 / auto / span 2; text-align: start; } }
@media (max-width: 640px) { .hands ul { grid-template-columns: minmax(0, 1fr); } .hands .print { aspect-ratio: 4 / 3; } }`
}

export const PAGES = { shop, event, ...COVERS }
