/*
 * The design engine: a brief in, a design system out. Nothing here reads a file, uses the network or needs Node.js, so the
 * command, the MCP server and the Studio page of the website run the same code.
 * designFiles: { system, files, photos } for a brief, where files maps a name to its text and photos lists the pictures of
 * design/photos that preview.html shows, by id. Who keeps the files puts them next to it, as photos/<id>.avif.
 * directions: The best few directions for a brief, each different in style, colours and type.
 */
import { componentsCss, themeCss, tokensCss } from './components.mjs'
import { readBrief } from './brief.mjs'
import { PAGES } from './pages.mjs'
import { designMd } from './guide.mjs'
import { previewHtml } from './preview.mjs'
import { stackFiles } from './stacks.mjs'
import { buildSystem, choose } from './system.mjs'
import { tokensJson } from './tokens-json.mjs'

export function designFiles(brief, options = {}) {
  const system = buildSystem(brief, options)
  const [tokens, components] = [tokensCss(system), componentsCss(system)]
  return {
    system,
    files: {
      'DESIGN.md': designMd(system),
      'tokens.css': tokens,
      'components.css': components,
      'theme.css': themeCss(system),
      'tokens.json': tokensJson(system),
      'preview.html': previewHtml(system, { tokens, components, webFonts: options.webFonts, photos: options.photos }),
      ...stackFiles(options.stack || 'css')
    },
    photos: PAGES[system.reading.product]?.photos ?? []
  }
}

export const directions = (brief, options = {}, count = 3) => choose(readBrief(brief), options, count)
