/*
 * Reads a short brief ("clinic booking, calm, for older people") without a model: words, and their beginnings, are looked
 * up in lists of products, moods, audiences and colours, in English and Polish. A word after "not", "no", "without",
 * "nie" or "bez" counts against. The same brief always gives the same reading.
 * PRODUCTS, MOODS, AUDIENCES: id to the beginnings of words that mean it. "a-b" is a phrase, "a=" only the whole word, and
 * "~a" a weak sign that loses against any other product word ("studio" in "yoga studio"). A word after "for" or "dla" names
 * the people more often than the product ("planning app for cafes"), so it counts less there.
 * SELLS: Words that turn property to rent into property to buy.
 * readBrief: { product, moods, against, audience, colours, notColours, scheme, density, size, words, unknown }.
 * weigh: How well a list of tags fits a reading, with the tags that counted.
 */
export const PRODUCTS = {
  health:
    'clinic doctor dentist dental hospital medical health patient therap physio pharmac vet veterinar nurse psycholog przychodni lekarz dentyst stomatolog szpital medycz zdrow pacjent terapi fizjo gabinet aptek weterynar psycholog ~booking ~appointment ~visit ~rezerwac ~wizyt',
  restaurant:
    'restaurant cafe coffee bakery bistro pizzeria pizza bar ~menu food ~kitchen catering brewery restaurac kawiarni piekarni jedzeni kuchni bistro browar kebab',
  stay: 'hotel hostel guesthouse cabin lodge apartment-rental holiday vacation travel ~trip ~tour camping stay hotelow nocleg pensjonat domek wakacj podroz wycieczk agroturyst kemping',
  property:
    'property real-estate estate realtor flat ~apartment ~house mortgage-broker developer-homes nieruchomos mieszkani ~dom osiedl deweloper ~rent ~wynaj',
  money:
    'bank finance financial budget invoice accounting insurance invest payment loan tax wallet expense ksiegow finans budzet faktur ubezpiecz podat kredyt wydatk portfel',
  language: 'language english spanish italian german french polish-course jezyk angielsk hiszpansk niemieck wlosk francusk ~speaking ~conversation',
  course:
    'course school learn education ~student teacher lesson tutor university ~training-platform quiz kurs szkol nauk edukac uczni ~student nauczyciel lekcj uczelni korepetyc',
  civic:
    'government council municipal city-hall public-service citizen permit ministry civic register-office urzad gmin miejsk obywatel wniosek ministerstw samorzad',
  cause: 'charity nonprofit non-profit ngo foundation volunteer donation fundrais shelter community fundacj stowarzyszeni wolontari darowizn zbiork schronisk',
  event: 'event conference festival concert meetup exhibition ~fair ~ticket wedding wydarzeni konferenc festiwal koncert wystaw targi bilet wesel',
  sport: 'sport gym fitness ~club running runner cycling football ~training workout league yoga silowni trening biegani pilk rower liga ~klub',
  media: 'music podcast radio film video streaming cinema band album label muzyk podcast radio film kino zespol plyt',
  editorial: 'magazine newspaper news blog journal article editorial publication magazyn gazet blog artykul redakc czasopism',
  portfolio: 'portfolio ~studio agency architect photographer designer freelancer personal-site artist ~studio agencj architekt fotograf projektant artyst',
  docs: 'documentation docs manual reference handbook knowledge-base wiki guide-for-developers dokumentac podrecznik instrukc baza-wiedzy',
  devtool:
    '~developer programmer tracing debugg profiler devtool ~api sdk cli terminal deploy monitoring log observability database hosting open-source programist narzedzi-dla-programist baza-danych',
  trading: 'trading stocks brokerage crypto investor-panel order-book ~trader gield akcji kryptowalut makler notowan',
  dashboard:
    'dashboard analytics ~metric ~report ~statistic insight kpi monitoring-panel pulpit analityk statystyk raport wskaznik ~panel ~sprzedaz ~sales ~kokpit',
  admin: 'admin back-office crm erp inventory internal-tool backoffice ~staff ticketing helpdesk hr magazyn-towar zaplecz panel-administ kadr zgloszeni',
  freight:
    'logistics freight shipping transport delivery courier warehouse fleet truck ~tracking spedyc logistyk transport dostaw kurier flot ciezarow przesylk ~dispatch',
  shop: 'shop store ecommerce e-commerce ~product cart fashion furniture jewel ceramic clothes sklep produkt koszyk mod mebl bizuter ceramik ubran',
  launch:
    'landing ~startup saas ~planning ~planner ~schedul ~shift ~rota ~planowani ~grafik ~app ~launch waitlist ~software ~tool ~platform ~mobile-app ~start-up ~aplikac ~oprogramowani ~platform premier'
}

export const MOODS = {
  calm: 'calm quiet gentle soothing peaceful relaxed soft spokojn cich lagodn delikatn',
  bold: 'bold strong striking confident powerful odwazn mocn wyrazist',
  loud: 'loud shout energetic energy vibrant electric glosn energiczn',
  playful: 'playful fun funny whimsical quirky zabawn wesol figlarn',
  friendly: 'friendly approachable welcoming human kind przyjazn ludzk mil',
  serious: 'serious formal corporate professional sober powazn formaln profesjonaln',
  trust: 'trust trustworthy reliable safe secure honest zaufan wiarygodn bezpieczn uczciw',
  premium: 'premium luxur exclusive high-end luksus ekskluzyw',
  elegant: 'elegant refined sophisticated graceful chic eleganck wyrafinowan',
  minimal: 'minimal simple clean reduced plain minimalistyczn prost czyst',
  technical: 'technical engineered scientific tech= geek techniczn naukow inzyniersk',
  precise: 'precise exact accurate sharp swiss precyzyjn dokladn',
  dense: 'dense compact data-heavy information-rich gest zwart kompakt',
  natural: 'natural organic eco earthy green-minded nature botanical naturaln ekologiczn roslinn',
  industrial: 'industrial rugged workshop factory raw przemyslow surow warsztat',
  retro: 'retro vintage nostalgic old-school classic 70s 60s 90s klasyczn',
  young: 'young youthful modern-young trendy fresh-faced mlod mlodziezow',
  fresh: 'fresh light airy bright crisp swiez lekk jasn',
  warm: 'warm sunny ciepl sloneczn',
  cool: 'cool cold icy chlodn zimn',
  cosy: 'cosy cozy homely snug przytuln domow',
  handmade: 'handmade craft artisan crafted handcrafted rekodziel rzemiesln recznie',
  editorial: 'editorial literary bookish typographic literack typograficzn',
  festive: 'festive party celebration joyful swiateczn imprez radosn',
  fast: 'fast quick speedy dynamic szybk dynamiczn',
  readable: 'readable legible accessible large-text clear czyteln dostepn wyrazn'
}

const AUDIENCES = {
  older: ['older elderly senior pensioner retired 60+ 65+ grandparent starsz senior emeryt', { readable: 2, calm: 1, trust: 1 }],
  children: ['child children kid kids pupil preschool toddler dziec przedszkol maluch', { playful: 2, friendly: 1.5, readable: 1 }],
  teens: ['teen teenager gen-z nastolat', { young: 2, bold: 1 }],
  experts: [
    'expert engineer analyst specialist trader dispatcher operator ekspert inzynier analityk dyspozytor specjalist',
    { dense: 1.5, precise: 1.5, technical: 1 }
  ],
  lowvision: ['low-vision visually impaired blind slabowidz niewidom', { readable: 3 }],
  families: ['family families parent rodzin rodzic', { friendly: 1.5, warm: 1 }],
  everyone: ['everyone everybody citizens public general-public wszystk mieszkanc', { readable: 1.5, trust: 1 }]
}

const SELLS = ['sale', 'sell', 'buy', 'new build', 'development', 'developer', 'sprzeda', 'kup', 'zakup', 'dewelop']

const DEFAULT_MOODS = {
  health: ['calm', 'trust'],
  shop: ['friendly', 'fresh'],
  dashboard: ['precise', 'dense'],
  trading: ['precise', 'dense'],
  docs: ['readable', 'precise'],
  launch: ['fresh', 'bold'],
  stay: ['calm', 'natural'],
  editorial: ['editorial', 'serious'],
  admin: ['precise', 'dense'],
  portfolio: ['bold', 'minimal'],
  restaurant: ['warm', 'cosy'],
  course: ['friendly', 'readable'],
  language: ['friendly', 'fresh'],
  money: ['trust', 'precise'],
  cause: ['friendly', 'trust'],
  event: ['bold', 'festive'],
  civic: ['readable', 'trust'],
  freight: ['industrial', 'precise'],
  devtool: ['technical', 'precise'],
  property: ['trust', 'premium'],
  sale: ['trust', 'premium'],
  sport: ['fast', 'bold'],
  media: ['bold', 'editorial']
}

const COLOURS = {
  red: 'red crimson scarlet czerwon',
  orange: 'orange coral pomarancz koral',
  yellow: 'yellow gold golden mustard zolt zlot musztard',
  green: 'green olive mint zielon oliwk miet',
  teal: 'teal turquoise cyan aqua turkus morsk',
  blue: 'blue navy cobalt niebiesk granat blekit',
  violet: 'purple violet lilac lavender fiolet lawend',
  pink: 'pink rose magenta rozow',
  brown: 'brown beige brazow bezow',
  black: 'black monochrome czarn monochrom',
  white: 'white bial',
  grey: 'grey gray szar'
}

const OPPOSITE = {
  calm: 'loud fast festive',
  loud: 'calm minimal elegant',
  bold: 'calm',
  playful: 'serious premium',
  serious: 'playful festive loud',
  warm: 'cool technical',
  cool: 'warm cosy',
  minimal: 'loud festive dense',
  premium: 'loud playful',
  elegant: 'loud industrial',
  technical: 'handmade cosy',
  dense: 'minimal',
  retro: 'fresh',
  young: 'retro serious',
  natural: 'technical',
  cosy: 'technical cool'
}

const plain = (text) =>
  String(text)
    .toLowerCase()
    .replace(/ł/g, 'l')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

const NOT = new Set(['not', 'no', 'without', 'never', 'avoid', 'nie', 'bez', 'non'])
const SMALL = new Set(
  'a an the and or for of with in on to by at as is it that this very really more most we our their from i w z na dla do o oraz lub ze jest ma byc sie jako bardzo people person ludzi osob company firm firma firmy website site page web strona witryna'.split(
    ' '
  )
)
const SHORT = 4

const starts = (list) => list.split(' ').map((w) => ({ weak: w[0] === '~', whole: w.endsWith('='), text: w.replace(/^~|=$/g, '').replace(/-/g, ' ') }))
const means = (word, next, { text, whole }) => {
  if (text.includes(' ')) return `${word} ${next}`.startsWith(text)
  if (whole || text.length < SHORT) return word === text || word === `${text}s`
  return word.startsWith(text)
}

export function readBrief(text) {
  const tokens = plain(text).match(/[a-z0-9+]+|[,;.]/g) || []
  const known = new Set()
  const spans = []
  let negated = false
  let whom = false
  for (const token of tokens) {
    if (/[,;.]/.test(token)) negated = whom = false
    else {
      if (NOT.has(token)) negated = true
      spans.push({ word: token, next: '', against: negated && !NOT.has(token), whom, index: spans.length })
      if (token === 'for' || token === 'dla') whom = true
      if (spans.length > 1) spans[spans.length - 2].next = token
    }
  }
  const find = (table, pick = (v) => v) => {
    const hits = []
    for (const s of spans)
      for (const [id, value] of Object.entries(table)) {
        const start = starts(pick(value)).find((one) => means(s.word, s.next, one))
        if (!start) continue
        hits.push({ id, ...s, weight: (start.weak ? 0.3 : 1) * (s.whom ? 0.4 : 1) })
        known.add(s.index)
      }
    return hits
  }
  const count = (hits) => {
    const totals = new Map()
    for (const hit of hits) totals.set(hit.id, (totals.get(hit.id) || 0) + hit.weight)
    return [...totals].sort((a, b) => b[1] - a[1]).map(([id]) => id)
  }
  const products = find(PRODUCTS)
  const moodHits = find(MOODS)
  const audience = count(find(AUDIENCES, (v) => v[0]).filter((a) => !a.against))
  const colourHits = find(COLOURS)
  const says = (...list) => spans.some((s) => !s.against && list.some((w) => means(s.word, s.next, { text: w })) && known.add(s.index))
  const refuses = (...list) => spans.some((s) => s.against && list.some((w) => means(s.word, s.next, { text: w })) && known.add(s.index))
  const first = count(products.filter((p) => !p.against))[0] || 'launch'
  const product = first === 'property' && says(...SELLS) ? 'sale' : first
  const moods = {}
  const add = (id, n) => {
    moods[id] = (moods[id] || 0) + n
  }
  const asked = count(moodHits.filter((m) => !m.against))
  for (const id of asked) add(id, 3)
  for (const a of audience) for (const [id, n] of Object.entries(AUDIENCES[a][1])) add(id, n)
  for (const id of DEFAULT_MOODS[product]) add(id, asked.length ? 0.6 : 1.5)
  const against = count(moodHits.filter((m) => m.against))
  for (const id of against) delete moods[id]
  const dark = says('dark', 'night', 'ciemn', 'nocn')
  const light = refuses('dark', 'ciemn') || says('daylight')
  for (const s of spans) if (NOT.has(s.word) || SMALL.has(s.word)) known.add(s.index)
  return {
    text: String(text).trim(),
    product,
    guessed: !products.some((p) => !p.against),
    moods,
    asked,
    against,
    audience,
    colours: count(colourHits.filter((c) => !c.against)),
    notColours: count(colourHits.filter((c) => c.against)),
    scheme: dark ? 'dark' : light ? 'light' : null,
    density: moods.dense >= 3 ? 'compact' : null,
    size: audience.includes('older') || audience.includes('lowvision') ? 'large' : audience.includes('children') ? 'medium' : null,
    unknown: spans.filter((s) => !known.has(s.index)).map((s) => s.word)
  }
}

export function weigh(tags, reading) {
  const own = tags.split(' ').filter(Boolean)
  const matched = []
  let score = 0
  for (const [mood, weight] of Object.entries(reading.moods)) {
    if (own.includes(mood)) {
      score += weight
      matched.push(mood)
    }
    for (const other of (OPPOSITE[mood] || '').split(' ')) if (own.includes(other) && !reading.moods[other]) score -= weight * 0.7
  }
  for (const mood of reading.against) if (own.includes(mood)) score -= 4
  return { score, matched }
}
