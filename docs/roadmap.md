# Roadmap

What the dictionary covers, what it lacked before 1.0.0, and what comes next. The gap list came from looking at the public projects below for their **topics**. No text, code or rule was taken from them; every rule here is written from a public standard or from vendor documentation, which it links.

## Compared projects (looked at on 2026-12-30)

| Project | Licence | What it covers that 0.2.0 did not |
| --- | --- | --- |
| [Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines) | MIT | Interaction details, content and copy, forms beyond validity |
| [Vercel Agent Skills](https://github.com/vercel-labs/agent-skills) | MIT (README) | Composition of components, view transitions in React, writing |
| [Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance) | Apache-2.0 | One page per platform use case, with Baseline status |
| [Impeccable](https://github.com/pbakaus/impeccable) | Apache-2.0 | Design commands and a detector of overused looks |
| [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | MIT | A design system from a request, chosen from lists of styles, colours, pairings, charts and page patterns by industry |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill) | MIT | Art direction before code, reference pictures, a check in the browser |
| [Unslop](https://github.com/heydamir/unslop) | CC BY 4.0 | A pass over spacing, colour, copy, type, layout and motion |
| [Anthropic frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | per folder | Choosing a direction before writing CSS |
| [shadcn/ui skills](https://ui.shadcn.com/docs/skills) | MIT | Working with copied components and a registry |
| [WAI-ARIA APG](https://www.w3.org/WAI/ARIA/apg/) and [WCAG 2.2](https://www.w3.org/TR/WCAG22/) | W3C | The standard behind the accessibility rules |
| [Baseline](https://web.dev/baseline) (`web-features`) | Apache-2.0 | Dates that say when a feature is safe to use |

## Gap list of 0.2.0

| Area | What was thin or missing | 1.0.0 |
| --- | --- | --- |
| Visual design | Nothing on hierarchy, spacing, type, colour roles or the stock look of generated pages | Five skills, the `design` rules, `review` |
| A direction | Skills said how to choose one, nothing helped to do it | `design` and the [design library](design-library.md): own data, chosen by a list of words, every colour pair measured |
| States | Loading, empty, error and success were mentioned inside other skills | `fe-ui-states` and the `ux` rules |
| UX of forms, search and navigation | Validity and accessibility only | `fe-form-ux`, `fe-search-ux`, `fe-navigation`, `fe-onboarding`, `fe-microcopy` |
| Component libraries | None, although most new projects start from one | Base UI, Radix, shadcn/ui, Bits UI, Reka UI and Kobalte: five skills, the `ui` rules |
| Tokens | Detection of repeated literals, no word on tiers, names or formats | `fe-design-tokens`, `css/token-typo`, `css/token-tiers` |
| Tables, charts, dashboards | Table markup only | Three skills |
| Mobile | Viewport and hover | `fe-mobile`, safe areas, field zoom, an alternative to dragging |
| Frameworks | Solid was detected and had no skill; Qwik was unknown | Two skills, the `solid` and `qwik` rules |
| Contrast | Only with `--url` in a browser | `a11y/contrast-literal` in the source, `contrast` in the terminal |
| Testing | Unit and end-to-end | Visual tests and accessibility tests as skills of their own |
| Performance budgets | One manual rule | `fe-perf-budgets` |
| Structured data | Validity of the JSON | Required properties per type |
| Finding things | `list` and `explain` with an exact id | `search`, `explain` for skills, a page per command and per skill |
| Contributing | A long guide, files made by hand | `new rule` and `new skill` |

## Next

Ordered by how often the gap would be felt. A date is given only when work has started.

1. **Styles in scripts.** The CSS rules do not read styled-components, Emotion, vanilla-extract or StyleX. Needs a reader for tagged templates and object styles.
2. **Tailwind in the design inventory.** `review` counts arbitrary values (`text-[13px]`) but does not resolve the theme into sizes and colours.
3. **Contrast across rules.** Text and background set in different rules need the cascade; today that is left to `--url`.
4. **`.ts` files.** The engine reads `.tsx`, `.jsx` and `.js`; stores and hooks in `.ts` are not read.
5. **More libraries.** Ark UI, React Aria Components, Headless UI, Angular Aria, Vuetify, PrimeVue and Quasar have no skill.
6. **React Native and Lynx.** Another platform with other rules; perhaps another package.
7. **Email templates.** HTML for mail clients follows rules of its own.
8. **An editor extension.** SARIF viewers show the findings today; a language server would show them while typing.
9. **Translations of the dictionary.** The site has Polish pages; the rules are in English only.
10. **Fixes that apply themselves.** `audit --fix` for the findings with one safe edit, such as `type="button"` or `loading="lazy"`.

A wish that is not here belongs in an [issue](https://github.com/dawidolko/frontend-skills/issues).
