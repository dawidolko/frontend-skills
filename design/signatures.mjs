/*
 * The one block that makes a product recognisable: free times for a clinic, a shelf for a shop, a trace for a developer
 * tool. Each is real markup (radio buttons, tables, lists, a named SVG), so the preview can be used with a keyboard and
 * read aloud, and each brings only the CSS it needs. Colours, sizes and fonts come from the tokens.
 * SIGNATURES: id to { html, css }.
 */
import { attr, esc } from './text.mjs'

const range = (n) => Array.from({ length: n }, (_, i) => i)

const slots = () => {
  const days = [
    ['Mon', '11 Jan', ['8:20', '11:00', '', '15:40']],
    ['Tue', '12 Jan', ['9:40', '10:20', '13:00', '16:20']],
    ['Wed', '13 Jan', ['', '10:40', '12:20', '']],
    ['Thu', '14 Jan', ['8:00', '', '14:20', '17:00']],
    ['Fri', '15 Jan', ['', '', '13:40', '15:00']]
  ]
  return `<form class="slots">
<p class="slots-next"><strong>First free: Tuesday 12 January, 9:40</strong><br>Anna Wolska, family doctor, room 4</p>
<fieldset><legend>Free times this week</legend>
<div class="slots-week">
${days
  .map(
    ([day, date, times], d) => `<div class="slots-day" role="group" aria-label="${attr(`${day} ${date}`)}"><p><strong>${day}</strong> ${date}</p>
${times.map((t, i) => (t ? `<label><input type="radio" name="slot" value="${d}-${t}"${d === 1 && i === 0 ? ' checked' : ''}><span>${t}</span></label>` : '<span class="slots-gone" aria-hidden="true"></span>')).join('\n')}</div>`
  )
  .join('\n')}
</div></fieldset></form>`
}

const GOODS = {
  bowl: '<path d="M22 58h76c0 24-15 38-38 38S22 82 22 58Z" fill="var(--data-1)"/><path d="M22 58h76l-3 9H25Z" fill="var(--ink)" opacity=".18"/><path d="M48 96h24v5H48Z" fill="var(--data-1)"/>',
  stool:
    '<path d="M24 36h72v10H24Z" fill="var(--data-2)"/><path d="m32 46-8 56h7l9-56Zm56 0 8 56h-7l-9-56Z" fill="var(--data-2)"/><path d="M33 76h54v5H33Z" fill="var(--ink)" opacity=".35"/>',
  lamp: '<path d="M44 20h32l16 34H28Z" fill="var(--data-3)"/><path d="M57 54h6v42h-6Z" fill="var(--ink)"/><path d="M40 96h40v6H40Z" fill="var(--ink)"/>',
  jug: '<path d="M44 26h30l-4 16c14 8 18 20 18 32 0 18-11 28-28 28S32 92 32 74c0-13 5-24 16-32Z" fill="var(--data-4)"/><path d="M82 52c18-2 20 26 4 30" fill="none" stroke="var(--data-4)" stroke-width="6"/>',
  board:
    '<path d="M46 16h28v22h12v66H34V38h12Z" fill="var(--data-2)"/><circle cx="60" cy="27" r="4" fill="var(--surface)"/><path d="M42 48h36M42 62h36M42 78h36" stroke="var(--ink)" stroke-width="1.5" opacity=".3"/>',
  vase: '<path d="M50 18h20v14c0 10 18 18 18 40 0 18-10 30-28 30S32 90 32 72c0-22 18-30 18-40Z" fill="var(--data-5)"/><path d="M34 62h52M33 72h54" stroke="var(--surface)" stroke-width="3"/>'
}

const shelf = () => {
  const goods = [
    ['bowl', 'Bowl, 14 cm', 'Grey glaze, for soup', '59 zł', 'three left'],
    ['stool', 'Stool', 'Oak, 46 cm, takes 140 kg', '340 zł', ''],
    ['lamp', 'Table lamp', 'Linen shade, E27', '280 zł', ''],
    ['jug', 'Jug, 1.2 l', 'Pours without a drip', '96 zł', 'new'],
    ['board', 'Bread board', 'Ash, oiled with linseed', '78 zł', ''],
    ['vase', 'Vase, 22 cm', 'Seconds: a mark on the rim', '64 zł', '−40%']
  ]
  return `<ul class="shelf">
${goods.map(([art, name, about, price, note]) => `<li><a href="#main"><span class="shelf-art"><svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">${GOODS[art]}</svg>${note ? `<span class="tag tag-spark">${note}</span>` : ''}</span><span class="shelf-line"><strong>${name}</strong><span>${price}</span></span></a><span class="shelf-about">${about}</span></li>`).join('\n')}
</ul>`
}

const chart = (values, w, hgt, low, high) => {
  const x = (i) => Number(((i / (values.length - 1)) * w).toFixed(1))
  const y = (v) => Number((hgt - ((v - low) / (high - low)) * hgt).toFixed(1))
  return { line: values.map((v, i) => `${i ? 'L' : 'M'}${x(i)} ${y(v)}`).join(''), x, y }
}

const trend = () => {
  const now = [91, 100, 97, 106, 113, 80, 75, 104, 110, 117, 108, 121, 88, 79, 112, 119, 126, 115, 129, 94, 82, 117, 125, 134, 106, 112, 92, 87]
  const was = [90, 96, 98, 102, 107, 82, 73, 100, 104, 109, 108, 113, 85, 78, 106, 110, 116, 111, 120, 89, 81, 108, 114, 120, 112, 121, 91, 83]
  const [a, b] = [chart(now, 620, 180, 40, 140), chart(was, 620, 180, 40, 140)]
  return `<div class="trend">
<div class="trend-now"><p class="label">Orders</p><p class="figure">2,939</p><p><strong>+4%</strong> against the same days of December (2,827). Warszawa and Rzeszów grew, Gdańsk fell.</p>
<ul class="bars" aria-label="Change by shop">
${[
  ['Rzeszów', 60, '+60'],
  ['Warszawa', 89, '+89'],
  ['Kraków', 26, '+26'],
  ['Gdańsk', 63, '−63']
]
  .map(
    ([n, v, t]) => `<li><span>${n}</span><span class="bar${t[0] === '−' ? ' bar-minus' : ''}" style="--size:${v}%"></span><span class="num">${t}</span></li>`
  )
  .join('\n')}
</ul></div>
<figure><figcaption>Orders per day, January 2027 <span class="muted">and December, thin line</span></figcaption>
<svg viewBox="-34 -8 740 222" role="img" aria-label="Line chart. Orders per day rose from 91 on 1 January to 134 on 24 January and fell to 87 on 28 January. December stayed below on most days.">
${[60, 90, 120].map((v) => `<path d="M0 ${a.y(v)}H620" stroke="var(--line)"/><text x="-8" y="${a.y(v) + 4}" text-anchor="end">${v}</text>`).join('')}
<path d="${b.line}" fill="none" stroke="var(--edge)" stroke-width="1.5"/>
<path d="${a.line}" fill="none" stroke="var(--data-1)" stroke-width="3" stroke-linejoin="round"/>
<circle cx="620" cy="${a.y(87)}" r="5" fill="var(--data-1)"/><text x="630" y="${a.y(87) + 5}" class="strong">87 today</text>
<path d="M${a.x(24)} 0V180" stroke="var(--spark)" stroke-width="2" stroke-dasharray="4 4"/><text x="${a.x(24) - 6}" y="4" text-anchor="end">Gdańsk stops sending</text>
${[1, 7, 14, 21, 28].map((d) => `<text x="${a.x(d - 1)}" y="204" text-anchor="middle">${d}</text>`).join('')}
</svg></figure></div>`
}

const code = () => `<div class="code-pair">
<div class="code"><p class="label">1. Ask for a label</p>
<pre tabindex="0"><code><span class="c-name">curl</span> https://api.example.com/labels \\
  -H <span class="c-text">"Key: $PACZKA_KEY"</span> \\
  -d <span class="c-text">'{
    "to": "Ola Nowak, Polna 3, 35-001 Rzeszów",
    "weight": 1200
  }'</span></code></pre></div>
<div class="code"><p class="label">2. You get</p>
<pre tabindex="0"><code>{
  <span class="c-name">"parcel"</span>: <span class="c-text">"PL-4471-0092"</span>,
  <span class="c-name">"label"</span>: <span class="c-text">"https://api.example.com/l/92.pdf"</span>,
  <span class="c-name">"arrives"</span>: <span class="c-text">"2027-01-15"</span>
}</code></pre></div></div>`

const roster = () => {
  const people = [
    ['Kasia', ['7–15', '7–15', '', 'ill', '', '9–17', '']],
    ['Olek', ['', '12–20', '12–20', '7–15', '12–20', '', '']],
    ['Maja', ['12–20', '', '7–15', '12–20', 'off', 'off', '']],
    ['Witek', ['', '', '', '', '7–15', '12–20', '9–17']]
  ]
  const days = ['Mon 11', 'Tue 12', 'Wed 13', 'Thu 14', 'Fri 15', 'Sat 16', 'Sun 17']
  return `<div class="scroll" tabindex="0" role="region" aria-label="Example rota"><table class="roster"><caption>Kawa na Rynku, week 2 <span class="tag tag-spark">1 place to fill</span></caption>
<thead><tr><th scope="col">Who</th>${days.map((d) => `<th scope="col">${d}</th>`).join('')}<th scope="col">Hours</th></tr></thead><tbody>
${people.map(([name, week]) => `<tr><th scope="row">${name}</th>${week.map((s) => `<td>${/^\d/.test(s) ? `<span class="shift${s.startsWith('12') ? ' shift-late' : ''}">${s}</span>` : s ? `<span class="shift shift-${s}">${s === 'ill' ? 'ill' : 'asked off'}</span>` : '<span class="muted" aria-hidden="true">·</span>'}</td>`).join('')}<td class="num">${week.filter((s) => /^\d/.test(s)).length * 8}</td></tr>`).join('\n')}
<tr class="roster-gap"><th scope="row">Free</th><td colspan="3"></td><td></td><td><span class="shift shift-open">9–17, who?</span></td><td></td><td></td><td></td></tr>
</tbody></table></div>`
}

const month = () => {
  const taken = new Set([1, 2, 3, 8, 9, 21, 22, 23, 24, 29, 30])
  const cells = [...Array(5).fill(0), ...range(31).map((d) => d + 1)]
  return `<div class="stay">
<fieldset class="month"><legend>May 2027, free nights</legend>
<div class="month-grid"><span aria-hidden="true">Mo</span><span aria-hidden="true">Tu</span><span aria-hidden="true">We</span><span aria-hidden="true">Th</span><span aria-hidden="true">Fr</span><span aria-hidden="true">Sa</span><span aria-hidden="true">Su</span>
${cells
  .map((d) => {
    if (!d) return '<span></span>'
    const on = d >= 14 && d <= 18
    return `<button type="button"${taken.has(d) ? ' disabled' : ''}${on ? ' aria-pressed="true"' : ''} aria-label="${d} May${taken.has(d) ? ', taken' : ''}">${d}</button>`
  })
  .join('')}
</div></fieldset>
<dl class="sum"><div><dt>Fri 14 to Tue 18 May</dt><dd>4 nights</dd></div><div><dt>By the willow, for two</dt><dd>340 zł × 4</dd></div><div><dt>Wood, linen, cleaning</dt><dd>0 zł</dd></div><div class="sum-total"><dt>Together</dt><dd>1,360 zł</dd></div></dl></div>`
}

const front = () => {
  const level = chart([246, 248, 251, 260, 271, 280, 286, 285], 520, 120, 240, 290)
  return `<div class="front">
<figure class="front-figure"><svg viewBox="-6 -22 640 176" role="img" aria-label="Water level at Przemyśl from 18:00 to 8:00: 246 cm at first, 286 cm at 6:00.">
<path d="${level.line}L520 150L0 150Z" fill="var(--soft)"/><path d="${level.line}" fill="none" stroke="var(--data-1)" stroke-width="4"/>
<text x="0" y="${level.y(246) - 14}">246 cm at 18:00</text><circle cx="${level.x(6)}" cy="${level.y(286)}" r="6" fill="var(--spark)"/><text x="${level.x(6) + 14}" y="${level.y(286) - 6}" class="strong">286 cm at 6:00</text></svg>
<figcaption>The gauge at Przemyśl, night from Monday to Tuesday. The warning starts at 380 cm.</figcaption></figure>
<div class="front-text"><p>At four in the morning the water stood one hand under the bridge in Bolestraszyce. Zofia Dec, who has kept the pump house for thirty years, saw it because the dog would not sleep.</p><p>“The machine knew,” she says. “It wrote to a desk where nobody sits.” The office moved in April. The address in the system did not.</p></div></div>`
}

const queue = () => {
  const items = [
    ['Lamp flickers after an hour', 'Ewa Nowak', 'yesterday 8:12', 'wait'],
    ['Invoice for a new company', 'Hotel Orzeł', '9:40', ''],
    ['Can I change the address?', 'Adam Lis', '11:05', ''],
    ['Two bowls arrived broken', 'Szkoła nr 5', '13:31', '']
  ]
  return `<div class="queue"><ul class="queue-list">
${items.map(([t, who, when, late], i) => `<li><a href="#main"${i === 0 ? ' aria-current="true"' : ''}><strong>${t}</strong><span>${who}</span><span class="${late ? 'state state-wait' : 'muted'}">${late ? 'Late, ' : ''}${when}</span></a></li>`).join('\n')}
</ul><article class="queue-item"><h2>Lamp flickers after an hour</h2><dl class="facts"><div><dt>From</dt><dd>Ewa Nowak, order 4702</dd></div><div><dt>Bought</dt><dd>12 December, 280 zł</dd></div><div><dt>Under warranty</dt><dd>until December 2028</dd></div></dl>
<blockquote><p>It starts after about an hour. I tried another bulb and another room. Can I bring it to you on Saturday?</p></blockquote>
<p class="actions"><button type="button" class="button">Answer</button> <button type="button" class="button button-quiet">Book a repair</button> <button type="button" class="button button-quiet">Give to somebody</button></p></article></div>`
}

const index = () => {
  const work = [
    ['2026', 'Signs for the bus station', 'Rzeszów', 'signs, map'],
    ['2025', 'Forty walks around the reservoir', 'Solina', 'book, 192 pages'],
    ['2025', 'Numbers for a hospital', 'Krosno', 'signs'],
    ['2024', 'A map without roads', 'own work', 'print, 70 × 100 cm'],
    ['2023', 'Library card', 'Łańcut', 'system'],
    ['2021', 'Labels for a mill', 'Dynów', 'packaging']
  ]
  return `<ol class="works">
${work.map(([y, t, where, what]) => `<li><a href="#main"><span class="num">${y}</span><strong>${t}</strong><span>${where}</span><span class="muted">${what}</span></a></li>`).join('\n')}
</ol>`
}

const menu = () => {
  const parts = [
    [
      'To begin',
      [
        ['Sour rye soup with egg', '1, 3', '24'],
        ['Beetroot baked in salt, goat cheese', '7', '29'],
        ['Bread from our oven, butter', '1, 7', '12']
      ]
    ],
    [
      'Then',
      [
        ['Dumplings with buckwheat and mint', '1, 7', '38'],
        ['Trout from Zwierzyń, potatoes, dill', '4, 7', '62'],
        ['Cabbage roasted for four hours', '', '41'],
        ['Duck leg, red cabbage, pear', '', '68']
      ]
    ],
    [
      'After',
      [
        ['Cheesecake without crust', '3, 7', '22'],
        ['Plums, brown butter, oats', '1, 7', '21']
      ]
    ]
  ]
  return `<div class="menu">${parts
    .map(
      ([title, dishes]) =>
        `<section><h2>${title}</h2><ul>${dishes.map(([dish, a, price]) => `<li><span>${dish}${a ? ` <small><span class="visually-hidden">Allergens </span>${a}</small>` : ''}</span><i aria-hidden="true"></i><span class="num">${price} zł</span></li>`).join('')}</ul></section>`
    )
    .join('')}
<p class="menu-key">Allergens: 1 gluten, 3 egg, 4 fish, 7 milk.</p></div>`
}

const lesson = () => {
  const bar = (parts, label) =>
    `<svg viewBox="0 0 240 44" role="img" aria-label="${label}">${range(parts)
      .map(
        (i) =>
          `<rect x="${(240 / parts) * i + 2}" y="2" width="${240 / parts - 4}" height="40" rx="4" fill="var(--${i ? 'sunken' : 'spark'})" stroke="var(--edge)"/>`
      )
      .join('')}</svg>`
  return `<div class="lesson"><ol class="path" aria-label="Lessons">${range(9)
    .map(
      (i) =>
        `<li${i === 4 ? ' aria-current="step"' : ''} class="${i < 4 ? 'path-done' : ''}"><span class="visually-hidden">Lesson </span>${i + 1}<span class="visually-hidden">${i < 4 ? ', done' : i === 4 ? ', now' : ''}</span></li>`
    )
    .join('')}</ol>
<fieldset><legend>Zosia ate one third of a bar of chocolate. Kuba ate one quarter of the same bar. Who ate more?</legend>
<div class="lesson-bars"><p>${bar(3, 'A bar in three parts, one coloured')}one third</p><p>${bar(4, 'A bar in four parts, one coloured')}one quarter</p></div>
<div class="answers"><label><input type="radio" name="answer"><span>Kuba, because 4 is more than 3</span></label><label><input type="radio" name="answer" checked><span>Zosia</span></label><label><input type="radio" name="answer"><span>Both the same</span></label></div></fieldset>
<p class="lesson-hint"><strong>A hint:</strong> would you rather share it with two friends or with three?</p></div>`
}

const account = () => {
  const days = [
    [
      'Today',
      [
        ['Bakery Żarno', 'Food', '−18.40'],
        ['Ola Nowak, for the tickets', 'From a friend', '+120.00']
      ]
    ],
    [
      'Tuesday 12 January',
      [
        ['Bus, monthly', 'Transport', '−94.00'],
        ['Pharmacy on Polna', 'Health', '−36.15'],
        ['Salary', 'Pracownia Ruda', '+5,120.00']
      ]
    ]
  ]
  const spent = [
    ['Home', 1800, 46],
    ['Food', 1120, 29],
    ['Transport', 410, 11],
    ['Other', 545, 14]
  ]
  return `<div class="account"><div>${days.map(([day, rows]) => `<h2 class="label">${day}</h2><ul class="moves">${rows.map(([what, kind, sum]) => `<li><span><strong>${what}</strong><br><span class="muted">${kind}</span></span><span class="num">${sum} zł</span></li>`).join('')}</ul>`).join('')}</div>
<figure><figcaption>Spent in December: 3,875 zł</figcaption><div class="share" aria-hidden="true">${spent.map(([, , p], i) => `<span style="--size:${p};--tone:var(--data-${i + 1})"></span>`).join('')}</div>
<ul class="share-key">${spent.map(([n, v, p], i) => `<li><span class="key" style="--tone:var(--data-${i + 1})"></span>${n}<span class="num">${v.toLocaleString('en')} zł, ${p}%</span></li>`).join('')}</ul></figure></div>`
}

const give = () => {
  const sums = [
    ['20 zł', 'one dog, one warm day'],
    ['50 zł', 'the whole shelter for four hours'],
    ['120 zł', 'a day with the vet']
  ]
  return `<div class="give"><div class="give-goal"><p class="figure">21,400 zł</p><p>of 32,000 zł for the boiler. 10,600 zł to go.</p><progress max="32000" value="21400" aria-label="Collected for the boiler">67%</progress><p class="muted">Counted on 14 January at 12:00.</p></div>
<fieldset><legend>I give, once</legend>${sums.map(([s, what], i) => `<label class="choice"><input type="radio" name="sum"${i === 1 ? ' checked' : ''}><span><strong>${s}</strong> ${what}</span></label>`).join('')}<label class="choice"><input type="radio" name="sum"><span><strong>Another sum</strong></span></label></fieldset></div>`
}

const programme = () => {
  const talks = [
    ['Hall', 1, 1, 2, 'Why chairs break', 'Lena Brzoza', ''],
    ['Hall', 1, 3, 2, 'Forty years of one bridge', 'Tomasz Gil', 'on'],
    ['Hall', 1, 5, 2, 'What the mender knows', 'Panel', ''],
    ['Tracks', 2, 1, 3, 'Repair a coat', 'Workshop, full', 'full'],
    ['Tracks', 2, 4, 3, 'Mend a radio', 'Workshop, 6 places', ''],
    ['Yard', 3, 2, 2, 'Bricks, by hand', 'Marek Pych', ''],
    ['Yard', 3, 4, 1, 'Coffee', '', 'break'],
    ['Yard', 3, 5, 2, 'Paint that lasts', 'Ida Lem', '']
  ]
  const hours = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00']
  return `<div class="scroll" tabindex="0" role="region" aria-label="Programme for Friday"><div class="programme"><h2>Friday 14 May</h2>
<div class="programme-grid"><p class="room" style="--col:1">Hall</p><p class="room" style="--col:2">Tracks</p><p class="room" style="--col:3">Yard</p>
${hours.map((t, i) => `<p class="hour num" style="--row:${i + 1}">${t}</p>`).join('')}
${talks.map(([room, col, row, len, title, who, kind]) => `<article class="talk${kind ? ` talk-${kind}` : ''}" style="--col:${col};--row:${row};--len:${len}"><h3>${title}</h3><p>${who}${kind === 'on' ? ' <strong>On now</strong>' : ''}<span class="visually-hidden">, ${room}, ${hours[row - 1]}</span></p></article>`).join('\n')}
</div></div></div>`
}

const service =
  () => `<div class="service"><section><h2>You can use it if</h2><ul class="ticks"><li>you are registered in the town</li><li>the car is yours, or you have a paper that you may use it</li><li>you have no unpaid parking fines</li></ul></section>
<section><h2>Have at hand</h2><ul class="ticks"><li>number of the registration document</li><li>a bank card, or 60 zł in cash at the office</li></ul></section>
<dl class="facts"><div><dt>Takes</dt><dd>about 8 minutes</dd></div><div><dt>You get the card</dt><dd>within 7 days, by post</dd></div><div><dt>Changed</dt><dd>4 January 2027: zone C added</dd></div></dl></div>`

const board = () => {
  const rows = [
    ['14:10', 'R-118', 'Lublin', '3', 'Late, 14:50', 'bad'],
    ['14:15', 'R-121', 'Kraków', '1', 'Loading', 'now'],
    ['14:30', 'R-104', 'Mielec, Tarnów', '5', 'Ready', 'ok'],
    ['14:45', 'R-125', 'Warszawa', '2', 'Loading', 'now'],
    ['15:20', 'R-119', 'Košice', '4', 'Waits for papers', 'wait'],
    ['15:30', 'R-130', 'Kielce', '1', 'No driver', 'bad']
  ]
  return `<div class="scroll" tabindex="0" role="region" aria-label="Departures"><table class="board"><caption class="visually-hidden">Departures after 14:05</caption><thead><tr><th scope="col">Time</th><th scope="col">Route</th><th scope="col">To</th><th scope="col" class="num">Dock</th><th scope="col">State</th></tr></thead><tbody>
${rows.map(([t, r, to, dock, state, kind]) => `<tr><td class="board-time">${t}</td><td>${r}</td><td><strong>${to}</strong></td><td class="num">${dock}</td><td><span class="state state-${kind}">${state}</span></td></tr>`).join('\n')}
</tbody></table></div>`
}

const trace = () => {
  const spans = [
    ['gateway', 0, 1240, 'POST /orders', 0],
    ['orders', 38, 1190, 'create order', 1],
    ['stock', 52, 18, 'check 3 things', 2],
    ['orders-db', 84, 1012, 'SELECT … FROM prices', 2],
    ['mail', 1110, 96, 'queue receipt', 2]
  ]
  return `<div class="trace"><pre tabindex="0"><code><span class="muted">$</span> <span class="c-name">sonda</span> record --for 30s
<span class="muted">212 requests, slowest 1,240 ms</span></code></pre>
<table><caption>POST /orders, 1,240 ms</caption><thead class="visually-hidden"><tr><th scope="col">Service</th><th scope="col">When</th><th scope="col">Length</th></tr></thead><tbody>
${spans.map(([who, from, len, what, deep]) => `<tr${len === 1012 ? ' class="trace-slow"' : ''}><th scope="row" style="--deep:${deep}">${who}</th><td><span class="span" style="--from:${((from / 1240) * 100).toFixed(1)}%;--size:${((len / 1240) * 100).toFixed(1)}%"></span><span class="span-what">${esc(what)}</span></td><td class="num">${len.toLocaleString('en')} ms</td></tr>`).join('\n')}
</tbody></table><p class="trace-why"><strong>82% of the time is one query.</strong> prices has no index on product_id.</p></div>`
}

const plan =
  () => `<div class="plan"><figure><svg viewBox="0 0 536 366" role="img" aria-label="Floor plan. Hall in the middle; living room 24 square metres to the left, bedroom 14 to the right, kitchen 11 and bathroom 5 at the back.">
<g fill="var(--surface)" stroke="var(--ink)" stroke-width="6"><path d="M40 40H480V320H40Z"/></g>
<g fill="none" stroke="var(--ink)" stroke-width="4"><path d="M250 40V150M250 200V320M250 150H40M370 40V150H330M290 150H250M250 200H300M345 200H480M370 150H480"/></g>
<g fill="none" stroke="var(--accent-ink)" stroke-width="2"><path d="M300 200a45 45 0 0 1 45 45M330 150a40 40 0 0 0-40-40M250 200a50 50 0 0 0-50-50"/></g>
<g stroke="var(--spark)" stroke-width="7"><path d="M90 320h100M330 320h90M100 40h80M290 40h50"/></g>
<g class="plan-names"><text x="145" y="225">Living room</text><text x="145" y="247" class="num">24 m²</text><text x="145" y="90">Kitchen</text><text x="145" y="112" class="num">11 m²</text><text x="365" y="268">Bedroom</text><text x="365" y="290" class="num">14 m²</text><text x="425" y="90">Bath</text><text x="425" y="112" class="num">5 m²</text><text x="310" y="180">Hall 4 m²</text></g>
<g stroke="var(--muted)" fill="none"><path d="M40 344H480M40 338v12M480 338v12M504 40V320M498 40h12M498 320h12"/></g><g class="plan-size num"><text x="260" y="358">10.4 m</text><text x="504" y="30">5.6 m</text></g></svg></figure>
<dl class="facts"><div><dt>Area</dt><dd>58 m²</dd></div><div><dt>Floor</dt><dd>3 of 3, with a lift</dd></div><div><dt>Windows</dt><dd>north, to the yard</dd></div><div><dt>Energy class</dt><dd>C, new windows in 2021</dd></div><div><dt>Pets</dt><dd>yes</dd></div><div><dt>Rent</dt><dd>2,600 zł a month</dd></div></dl></div>`

const week = () => {
  const days = [
    ['Mon', 0, 0, 'rest'],
    ['Tue', 6, 6.2, 'done'],
    ['Wed', 0, 0, 'rest'],
    ['Thu', 8, 0, 'today'],
    ['Fri', 0, 0, 'rest'],
    ['Sat', 5, 0, 'hills'],
    ['Sun', 14, 0, 'long, slow']
  ]
  return `<div class="week"><ol>${days.map(([d, planned, done, note]) => `<li${note === 'today' ? ' aria-current="date"' : ''}><span class="week-bar" style="--plan:${planned};--done:${done}"></span><strong>${d}</strong><span class="num">${planned ? `${planned} km` : '–'}</span><span class="muted">${note}</span></li>`).join('')}</ol>
<dl class="week-sum"><div><dt>This week</dt><dd class="figure">6.2 <small>of 33 km</small></dd></div><div><dt>Last week</dt><dd class="figure">31 <small>km</small></dd></div><div><dt>Half marathon</dt><dd class="figure">87 <small>days</small></dd></div></dl></div>`
}

const episodes = () => {
  const list = [
    ['The lift that knows everybody', '10 Jan', '28 min', 'Now with a transcript'],
    ['A field with a runway', '3 Jan', '31 min', 'Gliders above Bezmiechowa'],
    ['Who feeds the cats of block 9', '27 Dec', '24 min', ''],
    ['The last film in Kino Bajka', '20 Dec', '36 min', '']
  ]
  const wave = range(64).map((i) => 6 + Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.31 + 1)) * 34)
  return `<div class="listen"><div class="player"><button type="button" class="play" aria-label="Play The lift that knows everybody"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 4v16l13-8Z" fill="currentColor"/></svg></button>
<svg class="wave" viewBox="0 0 512 84" aria-hidden="true" focusable="false">${wave.map((v, i) => `<rect x="${i * 8}" y="${(42 - v).toFixed(1)}" width="5" height="${(v * 2).toFixed(1)}" rx="2" fill="var(--${i < 19 ? 'spark' : 'band-muted'})"/>`).join('')}</svg><p class="num">8:14 <span>of 28:02</span></p></div>
<ol class="tracks">${list.map(([t, date, len, note], i) => `<li${i === 0 ? ' aria-current="true"' : ''}><a href="#main"><strong>${t}</strong>${note ? `<span class="muted">${note}</span>` : ''}</a><span class="num">${date}</span><span class="num">${len}</span></li>`).join('')}</ol></div>`
}

const FIELDSET = 'fieldset{border:0;margin:0;padding:0;min-inline-size:0}legend{font-weight:600;padding:0;margin-block-end:var(--space-3)}'
const CODE =
  '.code pre,.trace pre{background:var(--sunken);border:1px solid var(--line);border-radius:var(--radius);padding:var(--space-4);margin:0;overflow-x:auto;font-size:var(--text-sm);line-height:1.6}.c-name{color:var(--accent-ink);font-weight:600}.c-text{color:var(--success)}'

export const SIGNATURES = {
  slots: {
    html: slots(),
    css: `${FIELDSET}
.slots{background:var(--surface);border:var(--border) solid var(--line);border-radius:var(--radius);padding:var(--space-5)}
.slots-next{margin:0 0 var(--space-4);padding-block-end:var(--space-4);border-block-end:1px solid var(--line)}
.slots-week{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:var(--space-2)}
.slots-day{display:grid;gap:var(--space-2);align-content:start}
.slots-day p{margin:0;font-size:var(--text-sm);line-height:1.3}
.slots-day strong{display:block}
.slots label span,.slots-gone{display:grid;place-items:center;min-block-size:var(--target);border-radius:var(--control);font-weight:600;font-variant-numeric:tabular-nums}
.slots label span{border:1px solid var(--edge);background:var(--paper);cursor:pointer}
.slots label span:hover{background:var(--soft);color:var(--on-soft)}
.slots-gone{background:var(--sunken)}
.slots input{position:absolute;opacity:0}
.slots label{position:relative}
.slots input:checked+span{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}
.slots input:focus-visible+span{outline:3px solid var(--focus);outline-offset:2px}
@media (max-width:480px){.slots{padding:var(--space-4)}.slots-week{gap:var(--space-1)}.slots-day{font-size:var(--text-sm)}}`
  },
  shelf: {
    html: shelf(),
    css: `.shelf{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,17.5rem),1fr));gap:var(--space-6) var(--space-5)}
@media (min-width:70rem){.shelf{grid-template-columns:repeat(3,minmax(0,1fr))}}
.shelf a{color:var(--ink);text-decoration:none;display:block}
.shelf-art{display:grid;place-items:center;position:relative;background:var(--soft);border-radius:var(--radius);aspect-ratio:4/3;overflow:hidden}
.shelf li:nth-child(3n+2) .shelf-art{background:var(--sunken)}
.shelf-art svg{inline-size:52%}
.shelf-art .tag{position:absolute;inset-block-end:var(--space-3);inset-inline-start:var(--space-3)}
.shelf-line{display:flex;justify-content:space-between;gap:var(--space-3);margin-block-start:var(--space-3)}
.shelf a:hover strong{text-decoration:underline;text-underline-offset:.2em}
.shelf-about{color:var(--muted);font-size:var(--text-sm)}`
  },
  trend: {
    html: trend(),
    css: `.trend{display:grid;grid-template-columns:minmax(15rem,1fr) minmax(0,2.4fr);gap:var(--space-6);align-items:end}
.trend figure{margin:0}
.trend figcaption{font-weight:600;margin-block-end:var(--space-3)}
.trend svg{inline-size:100%;block-size:auto;overflow:visible}
.trend text{font-size:0.75rem;fill:var(--muted);font-family:var(--font-body)}
.trend .strong{fill:var(--ink);font-weight:700}
.bars{list-style:none;margin:var(--space-4) 0 0;padding:0;display:grid;gap:var(--space-2);font-size:var(--text-sm)}
.bars li{display:grid;grid-template-columns:5.5rem 1fr 3rem;gap:var(--space-3);align-items:center}
.bars .num{text-align:end}
.bar{block-size:.75rem;inline-size:var(--size);background:var(--data-1)}
.bar-minus{background:repeating-linear-gradient(135deg,var(--danger) 0 3px,transparent 3px 6px);border:1px solid var(--danger)}
@media (max-width:760px){.trend{grid-template-columns:minmax(0,1fr)}.trend text{font-size:1.125rem}}`
  },
  code: {
    html: code(),
    css: `${CODE}
.code-pair{display:grid;gap:var(--space-5)}
.code .label{margin:0 0 var(--space-2)}`
  },
  roster: {
    html: roster(),
    css: `.roster{font-size:var(--text-sm);min-inline-size:46rem}
.roster td,.roster th{padding:var(--space-2);text-align:start;vertical-align:middle}
.roster td.num{text-align:end}
.shift{display:block;padding:var(--space-2) var(--space-3);border-radius:var(--control-small);background:var(--soft);color:var(--on-soft);font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}
.shift-late{background:var(--accent);color:var(--on-accent)}
.shift-ill{background:var(--danger-soft);color:var(--danger)}
.shift-off{background:none;color:var(--muted);font-weight:400;box-shadow:inset 0 0 0 1px var(--line)}
.shift-open{background:none;color:var(--ink);box-shadow:inset 0 0 0 2px var(--spark);white-space:nowrap}`
  },
  month: {
    html: month(),
    css: `${FIELDSET}
.stay{display:grid;gap:var(--space-5);background:var(--surface);border:var(--border) solid var(--line);border-radius:var(--radius);padding:var(--space-5)}
.month-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:2px}
.month-grid>span{text-align:center;font-size:var(--text-sm);color:var(--muted);padding-block-end:var(--space-2)}
.month button{min-block-size:var(--target);border:0;background:none;color:var(--ink);font:inherit;font-variant-numeric:tabular-nums;border-radius:var(--control-small);cursor:pointer}
.month button:hover{background:var(--soft);color:var(--on-soft)}
.month button:disabled{color:var(--muted);text-decoration:line-through;background:none;cursor:default}
.month button[aria-pressed=true]{background:var(--accent);color:var(--on-accent);border-radius:0;font-weight:700}
.sum{margin:0;display:grid;gap:var(--space-2)}
.sum div{display:flex;justify-content:space-between;gap:var(--space-4)}
.sum dd{margin:0;font-variant-numeric:tabular-nums}
.sum-total{border-block-start:2px solid var(--ink);padding-block-start:var(--space-3);font-weight:700;font-size:var(--text-lg)}`
  },
  front: {
    html: front(),
    css: `.front{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:var(--space-6)}
.front-figure{margin:0}
.front-figure svg{inline-size:100%;block-size:auto;display:block}
.front text{font-size:0.9375rem;fill:var(--ink);font-family:var(--font-body)}
.front .strong{font-weight:700}
.front figcaption{font-size:var(--text-sm);color:var(--muted);border-block-start:1px solid var(--line);padding-block-start:var(--space-2);margin-block-start:var(--space-2)}
.front-text p{margin:0 0 var(--space-4)}
.front-text p:first-child::first-letter{font-family:var(--font-heading);font-size:3.4em;line-height:.8;float:left;padding-inline-end:.08em;color:var(--spark)}
@media (max-width:760px){.front{grid-template-columns:minmax(0,1fr)}}`
  },
  queue: {
    html: queue(),
    css: `.queue{display:grid;grid-template-columns:minmax(16rem,1fr) minmax(0,1.7fr);border:1px solid var(--line);border-radius:var(--radius);background:var(--surface);overflow:hidden}
.queue-list{list-style:none;margin:0;padding:0;border-inline-end:1px solid var(--line)}
.queue-list a{display:grid;gap:2px;padding:var(--space-4);color:var(--ink);text-decoration:none;border-block-end:1px solid var(--line);font-size:var(--text-sm)}
.queue-list a:hover{background:var(--sunken)}
.queue-list a[aria-current]{background:var(--soft);color:var(--on-soft);box-shadow:inset 4px 0 0 var(--accent)}
.queue-item{padding:var(--space-5)}
.queue-item h2{font-size:var(--text-xl);margin:0 0 var(--space-4)}
.queue blockquote{margin:var(--space-4) 0;padding:var(--space-4);background:var(--sunken);border-radius:var(--control-small)}
.queue blockquote p{margin:0}
@media (max-width:760px){.queue{grid-template-columns:minmax(0,1fr)}.queue-list{border-inline-end:0}}`
  },
  index: {
    html: index(),
    css: `.works{list-style:none;margin:0;padding:0;border-block-start:2px solid var(--ink)}
.works a{display:grid;grid-template-columns:5rem minmax(0,2.2fr) minmax(0,1fr) minmax(0,1fr);gap:var(--space-4);align-items:baseline;padding-block:var(--space-4);border-block-end:1px solid var(--line);color:var(--ink);text-decoration:none}
.works strong{font-family:var(--font-heading);font-weight:var(--weight-heading);font-size:var(--text-xl);line-height:1.15}
.works a:hover strong{color:var(--accent-ink);text-decoration:underline;text-underline-offset:.15em}
@media (max-width:760px){.works a{grid-template-columns:4rem minmax(0,1fr)}.works span:nth-of-type(n+2){grid-column:2}}`
  },
  menu: {
    html: menu(),
    css: `.menu{columns:22rem 2;column-gap:var(--space-7)}
.menu section{margin-block-end:var(--space-6)}
.menu li{break-inside:avoid}
.menu h2{font-size:var(--text-xl);margin:0 0 var(--space-3);break-after:avoid}
.menu ul{list-style:none;margin:0;padding:0;display:grid;gap:var(--space-3)}
.menu li{display:flex;align-items:baseline;gap:var(--space-2)}
.menu i{flex:1;min-inline-size:1rem;border-block-end:2px dotted var(--edge)}
.menu small{color:var(--muted);font-size:var(--text-sm)}
.menu .num{font-weight:700;white-space:nowrap}
.menu-key{color:var(--muted);font-size:var(--text-sm)}`
  },
  lesson: {
    html: lesson(),
    css: `${FIELDSET}
.lesson{background:var(--surface);border:var(--border) solid var(--line);border-radius:var(--radius);padding:var(--space-5);display:grid;gap:var(--space-5)}
.lesson legend{font-size:var(--text-lg);line-height:1.4}
.path{list-style:none;margin:0;padding:0;display:flex;gap:var(--space-2);flex-wrap:wrap}
.path li{display:grid;place-items:center;inline-size:2.25rem;block-size:2.25rem;border-radius:var(--control);border:1px solid var(--edge);font-weight:700;font-size:var(--text-sm)}
.path-done{background:var(--soft);color:var(--on-soft)}
.path [aria-current]{background:var(--accent);color:var(--on-accent);border-color:var(--accent)}
.lesson-bars{display:grid;grid-template-columns:1fr 1fr;gap:var(--space-4);margin-block-end:var(--space-5)}
.lesson-bars p{margin:0;display:grid;gap:var(--space-2)}
.lesson-bars svg{inline-size:100%;block-size:auto}
.answers{display:grid;gap:var(--space-2)}
.answers label{display:flex;gap:var(--space-3);align-items:center;min-block-size:var(--target);padding:var(--space-2) var(--space-4);border:1px solid var(--edge);border-radius:var(--control);cursor:pointer}
.answers label:has(:checked){border-color:var(--accent-ink);box-shadow:inset 0 0 0 1px var(--accent-ink);background:var(--soft);color:var(--on-soft)}
.answers input{accent-color:var(--accent);inline-size:1.2rem;block-size:1.2rem}
.lesson-hint{margin:0;color:var(--muted)}`
  },
  account: {
    html: account(),
    css: `.account{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:var(--space-6)}
.moves{list-style:none;margin:var(--space-2) 0 var(--space-5);padding:0}
.moves li{display:flex;justify-content:space-between;gap:var(--space-4);align-items:baseline;padding-block:var(--space-3);border-block-start:1px solid var(--line)}
.moves .num{font-weight:600;white-space:nowrap}
.account figure{margin:0;align-self:start}
.account figcaption{font-weight:600}
.share{display:flex;gap:2px;block-size:2.5rem;margin-block:var(--space-4);border-radius:var(--control-small);overflow:hidden}
.share span{flex:var(--size);background:var(--tone)}
.share-key{list-style:none;margin:0;padding:0;display:grid;gap:var(--space-3)}
.share-key li{display:flex;gap:var(--space-3);align-items:center}
.share-key .num{margin-inline-start:auto}
.key{inline-size:.9rem;block-size:.9rem;background:var(--tone);border-radius:2px}
@media (max-width:760px){.account{grid-template-columns:minmax(0,1fr)}}`
  },
  give: {
    html: give(),
    css: `${FIELDSET}
.give{display:grid;gap:var(--space-5);background:var(--surface);border:var(--border) solid var(--line);border-radius:var(--radius);padding:var(--space-5)}
.give p{margin:0 0 var(--space-2)}
.give progress{appearance:none;inline-size:100%;block-size:1.25rem;border:1px solid var(--edge);background:var(--sunken);border-radius:var(--control-small);overflow:hidden}
.give progress::-webkit-progress-bar{background:var(--sunken)}
.give progress::-webkit-progress-value{background:var(--accent)}
.give progress::-moz-progress-bar{background:var(--accent)}
.choice{display:flex;gap:var(--space-3);align-items:center;min-block-size:var(--target);padding:var(--space-2) var(--space-4);border:1px solid var(--edge);border-radius:var(--control);margin-block-end:var(--space-2);cursor:pointer}
.choice:has(:checked){background:var(--soft);color:var(--on-soft);border-color:var(--accent-ink);box-shadow:inset 0 0 0 1px var(--accent-ink)}
.choice input{accent-color:var(--accent);inline-size:1.2rem;block-size:1.2rem;flex:none}`
  },
  programme: {
    html: programme(),
    css: `.programme{inline-size:max(100%,44rem)}
.programme h2{font-size:var(--text-xl);margin:0 0 var(--space-3)}
.programme-grid{display:grid;grid-template-columns:4rem repeat(3,minmax(0,1fr));grid-template-rows:auto repeat(6,4.25rem);gap:var(--space-2)}
.room{grid-row:1;grid-column:calc(var(--col) + 1);margin:0;font-weight:700}
.hour{grid-column:1;grid-row:calc(var(--row) + 1);margin:0;border-block-start:1px solid var(--line);font-size:var(--text-sm)}
.talk{grid-column:calc(var(--col) + 1);grid-row:calc(var(--row) + 1)/span var(--len);background:var(--surface);border:var(--border-strong) solid var(--ink);border-radius:var(--radius);padding:var(--space-3) var(--space-4)}
.talk h3{margin:0;font-size:var(--text-lg);line-height:1.15}
.talk p{margin:var(--space-1) 0 0;font-size:var(--text-sm)}
.talk-on{background:var(--accent);color:var(--on-accent);border-color:var(--accent)}
.talk-full{border-style:dashed;background:none}
.talk-break{border-color:transparent;background:var(--sunken)}`
  },
  service: {
    html: service(),
    css: `.service{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:var(--space-5) var(--space-7)}
.service h2{font-size:var(--text-lg);margin:0 0 var(--space-3)}
.service .facts{grid-column:1/-1}
.ticks{margin:0;padding-inline-start:1.2em;display:grid;gap:var(--space-2)}
.ticks li::marker{content:"– "}
@media (max-width:760px){.service{grid-template-columns:minmax(0,1fr)}}`
  },
  board: {
    html: board(),
    css: `.board{font-size:var(--text-lg);min-inline-size:36rem}
.board-time{font-family:var(--font-heading);font-weight:var(--weight-heading);font-size:var(--text-2xl);line-height:1;font-variant-numeric:tabular-nums}
.board td{vertical-align:middle}`
  },
  trace: {
    html: trace(),
    css: `${CODE}
.trace{display:grid;gap:var(--space-4)}
.trace table{font-size:var(--text-sm);background:var(--surface)}
.trace caption{font-family:var(--font-mono)}
.trace th[scope=row]{font-family:var(--font-mono);font-weight:500;padding-inline-start:calc(var(--space-3) + var(--deep)*1rem);inline-size:9rem}
.trace td:nth-child(2){position:relative}
.span{display:block;block-size:.7rem;margin-inline-start:var(--from);inline-size:max(var(--size),3px);background:var(--data-1);border-radius:1px}
.span-what{display:block;color:var(--muted);font-size:var(--text-xs);margin-inline-start:min(var(--from),55%)}
.trace .num{white-space:nowrap}
.trace-slow .span{background:var(--spark);outline:1px solid var(--ink)}
.trace-slow .num{font-weight:700}
.trace-why{margin:0}
@media (max-width:480px){.trace th[scope=row]{inline-size:6rem}}`
  },
  plan: {
    html: plan(),
    css: `.plan{display:grid;gap:var(--space-5)}
.plan figure{margin:0}
.plan svg{inline-size:100%;block-size:auto;display:block}
.plan text{text-anchor:middle;font-size:0.9375rem;fill:var(--ink);font-family:var(--font-body)}
.plan .num{fill:var(--muted);font-family:var(--font-mono);font-size:0.8125rem}`
  },
  week: {
    html: week(),
    css: `.week ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:var(--space-2)}
.week li{display:grid;gap:2px;align-content:end;font-size:var(--text-sm)}
.week strong{font-size:var(--text-base)}
.week-bar{display:block;block-size:9rem;background:linear-gradient(to top,var(--data-1) calc(var(--done)*7%),var(--soft) 0 calc(var(--plan)*7%),transparent 0);border-block-end:3px solid var(--ink)}
.week [aria-current]{background:var(--accent);color:var(--on-accent);padding:var(--space-2) calc(var(--space-2)*.5);margin:calc(var(--space-2)*-1) calc(var(--space-2)*-.5);border-radius:var(--control-small)}
.week [aria-current] .muted{color:inherit}
.week [aria-current] .week-bar{border-color:currentColor}
.week-sum{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--space-4);margin:var(--space-6) 0 0}
.week-sum dd{margin:0}
.week-sum small{font-size:.4em;font-weight:500;font-family:var(--font-body)}
@media (max-width:480px){.week li{font-size:var(--text-xs)}.week ol{gap:var(--space-1)}.week .figure{font-size:var(--text-2xl)}.week li .muted{display:none}}`
  },
  episodes: {
    html: episodes(),
    css: `.player{display:grid;grid-template-columns:auto minmax(0,1fr);gap:var(--space-4) var(--space-5);align-items:center;background:var(--band);color:var(--on-band);border-radius:var(--radius);padding:var(--space-5)}
.player p{margin:0;grid-column:2}
.player p span{color:var(--band-muted)}
.play{inline-size:4.5rem;block-size:4.5rem;border-radius:999px;border:0;background:var(--spark);color:var(--on-spark);display:grid;place-items:center;cursor:pointer}
.play:focus-visible{outline-color:var(--band-focus)}
.play svg{inline-size:2rem}
.wave{inline-size:100%;block-size:auto;display:block}
.tracks{list-style:none;margin:var(--space-4) 0 0;padding:0}
.tracks li{display:grid;grid-template-columns:minmax(0,1fr) 4rem 4rem;gap:var(--space-4);align-items:baseline;padding-block:var(--space-3);border-block-end:1px solid var(--line)}
.tracks a{color:var(--ink);text-decoration:none;display:grid}
.tracks a:hover strong{text-decoration:underline}
.tracks .num{text-align:end;font-size:var(--text-sm)}`
  }
}
