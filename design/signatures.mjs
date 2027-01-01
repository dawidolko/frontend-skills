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

const thing = (glaze, body, { inside = '', more = '', behind = '', foot = 62, base = 104 } = {}) =>
  `<ellipse cx="82" cy="${base}" rx="${foot}" ry="5" fill="url(#ground)"/>${behind}<path d="${body}" fill="${glaze}"/><path d="${body}" fill="url(#turn)"/>${inside}${more}`

const GOODS = {
  bowl: thing('#7d8f8a', 'M26 50C27 78 44 96 62 100L62 104H98L98 100C116 96 133 78 134 50Z', {
    inside:
      '<ellipse cx="80" cy="50" rx="54" ry="11" fill="#dfe5df"/><path d="M26 50a54 11 0 0 1 108 0c-8-5-28-8-54-8s-46 3-54 8Z" fill="#5d6d69" opacity=".55"/>',
    more: '<path d="M26 50a54 11 0 0 0 108 0" fill="none" stroke="#a4703f" stroke-width="2"/>'
  }),
  mug: thing('#34507a', 'M48 34C47 60 48 84 52 102Q80 107 108 102C112 84 113 60 112 34Z', {
    behind: '<path d="M110 48c26-4 28 38-3 36" fill="none" stroke="#2b4367" stroke-width="8"/>',
    inside: '<ellipse cx="80" cy="34" rx="32" ry="7" fill="#1f304b"/><ellipse cx="80" cy="36" rx="28" ry="5" fill="#4a2c1a"/>',
    more: '<path d="M52 102Q80 107 108 102L109 92Q80 97 51 92Z" fill="#c9b393"/>',
    foot: 50
  }),
  vase: thing('#b9c4b1', 'M68 12C70 28 66 36 54 48C38 64 40 92 60 104H100C120 92 122 64 106 48C94 36 90 28 92 12Z', {
    inside: '<ellipse cx="80" cy="12" rx="12" ry="3" fill="#5f6b5a"/>',
    more: '<path d="M44 66q36 9 72 0M43 74q37 9 74 0" fill="none" stroke="#7c8a75" stroke-width="1.5"/>',
    foot: 48
  }),
  jug: thing('#e3ded4', 'M58 18L50 22C60 30 60 40 52 52C40 70 44 94 60 104H100C116 94 120 70 108 52C101 41 101 30 104 18Z', {
    behind: '<path d="M102 28c34-6 36 42 8 48" fill="none" stroke="#cbc4b6" stroke-width="8"/>',
    inside: '<path d="M50 22q26-10 54-4q-4 6-24 6-18 0-30-2Z" fill="#8d8678"/>',
    more: '<path d="M52 104h56c4-4 8-10 9-18q-36 8-74 0c1 8 5 14 9 18Z" fill="#5b3a29"/>',
    foot: 50
  }),
  plates: thing('#c3a27a', 'M20 92Q80 110 140 92L112 102Q80 108 48 102Z', {
    more:
      [92, 84, 76].map((y, i) => `<ellipse cx="80" cy="${y}" rx="60" ry="9" fill="${['#ab8a62', '#c3a27a', '#dcc3a0'][i]}"/>`).join('') +
      '<ellipse cx="80" cy="76" rx="40" ry="5.5" fill="#cdb08a"/>',
    foot: 64
  }),
  lamp: thing('#934a34', 'M66 62C64 72 48 76 48 90C48 98 56 104 64 104H96C104 104 112 98 112 90C112 76 96 72 94 62Z', {
    behind: '<path d="M76 50h8v14h-8Z" fill="#b08d4a"/>',
    more: '<path d="M58 12h44l22 42H36Z" fill="#efe9dc"/><path d="M58 12h44l22 42H36Z" fill="url(#turn)" opacity=".5"/>',
    foot: 46
  })
}

const shelf = () => {
  const goods = [
    ['bowl', 'Bowl, 14 cm', 'Grey glaze, for soup', '59 zł', 'three left'],
    ['mug', 'Mug, 0.3 l', 'Cobalt, bare clay at the foot', '48 zł', ''],
    ['vase', 'Vase, 22 cm', 'Seconds: a mark on the rim', '64 zł', '−40%'],
    ['jug', 'Jug, 1.2 l', 'Pours without a drip', '96 zł', 'new'],
    ['plates', 'Plate, 26 cm', 'Oat glaze, stacks without a wobble', '72 zł', ''],
    ['lamp', 'Table lamp', 'Turned foot, linen shade, E27', '280 zł', '']
  ]
  return `<svg class="shelf-light" aria-hidden="true" focusable="false"><defs><linearGradient id="turn"><stop offset="0" stop-color="#000" stop-opacity=".34"/><stop offset=".28" stop-color="#fff" stop-opacity=".3"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></linearGradient><radialGradient id="ground"><stop offset="0" stop-color="#000" stop-opacity=".42"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs></svg>
<ul class="shelf">
${goods.map(([art, name, about, price, note]) => `<li><a href="#main"><span class="shelf-art"><svg viewBox="0 0 160 120" aria-hidden="true" focusable="false">${GOODS[art]}</svg>${note ? `<span class="tag tag-spark">${note}</span>` : ''}</span><span class="shelf-line"><strong>${name}</strong><span>${price}</span></span></a><span class="shelf-about">${about}</span></li>`).join('\n')}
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

const market = () => {
  const names = [
    ['Bieszczady Wood', '84.20', '+1.8%'],
    ['San Energy', '21.45', '−6.3%'],
    ['Kolej Galicja', '318.40', '+0.4%'],
    ['Huta Nowa', '8.02', '0.0%'],
    ['Solina Water', '56.10', '−0.9%']
  ]
  const [low, high] = [81, 86]
  const y = (v) => Number((220 - ((v - low) / (high - low)) * 220).toFixed(1))
  let last = 82.4
  const days = range(36).map((i) => {
    const open = last
    const close = Number((open + Math.sin(i * 1.7) * 0.42 + Math.cos(i * 0.6) * 0.16 + 0.05).toFixed(2))
    last = i === 35 ? 84.2 : close
    return [open, last, Math.max(open, last) + 0.12 + Math.abs(Math.sin(i * 2.3)) * 0.2, Math.min(open, last) - 0.1 - Math.abs(Math.cos(i * 1.9)) * 0.2]
  })
  return `<div class="market"><ul class="watch" aria-label="Names you follow">${names.map(([n, p, c], i) => `<li><a href="#main"${i ? '' : ' aria-current="true"'}><strong>${n}</strong><span class="num">${p}</span><span class="num ${c[0] === '+' ? 'up' : c[0] === '−' ? 'down' : 'muted'}">${c}</span></a></li>`).join('')}</ul>
<figure><figcaption><strong>Bieszczady Wood</strong> <span class="figure">84.20</span> <span class="up num">+1.49 today</span></figcaption>
<svg viewBox="0 -6 640 254" role="img" aria-label="Price of Bieszczady Wood today from 9:00 to 14:05, between 81.60 and 85.40 zł, now 84.20. Your order to sell waits at 85.00.">
${[82, 83, 84, 85].map((v) => `<path d="M0 ${y(v)}H588" stroke="var(--line)"/><text x="598" y="${y(v) + 4}">${v}.00</text>`).join('')}
${days.map(([o, c, h, l], i) => `<path d="M${i * 16 + 12} ${y(h)}V${y(l)}" stroke="var(--${c >= o ? 'success' : 'danger'})"/><path d="M${i * 16 + 7} ${y(Math.max(o, c))}h10V${Math.max(y(Math.min(o, c)), y(Math.max(o, c)) + 1.5)}h-10Z" fill="var(--${c >= o ? 'paper' : 'danger'})" stroke="var(--${c >= o ? 'success' : 'danger'})" stroke-width="1.5"/>`).join('')}
<path d="M0 ${y(85)}H588" stroke="var(--spark)" stroke-width="2" stroke-dasharray="6 4"/><text x="4" y="${y(85) - 7}" class="strong">Sell 40 at 85.00</text>
${['9:00', '10:00', '11:00', '12:00', '13:00', '14:00'].map((t, i) => `<text x="${i * 112 + 4}" y="244">${t}</text>`).join('')}</svg></figure>
<form class="ticket"><fieldset><legend class="visually-hidden">Kind of order</legend><label><input type="radio" name="side" value="buy"><span>Buy</span></label><label><input type="radio" name="side" value="sell" checked><span>Sell</span></label></fieldset>
<div class="field"><label for="pieces">Pieces</label><input class="input num" id="pieces" name="pieces" type="number" value="40"></div>
<div class="field"><label for="at">At least, zł</label><input class="input num" id="at" name="at" type="number" step="0.01" value="85.00"></div>
<dl><div><dt>You get</dt><dd class="num">3,400.00 zł</dd></div><div><dt>Fee</dt><dd class="num">6.80 zł</dd></div></dl><button type="submit" class="button">Check the order</button></form></div>`
}

const talk = () => `<form class="talk"><p class="talk-where"><strong>At the bar in Bologna</strong> <span class="muted">sentence 4 of 12</span></p>
<div class="talk-say" lang="it"><p>Buongiorno! Cosa prende?</p><small lang="en">Good morning! What will you have?</small></div>
<div class="talk-say talk-you" lang="it"><p>Un caffè, <span class="talk-gap">per favore</span>.</p><small lang="en">A coffee, please.</small></div>
<fieldset><legend>Which word fits the gap?</legend><div class="talk-words">${['per favore', 'prego', 'scusi']
  .map((w, i) => `<label lang="it"><input type="radio" name="word" value="${w}"${i ? '' : ' checked'}><span>${w}</span></label>`)
  .join('')}</div></fieldset>
<p class="talk-note"><strong>Right.</strong> “Prego” is what the barista says back.</p></form>`

const facade = () => {
  const flats = [
    [10, 78, '819,000', 'sold'],
    [11, 52, '572,000', 'sold'],
    [12, 64, '694,000', 'free'],
    [7, 78, '804,000', 'free'],
    [8, 52, '561,000', 'sold'],
    [9, 64, '679,000', 'now'],
    [4, 78, '789,000', 'sold'],
    [5, 52, '549,000', 'kept'],
    [6, 64, '664,000', 'free'],
    [1, 78, '815,000', 'sold'],
    [2, 52, '538,000', 'free'],
    [3, 64, '688,000', 'sold']
  ]
  const word = { sold: 'sold', kept: 'reserved', free: 'free', now: 'free' }
  return `<div class="facade"><div class="house" role="group" aria-label="Choose a flat"><span class="roof" aria-hidden="true"></span>
${flats.map(([n, m, , state]) => `<button type="button" class="flat flat-${state}"${state === 'sold' ? ' disabled' : ''}${state === 'now' ? ' aria-pressed="true"' : ''} aria-label="Flat ${n}, ${m} square metres, ${word[state]}"><b>${n}</b><span>${m} m²</span><small>${word[state]}</small></button>`).join('\n')}</div>
<dl class="facts"><div><dt>Flat 9</dt><dd>second floor, three rooms, 64 m²</dd></div><div><dt>Outside</dt><dd>balcony 8 m², to the garden</dd></div><div><dt>Price</dt><dd>679,000 zł, 10,609 zł per m²</dd></div></dl></div>`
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
.shelf-art{display:grid;place-items:center;position:relative;background:linear-gradient(var(--sunken) 74%,var(--soft) 0);border-radius:var(--radius);aspect-ratio:4/3;overflow:hidden}
.shelf-art svg{inline-size:78%}
.shelf-light{position:absolute;inline-size:0;block-size:0}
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
.code-pair{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--space-5)}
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
.trace th[scope=row]{font-family:var(--font-mono);font-weight:500;padding-inline-start:calc(var(--space-3) + var(--deep)*1rem);inline-size:9rem;overflow-wrap:anywhere}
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
  },
  market: {
    html: market(),
    css: `${FIELDSET}
.market{display:grid;grid-template-columns:minmax(12rem,1fr) minmax(0,3fr) minmax(12rem,1fr);border:1px solid var(--line);border-radius:var(--radius);background:var(--surface)}
.market figure{margin:0;padding:var(--space-4);border-inline:1px solid var(--line)}
.market figcaption{display:flex;flex-wrap:wrap;align-items:baseline;gap:var(--space-1) var(--space-4);margin-block-end:var(--space-4)}
.market svg{display:block;inline-size:100%;block-size:auto}
.market text{font-size:.75rem;fill:var(--muted);font-family:var(--font-body)}
.market .strong{fill:var(--ink);font-weight:700}
.up{color:var(--success)}.down{color:var(--danger)}
.watch{list-style:none;margin:0;padding:0}
.watch a{display:grid;grid-template-columns:minmax(0,1fr) auto;padding:var(--space-3) var(--space-4);border-block-end:1px solid var(--line);color:var(--ink);text-decoration:none}
.watch strong{grid-column:1/-1}
.watch a:hover{background:var(--sunken)}
.watch [aria-current]{background:var(--soft);color:var(--on-soft)}
.watch [aria-current] .num{color:inherit}
.ticket{display:grid;align-content:start;gap:var(--space-4);padding:var(--space-4)}
.ticket .field{margin:0}
.ticket fieldset{display:grid;grid-template-columns:1fr 1fr}
.ticket fieldset label{position:relative}
.ticket fieldset input{position:absolute;opacity:0}
.ticket fieldset span{display:grid;place-items:center;min-block-size:var(--target);border:1px solid var(--edge);cursor:pointer}
.ticket input:checked+span{background:var(--ink);border-color:var(--ink);color:var(--paper);font-weight:var(--weight-bold)}
.ticket input:focus-visible+span{outline:3px solid var(--focus);outline-offset:2px}
.ticket dl{display:grid;gap:var(--space-1);margin:0}
.ticket dl div{display:flex;justify-content:space-between}
.ticket dd{margin:0;font-weight:var(--weight-bold)}
@media (max-width:1100px){.market{grid-template-columns:minmax(0,1fr)}.market figure{border-inline:0;border-block-end:1px solid var(--line)}.market text{font-size:1rem}}`
  },
  talk: {
    html: talk(),
    css: `${FIELDSET}
.talk{display:grid;gap:var(--space-4);background:var(--surface);color:var(--ink);border:var(--border) solid var(--line);border-radius:var(--radius);padding:var(--space-5)}
.talk p{margin:0}
.talk-where{display:flex;flex-wrap:wrap;justify-content:space-between;gap:0 var(--space-4);padding-block-end:var(--space-3);border-block-end:1px solid var(--line)}
.talk-say{justify-self:start;max-inline-size:85%;padding:var(--space-3) var(--space-4);background:var(--sunken);border-radius:var(--radius)}
.talk-say p{font-size:var(--text-lg)}
.talk-say small{font-size:var(--text-sm)}
.talk-you{justify-self:end;background:var(--soft);color:var(--on-soft)}
.talk-gap{border-block-end:2px solid;font-weight:var(--weight-bold)}
.talk-words{display:flex;flex-wrap:wrap;gap:var(--space-2)}
.talk-words label{position:relative}
.talk-words input{position:absolute;opacity:0}
.talk-words span{display:grid;place-items:center;min-block-size:var(--target);padding-inline:var(--space-4);border:1px solid var(--edge);border-radius:var(--control);cursor:pointer}
.talk-words span:hover{background:var(--sunken)}
.talk-words input:checked+span{background:var(--accent);border-color:var(--accent);color:var(--on-accent);font-weight:var(--weight-bold)}
.talk-words input:focus-visible+span{outline:3px solid var(--focus);outline-offset:2px}
.talk-note strong{color:var(--success)}`
  },
  facade: {
    html: facade(),
    css: `.facade{display:grid;gap:var(--space-5)}
.house{display:grid;grid-template-columns:1.2fr .85fr 1fr;gap:3px;padding:3px;background:var(--ink);border-block-end:6px solid var(--ink)}
.roof{grid-column:1/-1;block-size:.75rem;margin:-3px -12px 0;background:var(--ink)}
.flat{display:grid;grid-template-columns:auto 1fr;gap:0 var(--space-3);align-items:baseline;justify-items:start;min-block-size:5.25rem;align-content:center;padding:var(--space-3);border:0;background:var(--surface);color:var(--ink);font:inherit;text-align:start;cursor:pointer}
.flat b{font:var(--weight-heading) var(--text-xl)/1 var(--font-heading)}
.flat small{grid-column:1/-1;font-size:var(--text-sm)}
.flat-free:hover{background:var(--soft);color:var(--on-soft)}
.flat-sold{background:var(--sunken);color:var(--muted);cursor:default}
.flat-kept{background:repeating-linear-gradient(135deg,var(--surface) 0 8px,var(--sunken) 8px 12px)}
.flat-now{background:var(--accent);color:var(--on-accent)}
.flat:focus-visible{outline-offset:-6px;outline-color:currentColor}
@media (max-width:480px){.flat{padding:var(--space-2);grid-template-columns:minmax(0,1fr)}}`
  }
}
