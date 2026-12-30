<p align="center">
  <a href="https://skills.dawidolko.pl"><img src="docs/media/banner.svg" alt="Frontend Skills: fits accessible, responsive and fast front-end practice to your stack, for every coding agent" width="100%"></a>
</p>

<h1 align="center">Frontend Skills for AI coding agents</h1>

<p align="center">
  <strong>Claude Code, Codex, Cursor, Copilot, Gemini CLI and 12 more learn your front-end project, build accessible, consistent and fast interfaces, and check their own work: with the rule, the line and the source.</strong>
</p>

```sh
npx github:dawidolko/frontend-skills init
```

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/licence-MIT-8a00ad" alt="Licence: MIT"></a>
  <img src="https://img.shields.io/badge/node-%E2%89%A5%2020-8a00ad" alt="Node.js 20 or newer">
  <img src="https://img.shields.io/badge/runtime%20deps-0-8a00ad" alt="Runtime dependencies: 0">
  <a href="https://skills.dawidolko.pl/skills/"><img src="https://img.shields.io/badge/skills-79-2a1733" alt="79 skills"></a>
  <a href="https://skills.dawidolko.pl/rules/"><img src="https://img.shields.io/badge/rules-379-2a1733" alt="379 rules"></a>
  <a href="#supported-agents"><img src="https://img.shields.io/badge/agents-17-2a1733" alt="17 coding agents"></a>
</p>

<p align="center">
  <a href="https://skills.dawidolko.pl"><b>Website</b></a> ·
  <a href="https://skills.dawidolko.pl/check/"><b>Check code in the browser</b></a> ·
  <a href="https://skills.dawidolko.pl/rules/"><b>Rule dictionary</b></a> ·
  <a href="docs/commands/README.md">Commands</a> ·
  <a href="https://skills.dawidolko.pl/how-it-works/">How it works</a> ·
  <a href="README.pl.md">Polski</a>
</p>

---

**Before.** An ordinary form, the kind a generator writes ([whole file](fixtures/showcase/before/newsletter.html)):

```html
<img src="workshop.jpg">
<input class="field" type="email" name="email" placeholder="Email">
<p class="hint">One letter a month.</p>                              <!-- #9ca3af on white, 11px -->
<div class="send" onclick="this.closest('form').submit()">Submit</div>
<p>Read our <a href="/privacy">here</a>.</p>
```

<!-- run: audit | in: fixtures/showcase/before -->
```text
$ npx github:dawidolko/frontend-skills audit
1 file, 155 rules: 3 critical, 4 serious, 5 moderate, 2 minor.
  critical a11y/img-alt  1× (first: newsletter.html:15)
  critical a11y/input-label  1× (first: newsletter.html:17)
  critical a11y/zoom-not-blocked  1× (first: newsletter.html:6)
  serious  a11y/contrast-literal  2× (first: newsletter.html:9)
  serious  a11y/html-lang  1× (first: newsletter.html:2)
1 of them can be fixed without a decision: audit --fix (--dry-run shows the changes first).
Report: frontend-report.md
Explain a rule: frontend-skills explain a11y/img-alt
Failed: findings at serious or above.
```

**After.** The same form with the findings fixed ([whole file](fixtures/showcase/after/newsletter.html)):

```html
<img src="workshop.jpg" alt="Two people repair a wooden chair" width="640" height="400">
<label for="email">Email</label>
<input class="field" id="email" type="email" name="email" autocomplete="email" aria-describedby="hint" required>
<p class="hint" id="hint">One letter a month.</p>                    <!-- #4b5563 on white, 14px -->
<button class="send" type="submit">Send me the letter</button>
<p>Read our <a href="/privacy">privacy notice</a>.</p>
```

<!-- run: audit | in: fixtures/showcase/after -->
```text
$ npx github:dawidolko/frontend-skills audit
1 file, 155 rules: 0 critical, 0 serious, 0 moderate, 0 minor.
Report: frontend-report.md
Passed: nothing at serious or above.
```

The output is real; `npm run docs` runs it again on every change. [Paste your own code](https://skills.dawidolko.pl/check/) to try the engine in the browser, with nothing installed and nothing sent.

**What your agent gets**

- **Skills** for the job at hand: [79 of them](docs/skills/README.md), from [visual hierarchy](docs/skills/fe-ui-craft.md), [form UX](docs/skills/fe-form-ux.md) and [empty and error states](docs/skills/fe-ui-states.md) to [dialogs](docs/skills/fe-a11y-dialog.md), [Core Web Vitals](docs/skills/fe-core-web-vitals.md) and [structured data](docs/skills/fe-structured-data.md); for React, Next.js, Vue, Nuxt, Angular, Svelte, Astro, Solid, Qwik, Tailwind, shadcn/ui, Base UI, Radix, Bits UI, Reka UI and Kobalte.
- **Rules** with an id, a reason, a fix and a public source: [379 of them](docs/rules.md), 255 checked in your source without a browser.
- **Your conventions first**: your `rem()` function, icon font, tokens and the lessons you confirm win over any skill.

It is free, MIT-licensed, has no runtime dependencies and sends nothing. It helps you work towards WCAG 2.2 AA, good Lighthouse results and layouts that hold from 320 px up. Automated checks find only part of the problems; the report says which parts need a person.

## Contents

- [Quick start](#quick-start)
- [What happens](#what-happens)
- [Recordings](#recordings)
- [An example report](#an-example-report)
- [Supported agents](#supported-agents)
- [The dictionary, and how rules adapt to your project](#the-dictionary-and-how-rules-adapt-to-your-project)
- [An existing project](#an-existing-project)
- [Commands](#commands)
- [Token cost](#token-cost)
- [What automated checks cannot do](#what-automated-checks-cannot-do)
- [FAQ](#faq)
- [Contributing](#contributing)
- [Licence](#licence) · [Author](#author)

## Quick start

In the root of your front-end project (Node.js 20 or newer):

```sh
npx github:dawidolko/frontend-skills init
```

No account, no install, no build step: `npx` runs the command straight from this repository. Add `--dry-run` to see the plan without writing anything, and `uninstall` removes everything it wrote.

## What happens

1. **It learns the project.** Frameworks and their installed versions, TypeScript, styling, testing, build and lint tools, workspaces of a monorepo, a plain HTML site, and your own conventions (a px-to-rem function, an icon font, design tokens). The result is `.frontend-skills/profile.json`, which you commit.
2. **It installs the skills that fit, for every agent you use.** It finds the agents already set up in the project (or takes `--agents claude,cursor,copilot`), picks the fewest skills folders that every agent reads, writes glob-scoped rule files where an agent supports them (so a CSS rule is not loaded while you edit a test), and adds one short marked block to `AGENTS.md`, `CLAUDE.md` or `GEMINI.md`. Nothing you wrote is overwritten; every written file is recorded.
3. **It audits your source and writes a report.** Static checks run on HTML, JSX and TSX, Vue, Svelte, Astro and Angular templates, CSS, SCSS and Less. Each finding has its rule id, `file:line`, why it matters, a fix and a source. `frontend-report.md` is for you; `audit --json` is condensed for agents.

From then on your agent reads the profile and the skills before it writes front-end code, runs `audit --changed` after a change, and names rule ids in reviews.

## Recordings

Real sessions on [`fixtures/projects/react-vite`](fixtures/projects/react-vite), a small React, TypeScript and Tailwind project with a few typical mistakes. Recorded with a script that runs the command, keeps its real output and timing, and draws it as an animated SVG (with reduced motion, the final screen is shown).

**`init`**: detects React 19, TypeScript and Tailwind, finds Claude Code and Cursor, installs 61 of the 79 skills into one folder both read, and runs the first audit.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="https://skills.dawidolko.pl/media/init.png">
  <img src="https://skills.dawidolko.pl/media/init.svg" alt="Terminal: frontend-skills init detects react 19.3.1, typescript 7.0.2, tailwind, vitest and testing-library, installs 61 skills for Claude Code and Cursor into .claude/skills, writes 245 files, updates CLAUDE.md and runs the first audit: 2 critical, 3 serious, 4 moderate, 5 minor findings." width="100%">
</picture>

**`audit`**: counts by severity, the rules found most, where the report is. The exit code is 1 because something is at `serious` or above, so CI can stop on it.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="https://skills.dawidolko.pl/media/audit.png">
  <img src="https://skills.dawidolko.pl/media/audit.svg" alt="Terminal: frontend-skills audit reads 3 files with 179 rules and reports a11y/img-alt and a11y/input-label as critical, a11y/focus-visible and a11y/no-click-on-static as serious, js/asset-import as moderate, each with its first file and line." width="100%">
</picture>

**`explain a11y/img-alt`**: the rule in full, the same text the report, the agents and the website use.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="https://skills.dawidolko.pl/media/explain.png">
  <img src="https://skills.dawidolko.pl/media/explain.svg" alt="Terminal: frontend-skills explain a11y/img-alt prints the rule (critical, static, WCAG 1.1.1 level A), why it matters, how to fix it, bad and good examples, three sources and the skill that teaches it." width="100%">
</picture>

Static images: [init](https://skills.dawidolko.pl/media/init.png) · [audit](https://skills.dawidolko.pl/media/audit.png) · [explain](https://skills.dawidolko.pl/media/explain.png).

## An example report

An excerpt of the `frontend-report.md` that the recording above wrote:

````markdown
# Front-end report

Project: `shop` · 2026-12-30 · 3 files read, 179 static rules run.

| critical | serious | moderate | minor |
| ---: | ---: | ---: | ---: |
| 2 | 3 | 4 | 5 |

**Result: findings at `serious` or above.**

Automated checks find only part of the problems; the checklist at the end needs a person.

## Critical

### `a11y/img-alt` Every img and area element has an alt attribute; a decorative image has alt="".

Why: Without alt, a screen reader announces the file name or nothing, and the image's meaning is lost; when the image fails to load, nothing replaces it.

Fix: Describe what the image says in this context (`alt="Revenue grew 20% in 2026"`), not what it looks like. For an image that only decorates, write `alt=""` so assistive technology skips it. […]

Sources: [WCAG 2.2, Understanding SC 1.1.1 Non-text Content](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html) · [MDN, the img element (alt)](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img) · […]

- `src/App.tsx:8` <img> has no alt attribute; describe it, or use alt="" if it is decorative.

## Serious

### `a11y/focus-visible` Never remove the focus outline without drawing a visible replacement for keyboard focus.
[…]
- `src/App.tsx:16` outline-none removes the focus indicator; add a focus-visible:ring-* or focus-visible:outline-* class.
- `src/app.css:9` "a:focus" removes the focus outline with no visible replacement.
````

The full report ends with what was not checked: the rules that need a rendered page (run `audit --url http://localhost:5173` for those) and the manual rules of the installed skills as a checklist.

For agents, `audit --json` prints one entry per rule and no prose beyond the fix (shortened here):

```json
{"v":1,"failOn":"serious","failed":true,"counts":{"critical":2,"serious":3,"moderate":4,"minor":5},"rules":{"a11y/img-alt":{"s":"critical","fix":"Describe what the image says in this context (alt=\"Revenue grew 20% in 2026\"), not what it looks like.","at":["src/App.tsx:8"]},"a11y/focus-visible":{"s":"serious","fix":"Style :focus-visible instead of removing focus styles: …","at":["src/App.tsx:16","src/app.css:9"]}, …}}
```

## Supported agents

Every agent gets the same skills, written once and converted to the format it documents. The formats were checked on each vendor's documentation on 2026-11-11; [`docs/agents.md`](docs/agents.md) has the sources and the limits.

| Agent | `--agents` id | Skills folder | Rules scoped to files | Always-on file |
| --- | --- | --- | --- | --- |
| Claude Code | `claude` | `.claude/skills/` | `.claude/rules/*.md` (`paths`) | `CLAUDE.md` |
| OpenAI Codex | `codex` | `.agents/skills/` | none | `AGENTS.md` |
| Cursor | `cursor` | `.agents/skills/`, `.cursor/skills/`, `.claude/skills/` | `.cursor/rules/*.mdc` (`globs`) | `AGENTS.md` |
| GitHub Copilot | `copilot` | `.github/skills/`, `.claude/skills/`, `.agents/skills/` | `.github/instructions/*.instructions.md` (`applyTo`) | `AGENTS.md` |
| Gemini CLI | `gemini` | `.agents/skills/`, `.gemini/skills/` | none | `GEMINI.md` |
| Antigravity CLI | `antigravity` | `.agents/skills/` | `.agents/rules/*.md` (`trigger: glob`) | `AGENTS.md` |
| Devin and Windsurf | `devin` (`windsurf`) | `.agents/skills/`, `.devin/skills/` | `.devin/rules/*.md` (`trigger: glob`) | `AGENTS.md` |
| OpenCode | `opencode` | `.opencode/skills/`, `.claude/skills/`, `.agents/skills/` | none | `AGENTS.md` |
| Cline | `cline` | `.cline/skills/`, `.claude/skills/` | `.clinerules/*.md` (`paths`) | `AGENTS.md` |
| Zed | `zed` | `.agents/skills/` | none | first of its list, e.g. `AGENTS.md` |
| JetBrains Junie | `junie` | `.junie/skills/`, `.agents/skills/` (trusted projects) | none | `AGENTS.md` |
| Kiro | `kiro` | `.kiro/skills/` | `.kiro/steering/*.md` (`fileMatch`) | `AGENTS.md` |
| Augment | `augment` | `.augment/skills/`, `.claude/skills/`, `.agents/skills/` | not documented | `AGENTS.md` |
| Trae | `trae` | `.trae/skills/` | `.trae/rules/*.md` (`globs`) | `AGENTS.md` (when enabled) |
| Continue | `continue` | none | `.continue/rules/*.md` (`globs`) | none |
| Amazon Q Developer | `amazonq` | none | `.amazonq/rules/*.md` (always applied) | none |
| Aider | `aider` | none | none | `CONVENTIONS.md` via `.aider.conf.yml` |

When several agents read the same folder, one copy serves them all; when a duplicate cannot be avoided (for example Cursor reads both `.agents/skills/` and `.claude/skills/`), the plan and `doctor` say so. Agents without skills get short files that point to the one copy.

## The dictionary, and how rules adapt to your project

Every rule has an id such as `a11y/img-alt`, `css/rem-helper` or `perf/lcp-image-priority`, one sentence, a severity (`critical`, `serious`, `moderate`, `minor`, the scale axe-core uses) and at least one source: WCAG 2.2 with the success criterion, WAI-ARIA Authoring Practices, the WHATWG and W3C specifications, MDN, web.dev, the framework's own docs or the W3Schools style guides. The prose is our own; the source is linked. The same id is used in skills, findings, `explain`, reviews and the [website's dictionary](https://skills.dawidolko.pl/rules/), so a person and an agent always talk about the same thing.

Today: **379 rules** in 28 areas (255 checked in the source, 20 in the browser, 104 reviewed by a person or the agent; [all of them](docs/rules.md)) and **79 skills** ([all of them](docs/skills/README.md)): design and UX (visual craft, typography, colour, tokens, states, forms, navigation, search, onboarding, interface text, tables, charts, dashboards), accessibility (core, ARIA, keyboard, forms, dialogs, menus, tabs and accordions, comboboxes, tables, media, carousels and toasts, visual design, testing), foundations (HTML, forms, popovers and overlays, JavaScript, TypeScript, responsive layout, mobile), styling (CSS architecture, layout, modern CSS, Sass, Tailwind, icons, motion), performance (Core Web Vitals, Lighthouse, delivery, fonts, images, page transitions and prerendering, budgets), quality (security, SEO metadata, structured data, internationalisation, testing, visual tests, installable apps, tooling), frameworks (React, Next.js, Vue, Nuxt, Angular, Svelte, SvelteKit, Astro, Solid, Qwik, web components, component libraries, data fetching, state) and workflow (audit, fix, review, design review, learn, component).

**Rules follow your project's own tools.** `init` records helpers it finds, and the rules that depend on one name it in their fix. On [`fixtures/projects/scss-helpers`](fixtures/projects/scss-helpers), which has a `rem-calc()` Sass function and a Fantasticon icon font with the prefix `ico-`, the always-on block every agent reads gets:

```markdown
### This project

- Sizes: write rem with `rem-calc()` (defined in `src/styles/_functions.scss`), not raw px.
- Icons: use the generated classes `ico-<name>`; add a new icon as an SVG in `src/icons` and rebuild (fantasticon).
- Design tokens (style-dictionary): take colours, spacing and type from `tokens/color.tokens.json`; never hard-code them.
```

and the audit speaks the project's language:

```text
minor  css/rem-helper      src/styles/main.scss:12  padding: 24px uses px; write rem-calc(24px) like the rest of the project.
minor  html/project-icons  index.html:9             This icon is an image file; use the generated class "ico-close" with aria-hidden="true".
```

Detected helpers: a px-to-rem function (`rem-calc`, `rem`, `to-rem`, `px-to-rem`…), a px-to-rem build step, an icon font or SVG sprite build, design token files and custom properties. If one was missed or is wrong, edit `profile.helpers` and set `"source": "person"`; your entry survives later runs. Lessons you confirm (`learn --lesson "…"`) go to `.frontend-skills/lessons.md`, which every skill reads first.

## An existing project

A project that never had an audit starts with a long list, and nobody fixes 300 findings in one afternoon. Three options keep the audit useful from the first day:

```sh
npx github:dawidolko/frontend-skills audit --lines --base main     # only what this branch added or edited
npx github:dawidolko/frontend-skills audit --update-baseline       # accept today's findings, fail only on new ones
npx github:dawidolko/frontend-skills audit --sarif frontend.sarif  # for GitHub code scanning and editor viewers
```

The baseline is one file, `.frontend-skills/baseline.json`, that you commit. It remembers each finding by the text of its line, so moving code around keeps old findings quiet and editing the line brings them back. `--no-baseline` shows everything again. To check one file with nothing installed, paste it on [skills.dawidolko.pl/check](https://skills.dawidolko.pl/check/): the same engine runs in your browser and the code stays there.

## Commands

Each has [a page with real output](docs/commands/README.md). All take `--cwd <dir>` and `--help`; `--json` gives machine output where it makes sense.

| Command | What it does |
| --- | --- |
| [`init`](docs/commands/init.md) | Detect the stack and the agents, write the profile, show the plan, install, run the first audit. `--agents a,b`, `--only design,fe-react`, `--without <area>`, `--format skills\|rules\|both`, `--dry-run`, `--yes`. |
| [`audit [path]`](docs/commands/audit.md) | Check the source and write `frontend-report.md`. `--changed` (only files changed against `--base`), `--lines` (only findings on lines you added or edited), `--update-baseline`, `--sarif <file>`, `--json`, `--fail-on <level>`, `--url <address>` for Lighthouse and axe-core on a running page (fetched only after you agree). |
| [`review [path]`](docs/commands/review.md) | Take stock of the look: font sizes, distances, colours, radii, shadows, layers and durations in use, nearly equal colours, signs of a stock look, and what a person should ask. |
| [`contrast <text> <background>`](docs/commands/contrast.md) | The WCAG ratio of two colours and the nearest pair that passes. |
| [`search <words>`](docs/commands/search.md) | Find rules and skills without knowing their id. |
| [`explain <rule or skill>`](docs/commands/explain.md) | The rule: why, fix, examples, sources. Or the skill: what it tells the agent. |
| [`list`](docs/commands/list.md) | The skills that fit this project with their token cost; `--all` for every skill, `--rules` for the dictionary. |
| [`learn`](docs/commands/learn.md) | Re-detect the stack after it changed, or record a confirmed lesson with `--lesson`. |
| [`doctor`](docs/commands/doctor.md) | Per agent: which files exist, whether they are current, duplicates. Exit 1 when something is missing or stale. |
| [`update`](docs/commands/update.md) | Re-install the recorded selection from the current version; files you changed are kept and listed. |
| [`uninstall`](docs/commands/uninstall.md) | Remove exactly what the install record lists; a file you edited is kept. |
| [`tokens`](docs/commands/tokens.md) | The estimated token cost of what is installed. |
| [`new rule`, `new skill`](docs/commands/new.md) | For contributors: scaffold the files. |

Exit codes of `audit`: `0` nothing at or above `--fail-on` (default `serious`), `1` something is, `2` a usage error, `3` a requested tool is not available.

## Token cost

What an agent always pays for is the list of skill names and descriptions plus the instruction block; a skill's body is loaded only when the agent uses it, and its reference file only when a step needs it. The budgets are enforced by `npm run check`: at most 400 characters per description, 1,800 tokens per `SKILL.md`, 250 tokens for the instruction block.

Measured on 2026-12-30 on `fixtures/projects/react-vite` after `init` (Claude Code and Cursor, 61 skills), with `npx github:dawidolko/frontend-skills tokens`:

| What | When it is loaded | Tokens |
| --- | --- | ---: |
| 61 skill listings + instruction block | always, per agent | ~5,217 (~5,082 + ~135) |
| the same with `--without design` (48 skills) | always, per agent | ~4,217 |
| one glob-scoped rule file | while a matching file is open | ~433 |
| one skill body | when the agent uses the skill | ~587 to ~1,157 |
| one reference file | when a step needs it | ~712 to ~2,711 |
| all 79 skill listings | if every skill were installed | ~6,498 |

The numbers come from the command's own estimator, calibrated on the o200k tokenizer (total error 3.2% on this repository's Markdown; method in [`docs/tokens.md`](docs/tokens.md)). Other models' tokenizers count somewhat differently, so use them to compare, not to predict a bill. `tokens --all` prints the cost of every skill in the package; `--only` and `--without` keep out what you do not need.

## What automated checks cannot do

The static audit reports only what the source proves; a false positive costs more trust than a missed finding. That leaves three kinds of problems:

| Found in the source (`audit`) | Needs a rendered page (`audit --url`) | Needs a person |
| --- | --- | --- |
| Missing `alt`, `lang`, title, viewport; zoom blocked; positive `tabindex`; click handlers on static elements; unlabeled fields; removed focus outlines; images without size; render-blocking scripts; fonts without `font-display`; oversized images; contrast of colours that one CSS rule sets together | Contrast through the cascade, names computed through components, landmarks and headings of the final DOM, focus order, target size, Lighthouse performance (LCP, CLS, TBT), SEO and best practices | Whether alt text says the right thing, error messages, reading order, keyboard traps in custom widgets, what a screen reader announces, cognitive load |

A clean audit does not mean a page conforms to WCAG. The report lists the manual checks of the installed skills so they are not forgotten.

## FAQ

**Does it send my code anywhere?**
No. There is no telemetry and no network call, except what you start yourself: `npx` fetching the command, and `audit --url`, which asks before it downloads Lighthouse and axe-core into a cache outside your project.

**Will it overwrite my files?**
No. Shared files such as `AGENTS.md` get one block between `<!-- frontend-skills:start -->` and `<!-- frontend-skills:end -->`; text outside it is never touched. Every file it writes is recorded with its hash, `update` skips files you changed, and `uninstall` removes only what still matches.

**Which projects does it understand?**
React, Next.js, Vue, Nuxt, Angular, Svelte, SvelteKit, Astro, Solid, Qwik, web components and plain HTML sites; Base UI, Radix, shadcn/ui, Bits UI, Reka UI and Kobalte; CSS, Sass, Less and Tailwind; npm, pnpm, Yarn, Lerna and Nx workspaces. A folder with no `package.json` is treated as a plain site.

**Can I silence a finding?**
Write `fs-ignore <rule id>` in a comment on the line or the line above, or list the id under `audit.ignore` in the profile (paths under `audit.exclude`).

**Can I run it in CI?**
Yes: `npx github:dawidolko/frontend-skills audit --changed --base origin/main --fail-on serious`. The exit code tells the job whether to fail; `--json` gives a compact result.

**Why does an agent list a skill twice?**
Some agents read more than one skills folder. The installer picks the fewest folders and warns when a duplicate is unavoidable; `--agents` with fewer agents or `--format rules` avoids it.

**Will it change the look of my project?**
No. The design skills tell the agent to read two of your screens first and to keep your tokens, sizes and words. A new direction is something you ask for.

**How is this different from a linter?**
A linter checks what was written. This also tells the agent how to write it, in the format of 17 agents, covers what no linter can see (states, words, hierarchy, keyboard paths) as questions for a review, and needs no configuration. Keep ESLint, Biome or Stylelint next to it.

**Is it free?**
Yes, under the MIT licence, with no account.

## Contributing

Issues and pull requests are welcome. The command has no runtime dependencies and no build step; development uses Node.js 22 or newer.

```sh
npm ci
npm run check            # Biome, the skill and rule validator, headers, links, token estimate, all tests
node cli/index.mjs --help
```

**Adding a rule** (details and templates in [`docs/authoring.md`](docs/authoring.md)):

1. Search for an existing id first: `node cli/index.mjs list --rules`.
2. `node cli/index.mjs new rule <area>/<name> --static` creates the files. Fill in `rule.md` with `id`, `title` (one sentence), `severity`, `check`, `applies`, at least one source from a public standard or the vendor's documentation, and the `skill` that teaches it; then `## Why`, `## Fix` and `## Examples` in your own words.
3. For `check: static`, add `check.mjs` (report only what the source proves) and `fixtures/bad.<ext>` and `fixtures/good.<ext>`; the good file holds the tricky cases the check must accept.
4. Add the id to the owning skill's `metadata.rules` and, if it matters enough, to its `## Rules` digest.
5. Run `npm run check` and never raise a budget or weaken a check to pass.

How it is built: [`docs/architecture.md`](docs/architecture.md). What is missing and what comes next: [`docs/roadmap.md`](docs/roadmap.md).

If it helped you, a star makes it easier for others to find.

## Licence

[MIT](LICENSE).

## Author

Made by [Dawid Olko](https://dawidolko.pl). Website: [skills.dawidolko.pl](https://skills.dawidolko.pl).
