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
  tools: { alt: 'A wall of old hand tools: saws, hammers, pliers and spanners', width: 1800, height: 1126, by: 'Lachlan Donald', page: 'https://unsplash.com/photos/YVT5aF2QM7M' },
  bicycle: { alt: 'Two hands loosen a bicycle hub with a long spanner', width: 800, height: 800, by: 'Anton Savinov', page: 'https://unsplash.com/photos/iVvQe_1dV3k' },
  phone: { alt: 'Hands over the open board of a phone', width: 800, height: 800, by: 'Clint Bustrillos', page: 'https://unsplash.com/photos/K7OUs6y_cm8' },
  plane: { alt: 'A wooden plane on a workbench', width: 800, height: 800, by: 'Brett Garwood', page: 'https://unsplash.com/photos/asZVvgMGshc' }
}

export const photo = (id, url, { alt = PHOTOS[id].alt, lazy = true } = {}) =>
  `<img src="${attr(url(id))}" width="${PHOTOS[id].width}" height="${PHOTOS[id].height}" alt="${attr(alt)}"${lazy ? ' loading="lazy"' : ''} decoding="async">`
