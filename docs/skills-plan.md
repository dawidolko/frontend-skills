# Skills plan

The skills to write, by lane. Each lane is one content agent; a lane owns its skills and the rules those skills own. Versions are the latest stable releases on the npm registry, checked on **2026-11-11** (`https://registry.npmjs.org/<package>/latest`); recheck before writing and put the date in the skill's reference file.

Status: ✅ written (reference examples), ⬜ to write. Every skill follows `docs/authoring.md`.

## Lane A: HTML, CSS, responsive, forms, images, fonts, motion

| Skill | Area | requires | One line |
| --- | --- | --- | --- |
| ✅ `fe-html` | foundations | web | Documents, head, landmarks, headings, semantic elements, images and buttons. |
| ✅ `fe-css-architecture` | styling | web | Cascade layers, custom properties as tokens, specificity, naming, file organisation, what to avoid. |
| ✅ `fe-css-layout` | styling | web | Flexbox, grid, container queries, logical properties, spacing systems, no fixed heights. |
| ✅ `fe-css-modern` | styling | web | Baseline features worth using today (`:has()`, nesting, `@scope`, `color-mix()`, `@starting-style`), with their Baseline status. |
| ✅ `fe-responsive` | foundations | web | Viewport, fluid type and space, breakpoints vs container queries, reflow at 320 CSS px, touch targets, print. Owns `responsive/*` and `a11y/zoom-not-blocked`. |
| ✅ `fe-forms` | foundations | web | Native inputs and types, constraint validation, submission, file inputs; accessibility is in `fe-a11y-forms`. |
| ✅ `fe-images` | performance | web | Formats (AVIF, WebP), `srcset`/`sizes`, `<picture>`, lazy loading, the LCP image, SVG. Owns `perf/img-dimensions`, `perf/large-image`, `perf/lcp-image-priority`, `perf/srcset-sizes`, `perf/img-modern-format`, `perf/gif-to-video`, `html/picture-img`. |
| ✅ `fe-fonts` | performance | web | Self-hosting, `font-display`, preload, subsetting, variable fonts, fallback metrics. Owns `perf/font-display`. |
| ✅ `fe-motion` | styling | web | Animating compositor properties, `prefers-reduced-motion`, View Transitions, scroll-driven animations. |
| ✅ `fe-popovers` | foundations | web | Overlays on the platform: `popover`, `<dialog>`, invoker buttons, anchor positioning, entry and exit animation. Added in 0.2.0. |

## Lane B: JavaScript, TypeScript, frameworks, styling tools, state and data

| Skill | Area | requires | Version (2026-11-11) | One line |
| --- | --- | --- | --- | --- |
| ✅ `fe-javascript` | foundations | web | ES2025 | Modules, DOM and events, async and errors, W3Schools JS conventions, no globals. |
| ✅ `fe-typescript` | foundations | typescript | 7.0 | Strict config, types at the boundaries (API, forms, storage), narrowing, no `any`. |
| ✅ `fe-react` | frameworks | react | 19.3 | Components, keys, state, effects, React 19 APIs, compiler. |
| ✅ `fe-nextjs` | frameworks | next | 16.4 | App Router, Server and Client Components, caching and data, metadata, `next/image`, `next/font`. |
| ✅ `fe-vue` | frameworks | vue | 3.5 | `<script setup>`, Composition API, reactivity pitfalls, `v-for` keys, `useId`. |
| ✅ `fe-nuxt` | frameworks | nuxt | 4.6 | Directory structure, data fetching (`useFetch`, `useAsyncData`), `useHead`/`useSeoMeta`, rendering modes. |
| ✅ `fe-angular` | frameworks | angular | 22.2 | Standalone components, signals, built-in control flow, zoneless, `NgOptimizedImage`, CDK a11y. |
| ✅ `fe-svelte` | frameworks | svelte | 5.57 | Runes (`$state`, `$derived`, `$effect`, `$props`), snippets, events, a11y warnings. |
| ✅ `fe-sveltekit` | frameworks | sveltekit | 3.2 | Routing, `load`, form actions with progressive enhancement, `app.html`, rendering options. |
| ✅ `fe-astro` | frameworks | astro | 7.4 | Islands and `client:*` directives, content collections, `astro:assets`, layouts. |
| ✅ `fe-web-components` | frameworks | lit webc | Lit 3.3 | Custom elements, shadow DOM and forms (`ElementInternals`), slots, accessibility across the shadow boundary. |
| ✅ `fe-tailwind` | styling | tailwind | 4.3 | CSS-first config (`@theme`), utilities vs components, `focus-visible:`, `dvh`, no arbitrary-value sprawl. |
| ✅ `fe-sass` | styling | sass | 1.108 | `@use`/`@forward` (no `@import`), modules, when plain CSS now suffices. |
| ✅ `fe-state` | frameworks | react vue svelte angular | Pinia 4.1 | Where state lives, stores (Pinia, Zustand, Redux Toolkit, signals), URL state, no duplicated server state. |
| ✅ `fe-data-fetching` | frameworks | react vue svelte angular next nuxt | TanStack Query 5.107 | Server-state libraries vs framework loaders, caching, loading and error UI, race conditions. |
| ✅ `fe-icons` | styling | web | – | Icons from the set the build generates (SVG sprite, icon classes or an icon component), never a hard-coded icon file path; decorative vs meaningful icons. Owns `html/icon-from-set`. Added 2026-11-11 for the owner's icon practice: the icon component of each framework and the sprite or class generator need one home. |

## Project conventions: the owner's practices (2026-11-11)

The owner asked for rules that follow the project's own helpers: icons from a generated set, no hard-coded asset paths, sizes in rem through the project's px-to-rem helper, unitless `line-height`, tokens instead of repeated literals, no magic numbers, `!important` only in utilities, `z-index` from a scale. Lane A owns the CSS rules, lane B the framework icon component and the markup half; detection is `cli/lib/conventions.mjs` (see "Helper ids" below). These ids are reserved here so no id is made twice; the owning lane creates the rule. Rows marked ✅ exist.

| Id | Lane | Skill | requires | One line |
| --- | --- | --- | --- | --- |
| ✅ `css/rem-helper` | A | `fe-css-architecture` | `rem-function` | Font sizes and spacing in raw `px` where the project has a px-to-rem function (written by fs-core). |
| ✅ `css/rem-units` | A | `fe-css-architecture` | – | Font sizes in `rem`, not raw `px`, in projects without a rem helper; silent when the profile records `rem-function` (then `css/rem-helper`) or `px-to-rem-build`. Spacing and breakpoints in px are left to `css/rem-helper`, because outside a helper project they are too often the convention. |
| ✅ `css/unitless-line-height` | A | `fe-css-architecture` | – | `line-height` is a unitless number (`1.5`), never `px`. |
| ✅ `css/design-tokens` | A | `fe-css-architecture` | – | A colour or spacing literal that equals a global token becomes that token; a colour written three times with no token becomes one. The check reads the tokens itself, so it needs no helper. |
| ✅ `css/no-magic-numbers` | A | `fe-css-architecture` | – | One-off offsets and sizes (`top: 37px`, `margin-left: -3px`) are derived from tokens or layout, not tuned by hand. |
| ✅ `css/no-important` | A | `fe-css-architecture` | – | `!important` only in utility classes and overrides of third-party CSS, with a reason. |
| ✅ `css/z-index-scale` | A | `fe-css-architecture` | – | `z-index` values come from a named scale (custom properties or Sass map), not ad hoc numbers. |
| ✅ `css/icon-from-set` | A | `fe-css-architecture` | – (runs with `icon-classes` or `icon-sprite`, or icon classes or an icons module seen in the file; `requires` cannot say "or") | The CSS half of the icon rule: no `url()` to an icon file in `background`/`mask`/`content`; use the generated icon classes. |
| ✅ `css/asset-url` | A | `fe-css-architecture` | – | The CSS half of the asset rule: `url()` to images and fonts is relative and resolved by the bundler, not a hard-coded root path. |
| ✅ `html/project-icons` | A | `fe-images` | `icon-classes` | `<img>` of an SVG from the icon folder where the project builds icon classes (written by fs-core). |
| ✅ `html/icon-from-set` | B | `fe-icons` | – | The markup half for the other sets: no `<img src>` or `<use href="…svg#…">` to an icon file when the project has an icon sprite (`icon-sprite`) or an icon component or icon classes are used in the same file; skips projects with `icon-classes`, which `html/project-icons` covers. |
| ✅ `js/asset-import` | B | `fe-javascript` | – | In a bundled project, images, fonts and media in component markup are imported or go through the framework's base-path helper, not hard-coded root paths. |
| ✅ `sass/rem-helper` | B | `fe-sass` | `rem-function` | Hand-made conversions (`math.div(24px, 16px) * 1rem`, `#{24/16}rem`) that bypass the project's px-to-rem function; raw `px` is `css/rem-helper`'s. |

An icon component helper (`<Icon name>` over a sprite or `unplugin-icons`) is not among the helper ids yet; `html/icon-from-set` finds it in the file it reads. Proposed for `cli/lib/conventions.mjs`: `icon-component` (`name`, `file`, `example`).

## Lane C: accessibility, performance, SEO, i18n, security, testing, tooling

| Skill | Area | requires | One line |
| --- | --- | --- | --- |
| ✅ `fe-a11y-core` | accessibility | web | WCAG 2.2 A and AA mapped to front-end code: the index of criteria, what is automated, what needs a person; points to the skills below. |
| ✅ `fe-a11y-forms` | accessibility | web | Labels, autocomplete, errors, groups, authentication (1.3.1, 1.3.5, 3.3.1–3.3.8, 4.1.2). |
| ✅ `fe-a11y-keyboard` | accessibility | web | Keyboard access, focus order and visibility, focus not obscured, focus management, skip links (2.1.1, 2.1.2, 2.4.1, 2.4.3, 2.4.7, 2.4.11). Owns `a11y/positive-tabindex`, `a11y/no-click-on-static`, `a11y/focus-visible`. |
| ✅ `fe-a11y-visual` | accessibility | web | Contrast, use of colour, text spacing, reflow, resize, target size, non-text contrast (1.4.1, 1.4.3, 1.4.4, 1.4.10–1.4.13, 2.5.8). |
| ✅ `fe-a11y-aria` | accessibility | web | Accessible names, roles and states, live regions, the first rule of ARIA (4.1.2, 4.1.3). |
| ✅ `fe-a11y-media` | accessibility | web | Captions, transcripts, audio description, autoplay, flashing, pause controls (1.2.x, 1.4.2, 2.2.2, 2.3.1). |
| ✅ `fe-a11y-dialog` | accessibility | web | Modal and non-modal dialogs with `<dialog>`, focus in and out, inert background (APG Dialog). |
| ✅ `fe-a11y-menus` | accessibility | web | Disclosure, navigation menus, menu buttons; when not to use `role="menu"` (APG Disclosure, Menu Button). |
| ✅ `fe-a11y-tabs-accordion` | accessibility | web | Tabs and accordions with the right keyboard model (APG Tabs, Accordion). |
| ✅ `fe-a11y-combobox` | accessibility | web | Autocomplete, select-only combobox, listbox (APG Combobox, Listbox). |
| ✅ `fe-a11y-carousel-toast` | accessibility | web | Carousels with pause and controls; toasts and status messages that are announced and not timed out (APG Carousel). |
| ✅ `fe-a11y-tables` | accessibility | web | Data tables, headers and captions, sortable columns, responsive tables. |
| ✅ `fe-core-web-vitals` | performance | web | LCP (≤ 2.5 s), INP (≤ 200 ms), CLS (≤ 0.1) at the 75th percentile: causes and fixes per framework. |
| ✅ `fe-lighthouse` | performance | web | Running Lighthouse 13 locally and in CI, reading the score (weights: TBT 30, LCP 25, CLS 25, FCP 10, SI 10), budgets. |
| ✅ `fe-perf-delivery` | performance | web | JavaScript and CSS delivery, code splitting, hydration cost, third-party scripts, caching and resource hints; cites `perf/render-blocking-script` (owned by `fe-html`). |
| ✅ `fe-page-transitions` | performance | web | Speculation rules, view transitions between and inside pages, the back/forward cache, kept safe for sign-out links and analytics. Added in 0.2.0. |
| ✅ `fe-seo-metadata` | quality | web | Titles, descriptions, canonical, Open Graph, structured data, sitemap and robots, per framework. |
| ✅ `fe-i18n` | quality | web | `lang` and `dir`, `Intl` formatting, message formats, RTL with logical properties, framework i18n libraries. |
| ✅ `fe-security` | quality | web | XSS sinks (`innerHTML`, `dangerouslySetInnerHTML`, `v-html`, `{@html}`), CSP, Trusted Types, SRI, third-party code. |
| ✅ `fe-testing` | quality | vitest jest playwright cypress testing-library | Unit, component (Testing Library queries by role), end-to-end (Playwright 1.65), accessibility in tests (axe-core). |
| ✅ `fe-tooling` | quality | vite eslint prettier biome | Vite 8, ESLint 10 flat config with a11y plugins, Prettier 3 or Biome 2, browserslist and Baseline. |

## Added in 1.0.0: design, UX, component libraries and more frameworks

The gap list behind these skills is in [`roadmap.md`](roadmap.md). Versions were checked on **2026-12-30**.

| Skill | Area | requires | One line |
| --- | --- | --- | --- |
| ✅ `fe-ui-craft` | design | web | Hierarchy, spacing, alignment, one main action, real content, a direction of its own. |
| ✅ `fe-typography` | design | web | Type scale, line height, measure, choice of typefaces, numbers and languages. |
| ✅ `fe-color-system` | design | web | Palette in OKLCH, colour roles, contrast, light and dark themes. |
| ✅ `fe-ui-states` | design | web | Empty, loading, error, success, partial and offline states; confirm or undo. |
| ✅ `fe-form-ux` | design | web | Order and number of fields, validation timing, long forms, review, saved input. |
| ✅ `fe-navigation` | design | web | Menus, breadcrumbs, tabs, pagination, the current place, mobile navigation. |
| ✅ `fe-search-ux` | design | web | Search field, suggestions, results, filters, no results. |
| ✅ `fe-onboarding` | design | web | First run, sign-up, permissions, help in place. |
| ✅ `fe-microcopy` | design | web | Buttons, links, errors, empty states, dates and numbers in words. |
| ✅ `fe-design-tokens` | design | web | Tiers, names, the DTCG format, themes, build to CSS, Tailwind and Figma. |
| ✅ `fe-data-tables` | design | web | Columns, alignment, sorting, selection, small screens, long lists, TanStack Table 9. |
| ✅ `fe-charts` | design | web | Which chart, labels, colour, accessible alternatives, libraries. |
| ✅ `fe-dashboards` | design | web | Key figures, layout by question, filters, live data. |
| ✅ `fe-mobile` | foundations | web | Thumb reach, keyboards, safe areas, sheets, gestures with alternatives. |
| ✅ `fe-component-libraries` | frameworks | base-ui radix shadcn bits-ui reka-ui kobalte | Which primitives to pick, `render` and `asChild`, portals, styling by state. |
| ✅ `fe-shadcn` | frameworks | shadcn | Owning the copied components, themes, Base UI or Radix underneath, updates. |
| ✅ `fe-bits-ui` | frameworks | bits-ui | Svelte primitives: child snippets, floating content, forms. |
| ✅ `fe-reka-ui` | frameworks | reka-ui | Vue primitives: `as-child`, portals, forwarding, Nuxt. |
| ✅ `fe-kobalte` | frameworks | kobalte | Solid primitives: polymorphism, state attributes, form controls. |
| ✅ `fe-solid` | frameworks | solid | Signals, props, async values and boundaries, Solid 2 and what changed since 1. |
| ✅ `fe-qwik` | frameworks | qwik | Resumability, `$`, tasks, loaders and actions, version 1 and 2. |
| ✅ `fe-structured-data` | quality | web | JSON-LD per page type, required properties, what still gives a rich result. |
| ✅ `fe-perf-budgets` | performance | web | Budgets for size and timing, tools in CI, what to do when one breaks. |
| ✅ `fe-pwa` | quality | pwa | Manifest, service worker strategies, updates, offline, install. |
| ✅ `fe-visual-testing` | quality | playwright storybook cypress | Screenshots that fail for a reason: states, a fixed environment, reviews. |
| ✅ `fe-a11y-testing` | accessibility | web | axe per state, keyboard tests, screen reader passes, what a scanner cannot see. |

## Workflow skills (lane C after its first three skills, or a fourth agent)

| Skill | One line |
| --- | --- |
| ✅ `fe-learn` | Run `init`/`learn`, read the profile, confirm the detected project helpers (rem function, icon build, tokens, custom properties) with the person, add missed ones to `profile.helpers` with `"source": "person"`, record lessons. |
| ✅ `fe-audit` | Run `audit` (and `--url` when a page is running), read the JSON, explain the top findings, propose an order of fixes. |
| ✅ `fe-fix` | Fix findings by rule id, smallest change first, re-run `audit --changed`, never suppress without a reason. |
| ✅ `fe-review` | Review a diff of front-end code: run `audit --changed`, then the manual rules of the touched skills; report by rule id. |
| ✅ `fe-design-review` | Run `review`, judge the screen against the design rules at two widths, report by rule id. Added in 1.0.0. |
| ✅ `fe-component` | Build a new component: semantics first, keyboard model from the APG, states, responsive, tests, then audit. |

## Stack keys

What `requires` and a rule's `stack` may name. `cli/lib/detect.mjs` produces exactly these.

`web` (every front-end project), `html` (a plain site without a framework), `react`, `next`, `preact`, `vue`, `nuxt`, `angular`, `svelte`, `sveltekit`, `astro`, `solid`, `lit`, `webc` (custom elements without Lit), `tailwind`, `sass`, `less`, `css-modules`, `typescript`, `vite`, `webpack`, `vitest`, `jest`, `playwright`, `cypress`, `testing-library`, `storybook`, `eslint`, `prettier`, `biome`, `tanstack-query`, `swr`, `redux`, `zustand`, `pinia`, `jotai`, `i18n`, `qwik`, `base-ui`, `radix`, `shadcn`, `bits-ui`, `reka-ui`, `kobalte`, `pwa` (a PWA package or a web app manifest).

## Helper ids

What a rule's `requires` may name (detected by `cli/lib/conventions.mjs`, recorded in `profile.helpers`): `rem-function`, `px-to-rem-build`, `icon-classes`, `icon-sprite`, `design-tokens`, `custom-properties`. Lane A's `fe-css-architecture` owns `css/rem-helper`; `fe-images` owns `html/project-icons`. Skills that touch sizes, icons or colours tell the agent to follow `profile.helpers` first.

## Rule areas by lane

Lane A: `html`, `css`, `responsive`, plus `perf` rules about images and fonts. Lane B: `js`, `ts`, `react`, `next`, `vue`, `nuxt`, `angular`, `svelte`, `astro`, `webc`, `tailwind`, `sass`, `state`. Lane C: `a11y`, `perf` (delivery, vitals), `seo`, `i18n`, `security`, `test`, `tooling`. An id that another lane owns is cited, not redefined.

## Added in 1.0.0

27 skills, chosen from the gap list in [roadmap.md](roadmap.md). Library versions were checked on 2026-12-30.

| Skill | Area | requires | One line |
| --- | --- | --- | --- |
| ✅ `fe-a11y-testing` | accessibility | web | Plans and runs accessibility tests - axe in component and end-to-end tests for each state, keyboard walkthroughs, screen reader checks with a script, zoom, contrast and forced colours - and writes findings with a WCAG criterion and a fix. |
| ✅ `fe-charts` | design | web | Chooses and builds charts that answer a question - line, bar, scatter or just a number, honest axes, direct labels, colours that work for everyone, small screens, a text and table alternative, and the right library. |
| ✅ `fe-color-system` | design | web | Builds a colour system with roles instead of loose hex values - an OKLCH palette, surfaces, text, borders, action and status colours, WCAG contrast worked out in the source, light and dark themes with color-scheme, and forced colours. |
| ✅ `fe-dashboards` | design | web | Designs dashboards that lead to a decision - few key figures with a comparison, a layout ordered by question, shared filters, charts and tables that link to the details, live data that does not jump, and fast loading. |
| ✅ `fe-data-tables` | design | web | Builds data tables people can compare, sort, select and use on a phone - column choice and alignment, numbers, sticky headers, sorting, row actions, bulk selection, pagination, long lists and TanStack Table 9. |
| ✅ `fe-design-tokens` | design | web | Structures design tokens that survive a second theme - palette, role and component tiers, names, the DTCG 2025.10 file format, builds to CSS custom properties and Tailwind, themes, deprecation and checks for unknown tokens. |
| ✅ `fe-form-ux` | design | web | Designs forms that people finish - fewer questions, one column, clear labels and hints, the right moment for validation, error summaries, long forms in steps, a page to check the answers, and input that is never lost. |
| ✅ `fe-microcopy` | design | web | Writes the words of an interface - buttons, links, labels, hints, errors, empty states, confirmations, dates and numbers - short, concrete, polite and ready for translation. |
| ✅ `fe-navigation` | design | web | Plans and builds navigation people understand - site menus, app sidebars, breadcrumbs, tabs or links, pagination, the current page, mobile menus and skip links, with the right HTML for each. |
| ✅ `fe-onboarding` | design | web | Leads new people to their first useful result - short sign-up, value before registration, example data, help in place instead of tours, permission requests at the right moment, and progress that is remembered. |
| ✅ `fe-search-ux` | design | web | Designs and builds search that finds things - the search field, suggestions while typing, result lists, sorting, filters with counts, active filter chips, and helpful pages when nothing matches. |
| ✅ `fe-typography` | design | web | Sets type that is easy to read and shows structure - a small scale of sizes, line height, line length, weights, typeface choice and pairing, balanced headings, tabular figures and type for several languages. |
| ✅ `fe-ui-craft` | design | web | Gives a screen clear hierarchy, consistent spacing and a look of its own - one main action, grouping by distance, alignment, real content, restrained decoration and none of the stock look of generated pages. |
| ✅ `fe-ui-states` | design | web | Designs every state of a view, not only the happy one - empty, loading, partial, error, offline, success and destructive actions - with texts that help, skeletons, retries, undo and announcements for screen readers. |
| ✅ `fe-mobile` | foundations | web | Makes web pages comfortable on a phone - thumb reach, tap size and spacing, the on-screen keyboard, safe areas and notches, bottom sheets, gestures with tap alternatives, no zoom on focus, and scroll behaviour. |
| ✅ `fe-bits-ui` | frameworks | bits-ui | Builds accessible Svelte 5 components on Bits UI 2 - part structure, the child snippet, floating content with wrapperProps, controlled state, transitions, styling by data attributes, dates and shadcn-svelte. |
| ✅ `fe-component-libraries` | frameworks | base-ui radix shadcn bits-ui reka-ui kobalte | Chooses and wires headless component libraries - Base UI, Radix, shadcn/ui, Bits UI, Reka UI, Kobalte, React Aria, Ark, Angular Aria - and decides when native HTML is enough. Covers composition with render, asChild and child, state attributes, portals and stacking. |
| ✅ `fe-kobalte` | frameworks | kobalte | Builds accessible Solid components on Kobalte - part structure, the polymorphic as prop, controlled state, form controls with descriptions and errors, styling by data attributes, and which version fits Solid 1 or 2. |
| ✅ `fe-qwik` | frameworks | qwik | Writes and reviews Qwik components that start without hydration - signals and stores, dollar functions and what they may capture, tasks, computed async values, route loaders and actions, and the move from version 1 to 2. |
| ✅ `fe-reka-ui` | frameworks | reka-ui | Builds accessible Vue 3 and Nuxt components on Reka UI (formerly Radix Vue) - part structure, as and as-child, v-model, portals, wrappers with useForwardPropsEmits, styling by data attributes and SSR ids. |
| ✅ `fe-shadcn` | frameworks | shadcn | Works with shadcn/ui as code you own - components.json, adding and updating components, Base UI or Radix underneath, theme variables, variants with cva, forms, icon buttons, and keeping local edits when upstream changes. |
| ✅ `fe-solid` | frameworks | solid | Writes and reviews Solid 2 components and moves Solid 1 code forward - signals and memos, props without destructuring, split effects, For and Show, async memos with Loading and Errored, stores, actions, refs and tests with flush. |
| ✅ `fe-perf-budgets` | performance | web | Turns speed into numbers a build can check - budgets for JavaScript, images, fonts, LCP, INP and CLS, size-limit and Lighthouse CI, field data with web-vitals, and what to do when a budget breaks. |
| ✅ `fe-pwa` | quality | pwa | Makes a site installable and dependable offline - web app manifest, icons, service worker strategy, updates without stale pages, an offline page, install and push prompts at the right moment. |
| ✅ `fe-structured-data` | quality | web | Adds JSON-LD that matches the page - Organization, Article, Product, BreadcrumbList, Event, LocalBusiness, SoftwareApplication, Video, JobPosting and Q&A - with the properties search engines require, valid script output in each framework, and tests. |
| ✅ `fe-visual-testing` | quality | playwright storybook cypress | Sets up screenshot tests that find real changes and stay quiet otherwise - which states to picture, fixed data, time, fonts and motion, one rendering environment, thresholds, reviewing and updating baselines with Playwright or Storybook. |
| ✅ `fe-design-review` | workflow | web | Reviews the look and use of a finished screen - runs the review command, measures how many sizes, colours and distances the code uses, looks at pictures at two widths, and writes a short ranked list of fixes. |

## Added in 1.1.0

| Skill | Area | requires | One line |
| --- | --- | --- | --- |
| ✅ `fe-ark-ui` | frameworks | ark-ui | Builds components on Ark UI for React, Vue, Svelte and Solid - parts and Root, asChild, styling by data-scope and data-part, layers with --layer-index, collections for lists, hooks with RootProvider. |
| ✅ `fe-react-aria` | frameworks | react-aria | Builds accessible React components on React Aria Components - labels, slots, render props, states by data attributes, collections and selection, forms with server errors, dates and locales. |
| ✅ `fe-headless-ui` | frameworks | headlessui | Builds menus, dialogs, list boxes, comboboxes and form fields on Headless UI for React and Vue with Tailwind CSS - controlled dialogs, anchor positioning, data attributes, transitions, Field and Label. |
| ✅ `fe-angular-aria` | frameworks | angular-aria | Builds accessible custom widgets in Angular with the headless directives of @angular/aria - listbox, combobox, select, menu, tabs, tree, grid, toolbar and accordion - with your own markup and styles. |
| ✅ `fe-primevue` | frameworks | primevue | Builds Vue and Nuxt screens with PrimeVue 5 - presets and design tokens with definePreset, dark mode, CSS layers, pass-through, unstyled mode, forms with resolvers, DataTable, and the renamed components. |
| ✅ `fe-vuetify` | frameworks | vuetify | Builds Vue and Nuxt screens with Vuetify 4 - themes and colours, global defaults, blueprints, cascade layers, activator slots, forms and rules, data tables, and the move from Vuetify 3. |
| ✅ `fe-react-native` | frameworks | react-native | Builds React Native and Expo screens that are fast and accessible - Pressable with role and label, text scaling, safe areas, FlatList, keyboard, reduced motion, platform habits. |
| ✅ `fe-email-html` | foundations | email | Writes HTML emails that survive Gmail, Outlook and Apple Mail - table layout, inline styles, dark mode, preview line, real text buttons, plain text part, React Email and MJML. |
