/*
 * The photographs of the example pages. They are real pictures, free to use under the Unsplash License, and each one
 * names who took it and where it comes from. Nothing that a shop sells or a festival does is drawn.
 * PHOTOS: id to { alt, width, height, by, page }. The files are design/photos/<id>.avif.
 * photo: An <img> of one. `url` turns an id into an address, so that the command, the Studio and the website can keep the
 * files where they need them.
 */
import { attr } from './text.mjs'

const crew = (page, alt, width = 720, height = 720) => ({ alt, width, height, by: 'Tom Crew', page: `https://unsplash.com/photos/${page}` })

export const PHOTOS = {
  'bowls-wide': crew('04pszRu0g68', 'Six white stoneware bowls with a brown rim, stacked at an angle', 1600, 1024),
  bowls: crew('SITGdvztUdg', 'Five small white bowls in two stacks'),
  mugs: crew('vu0lyZYeseY', 'Two white mugs with a brown rim, one on top of the other'),
  bottles: crew('iUFS1GCpEbk', 'Three white bottles of different heights with a cut lip'),
  jars: crew('oiZAQvxTcYQ', 'Two grey jars, one with its lid leaning against it'),
  jugs: crew('NUUjVj4YQLA', 'Four straight jugs in dark brown clay'),
  sake: crew('NLcLjLNUJbY', 'A rough white bottle with two small cups'),
  shards: crew('yKmBMyxndsI', 'A pot that tore and folded in the kiln', 1100, 825),
  tools: {
    alt: 'A wall of old hand tools: saws, hammers, pliers and spanners',
    width: 1800,
    height: 1126,
    by: 'Lachlan Donald',
    page: 'https://unsplash.com/photos/YVT5aF2QM7M'
  },
  bicycle: {
    alt: 'Two hands loosen a bicycle hub with a long spanner',
    width: 800,
    height: 800,
    by: 'Anton Savinov',
    page: 'https://unsplash.com/photos/iVvQe_1dV3k'
  },
  phone: { alt: 'Hands over the open board of a phone', width: 800, height: 800, by: 'Clint Bustrillos', page: 'https://unsplash.com/photos/K7OUs6y_cm8' },
  plane: { alt: 'A wooden plane on a workbench', width: 800, height: 800, by: 'Brett Garwood', page: 'https://unsplash.com/photos/asZVvgMGshc' },
  cabin: {
    alt: 'A wooden room with a round stove, a kettle and a wall of windows',
    width: 1400,
    height: 1120,
    by: 'Hans',
    page: 'https://unsplash.com/photos/bQTVoJHrkO0'
  },
  willow: {
    alt: 'A small wooden house with a pointed roof among trees',
    width: 960,
    height: 720,
    by: 'Josh Hild',
    page: 'https://unsplash.com/photos/ZsuqlSxrjRk'
  },
  oak: {
    alt: 'A larger wooden house with a long balcony in the forest',
    width: 960,
    height: 720,
    by: 'Josh Hild',
    page: 'https://unsplash.com/photos/6kVGxIHriTA'
  },
  river: {
    alt: 'A red wooden house on the far bank of a wide river',
    width: 1600,
    height: 800,
    by: 'Payton Mcdonald',
    page: 'https://unsplash.com/photos/7_3N_oEchwU'
  },
  'evening-table': {
    alt: 'A restaurant in the evening, with a lamp on a white tablecloth',
    width: 1600,
    height: 900,
    by: 'Sara Abilova',
    page: 'https://unsplash.com/photos/LvtcWovGgq0'
  },
  dumplings: {
    alt: 'Dumplings dusted with flour on a wooden board',
    width: 900,
    height: 900,
    by: 'Elina Okolit',
    page: 'https://unsplash.com/photos/z_db0eVIxY4'
  },
  'dog-cover': {
    alt: 'A dark brindle dog with amber eyes looks up',
    width: 1600,
    height: 1000,
    by: 'Victor G',
    page: 'https://unsplash.com/photos/SvY5fye6vTQ'
  },
  'dog-terrier': { alt: 'A rough-haired white and tan terrier', width: 720, height: 720, by: 'Shutter Speed', page: 'https://unsplash.com/photos/2OzkeHwzHSg' },
  'dog-ginger': { alt: 'A ginger dog with a white chest', width: 720, height: 720, by: 'Nicolás Pinilla', page: 'https://unsplash.com/photos/DSzxLK8RapU' },
  'dog-black': { alt: 'A black dog with tan eyebrows', width: 720, height: 720, by: 'Nicolás Pinilla', page: 'https://unsplash.com/photos/h1hrvlih6Mk' },
  'room-green': {
    alt: 'An empty room with a tall window and its light on the floor',
    width: 1200,
    height: 1200,
    by: 'Marco Bianchetti',
    page: 'https://unsplash.com/photos/igasFeoEkzc'
  },
  'room-door': {
    alt: 'A window above a radiator, seen through an open door',
    width: 960,
    height: 720,
    by: 'Arnepi Stocker',
    page: 'https://unsplash.com/photos/xeM5576oOms'
  },
  'room-light': {
    alt: 'Sunlight falls through two old windows',
    width: 960,
    height: 720,
    by: 'Nathan Wright',
    page: 'https://unsplash.com/photos/r5MFG0AgUdY'
  },
  building: {
    alt: 'A dark low building with large windows under a cloudy sky',
    width: 1600,
    height: 900,
    by: 'Nate Watson',
    page: 'https://unsplash.com/photos/Ib_nblJ2Jis'
  },
  'arrow-blue': {
    alt: 'A white arrow painted on a blue brick wall',
    width: 1400,
    height: 875,
    by: 'Nick Fewings',
    page: 'https://unsplash.com/photos/zF_pTLx_Dkg'
  },
  map: { alt: 'A map with contour lines', width: 900, height: 900, by: 'Etienne Girardet', page: 'https://unsplash.com/photos/PtpRmtsh6A0' },
  'arrow-yellow': {
    alt: 'A white arrow in a black circle on a yellow wall',
    width: 900,
    height: 900,
    by: 'Ralph Hutter',
    page: 'https://unsplash.com/photos/k8-RkpzFd1g'
  },
  book: { alt: 'An open book with blank pages', width: 900, height: 900, by: 'Brando Makes Branding', page: 'https://unsplash.com/photos/PjhOkwN0ruY' },
  flood: {
    alt: 'A river out of its banks, with fields under water',
    width: 1600,
    height: 900,
    by: 'Mathis Mauprivez',
    page: 'https://unsplash.com/photos/Iw5CTXEx49M'
  },
  gauge: { alt: 'A water gauge in a brown river', width: 960, height: 720, by: 'Thế Hùng Nguyễn', page: 'https://unsplash.com/photos/h58sTCctAo4' },
  runner: {
    alt: 'A runner under a bridge at night, in orange light',
    width: 1600,
    height: 1000,
    by: 'Reza Madani',
    page: 'https://unsplash.com/photos/MvXPoP829x0'
  },
  lift: { alt: 'The buttons of a lift, from 1 to 5', width: 1400, height: 1000, by: 'Hudson Graves', page: 'https://unsplash.com/photos/5EDtBCHSPsc' },
  tape: { alt: 'A black cassette', width: 960, height: 720, by: 'Glen Carrie', page: 'https://unsplash.com/photos/DjjUuzwciSU' },
  bar: { alt: 'A man behind the bar of a small café', width: 1400, height: 1050, by: 'Gabriella Clare Marino', page: 'https://unsplash.com/photos/7WEv-v5gyq0' }
}

export const photo = (id, url, { alt = PHOTOS[id].alt, lazy = true } = {}) =>
  `<img src="${attr(url(id))}" width="${PHOTOS[id].width}" height="${PHOTOS[id].height}" alt="${attr(alt)}"${lazy ? ' loading="lazy"' : ''} decoding="async">`
