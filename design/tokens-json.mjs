/*
 * tokens.json in the format of the Design Tokens Community Group (2025.10), for Figma plugins, Style Dictionary and other
 * tools that read it. Colours carry their OKLCH components and an sRGB hex; light and dark are two groups.
 */
import { FALLBACK, FONTS } from './data/type.mjs'
import { ROLES } from './palette.mjs'

const family = (name) => [name, ...FALLBACK[FONTS[name].kind].split(',').map((f) => f.trim().replace(/^'|'$/g, ''))]
const px = (value) => ({ $value: { value, unit: 'px' } })

export function tokensJson(s) {
  const colours = (theme) =>
    Object.fromEntries(
      Object.entries(s.colours[theme]).map(([role, value]) => [
        role,
        { $value: { colorSpace: 'oklch', components: value.slice(6, -1).split(' ').map(Number), alpha: 1, hex: s.hex[theme][role] }, $description: ROLES[role] }
      ])
    )
  const tokens = {
    $description: `${s.name}: written by frontend-skills design for "${s.brief}".`,
    color: { $type: 'color', light: colours('light'), dark: colours('dark') },
    font: {
      $type: 'fontFamily',
      heading: { $value: family(s.type.heading.family) },
      body: { $value: family(s.type.body.family) },
      mono: { $value: family(s.type.mono) }
    },
    weight: { $type: 'fontWeight', heading: { $value: s.type.heading.weight }, body: { $value: s.type.body.weight }, bold: { $value: s.type.body.bold } },
    text: { $type: 'dimension', ...Object.fromEntries(s.size.steps.map((t) => [t.name, px(t.px)])) },
    space: { $type: 'dimension', ...Object.fromEntries(s.space.map((x) => [x.name, px(x.px)])) },
    radius: { $type: 'dimension', block: px(s.radius), control: px(s.control), small: px(s.controlSmall) },
    target: { $type: 'dimension', $value: { value: s.target, unit: 'px' }, $description: 'The least height of a control.' },
    motion: { $type: 'duration', $value: { value: 160, unit: 'ms' } }
  }
  return `${JSON.stringify(tokens, null, 2)}\n`
}
