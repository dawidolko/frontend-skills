# Changelog

All notable changes are listed here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- **`design` knows more products**: a trading screen, a language course and a home for sale have their own content, first screen and sections.
- **The example pages of `design` show real photographs.** A shop, a festival, a house to rent, a restaurant, a shelter, a flat, a new building, a portfolio, a magazine, a running club, a radio and a language school open with pictures that are free to use, and each page names their authors. The command writes the pictures to `photos/` next to `preview.html`.
- **The reference of `fe-ui-craft` has a table for composition**: what people come to do decides between a table, pictures, a list, steps or text.

### Changed

- **The pages `design` makes are no longer one template in other colours.** Each product has its own order of sections and its own forms, from rows with prices to a board or a plan. Nothing that a page sells or shows is drawn any more. Errors appear only in the part that shows states, and a dark brief opens dark.
- **The worked examples of 13 design skills are complete pieces of interface** with their own styles, so the bad and the good version can be opened, compared and measured.
- **The website shows the worked examples live**, the bad and the good version side by side, on the page of each skill. The list of pages beside the text uses the full height of the window, has a thin scrollbar, opens one group at a time and keeps its place between pages.

### Fixed

- Pages made by `design` no longer scroll sideways at 320 pixels when they show code, a trace or a board.

## [1.1.0] - 2026-12-31

### Added

- **Styles inside scripts are audited**: styled-components, Emotion, Linaria, Goober, Lit, vanilla-extract and StyleX, as templates and as objects. The rules for CSS read them like a stylesheet, contrast included; a value decided at run time is never reported.
- **`.ts` files are read** by the rules that look at code, so stores, hooks and modules are no longer skipped.
- **`review` resolves Tailwind**: `p-4`, `text-tiny` or `bg-brand` count with the value your `@theme` or `tailwind.config` gives them, apart from what is written by hand.
- **Eight skills**: `fe-ark-ui`, `fe-react-aria`, `fe-headless-ui`, `fe-angular-aria`, `fe-primevue`, `fe-vuetify`, `fe-react-native` and `fe-email-html`. Each is installed only when the project uses that library, platform or kind of file.
- **16 rules**: seven for React Native, five for HTML emails and four for component libraries.
- **A worked example in every skill**: a task, the usual wrong answer, a good one, the reasons and a checklist with a command to run. A test runs the audit on both blocks, so an example cannot claim a finding that the audit does not report.

### Changed

- The audit names the files over 2 MB that it did not read, in the summary, the report and the JSON output. Before, it passed them in silence.
- The rules for the description and the viewport of a page no longer look at HTML emails.
- `new skill` also creates the worked example, and the validator asks for one.

### Fixed

- `css/rem-units` no longer reports a size that a Sass function already converts, such as `tools.rem(15px)`.
- `perf/font-display` no longer reports a font face with only `local()` sources, which downloads nothing.

## [1.0.1] - 2026-12-31

### Fixed

- `audit` and `review` no longer stop with "Maximum call stack size exceeded" on a page whose `<style>` holds a very large number of rules, and `review` no longer does on such a style sheet.
- A check that reads the whole project and fails is now reported as `tooling/check-error`, like a check of one file. Before, it ended the audit, so nothing was reported at all.

## [1.0.0] - 2026-12-30

79 skills (52 before) and 379 rules (288 before). The new ones are mostly about what a linter cannot teach: how a screen looks, reads and behaves.

### Moving from 0.2.0

- Nothing was removed or renamed: every command, option, rule id and file format of 0.2.0 still works, and an old profile needs no change.
- **`init` installs more skills.** On the React sample project it is 61 where it was 43, and the listings an agent always loads grow from about 3,682 to about 5,082 tokens. `init --without design` leaves the design and UX skills out; `init --only fe-react,accessibility` takes only what you name.
- A relative `--report` or `--sarif` path must stay inside the project now. To write elsewhere, give an absolute path.
- `update` renews the skills you already have. Run `learn` or `init` to get the new ones.
- **New rules can report old code.** To fail only on new findings, run `audit --update-baseline` once after the update and commit the file.
- The `solid` rules are written for Solid 2; those that would be wrong on Solid 1 stay quiet there.

### Added

- **`design "<brief>"`** turns one line, such as "clinic booking, calm, for older people", into a design system: a direction with its reasons and two others to choose from, colours for light and dark, a type pairing, spacing, `DESIGN.md` for the agent, CSS variables, tokens as JSON, a Tailwind CSS 4 theme, components for CSS, React or Vue, and a preview page with real content and all its states. It works without a model or a network, the same brief gives the same files, every pair of text and background is measured before a file is written, and a file changed by hand is never replaced.
- **A design library** behind it, readable with `search` and `explain`: 60 colour systems, 51 type pairings of free fonts whose files were checked for the Polish signs, 24 styles with when not to use them, 44 page and section patterns, 20 chart choices and 32 examples of text for states. See [docs/design-library.md](docs/design-library.md).
- **`audit --fix`** applies the fixes that need no decision for 17 rules (button type, language, zoom, image sizes read from the files, embeds, fonts and more) and lists the others for you. `--dry-run` shows the changes as a diff. A file with uncommitted changes is left alone unless you add `--force`. Every value it writes is escaped, and files built to be slow are read in linear time.
- **`mcp`**, a server for the Model Context Protocol without dependencies: an agent can search the rules and the library, read them, audit the project or code that is not saved yet, measure contrast and make a design system. It only reads. One line adds it to Claude Code, Codex, VS Code or Cursor; see [docs/commands/mcp.md](docs/commands/mcp.md).
- **Claude Code plugins**: `/plugin install frontend-skills --marketplace dawidolko/frontend-skills`. Eight plugins hold all skills, so you load only the ones you need.
- **A GitHub Action** that audits a pull request and writes SARIF and the summary of the job. See [docs/plugins.md](docs/plugins.md).
- **The Studio** at [skills.dawidolko.pl/studio](https://skills.dawidolko.pl/studio/): type a brief and get the preview and the files in the browser, with nothing sent anywhere. The [library](https://skills.dawidolko.pl/library/) shows every colour system, type pairing and pattern with copy buttons.
- **Design and UX skills**: `fe-ui-craft`, `fe-typography`, `fe-color-system`, `fe-design-tokens`, `fe-ui-states`, `fe-form-ux`, `fe-navigation`, `fe-search-ux`, `fe-onboarding`, `fe-microcopy`, `fe-data-tables`, `fe-charts`, `fe-dashboards` and `fe-design-review`. They tell the agent to read the project's own screens first and to keep its look.
- **Component libraries**: `fe-component-libraries` (Base UI, Radix and how to choose), `fe-shadcn`, `fe-bits-ui`, `fe-reka-ui` and `fe-kobalte`, installed only when the project uses them.
- **Frameworks**: `fe-solid` (Solid 2, with a table for moving from Solid 1) and `fe-qwik`.
- **Quality**: `fe-structured-data`, `fe-pwa`, `fe-visual-testing`, `fe-a11y-testing`, `fe-perf-budgets` and `fe-mobile`.
- **`review`** takes stock of the look: every font size, distance, colour, radius, shadow, layer and duration in use, nearly equal colours, signs of a stock look, and the questions a person should answer.
- **`contrast <text> <background>`** gives the WCAG ratio of two colours in any CSS notation the engine reads, and the nearest pair that passes.
- **`search <words>`** finds rules and skills without an exact id, and **`explain`** now takes the name of a skill too.
- **`new rule`** and **`new skill`** create the files for a contribution.
- **`init --only` and `--without`** choose skills by name or area. The choice is kept in the profile; `learn` and `update` respect it.
- 91 rules in the new areas `design`, `ux`, `ui`, `solid` and `qwik` and in the existing ones; 47 of them are checked in the source, each with bad and good fixtures. Among them: contrast of colours that one CSS rule sets together (`a11y/contrast-literal`), typing errors in token and animation names (`css/token-typo`, `css/keyframes-typo`), nested interactive elements, duplicate ids, fields that make iOS zoom, emoji used as icons, placeholder text left in a page, and the properties Google requires per type of structured data.
- A page per [command](docs/commands/README.md) with real output, a page per [skill](docs/skills/README.md), an [index of every rule](docs/rules.md) and a [roadmap](docs/roadmap.md) with the gap list. `npm run docs` writes them and `npm run check` fails when they are out of date.

### Changed

- The README shows results first: six pages made by `design` from six briefs, a short film of the command, and one page written the usual way beside the same page on a design system. The pages are in `fixtures/showcase-page/`, a test counts their findings, and `tools/pictures.mjs` draws the moving pictures from the design engine. The long reference moved to [docs/reference.md](docs/reference.md) and [docs/reference.pl.md](docs/reference.pl.md).
- Baseline support notes refreshed on 2026-12-30.
- The report and the commands say "1 file", not "1 files".

### Security

- The report, the SARIF file and the baseline are never written through a symbolic link of the project.
- A file or a check that could not be read counts as critical (`tooling/check-error`), so a page cannot pass the gate by breaking the audit; the other rules still run on it.
- Helper names of the profile are cleaned wherever a text of a rule uses them.
- The audit reads only regular files whose real path lies inside the project, up to 8 MB each. Before, a symbolic link in the project or a path in a configuration file could make it open a file outside the project. Nothing read this way was sent anywhere.
- Text taken from the project (file names, values, versions, recorded paths) is printed on one line and without control characters, in every command, in the report and in the JSON output. Before, a file name with an escape sequence or a line break could change what the terminal showed.

### Fixed

- The Markdown report shows file names, messages and values of a project as plain text: none of them can become a picture, a tag, a table cell or a link behind other words. That holds for a name with a backslash before a pipe and for helper values of the profile that are lists or objects.

## [0.2.0] - 2026-12-22

### Added

- **Check code in the browser**: [skills.dawidolko.pl/check](https://skills.dawidolko.pl/check/) runs the audit engine of this repository on pasted HTML, JSX, Vue, Svelte, Astro, Angular, CSS, SCSS or Less, in the page, with nothing sent anywhere. `tools/bundle-engine.mjs` bundles `engine/core.mjs` and every check into one script, and a test proves it reports what the command reports on every fixture.
- **`audit --lines`**: only the findings on lines added or edited since `--base`, for pull requests and for agents that should fix what they wrote.
- **A baseline**: `audit --update-baseline` records today's findings in `.frontend-skills/baseline.json`; later audits report and fail only on new ones. Findings are remembered by the text of their line, so moved code stays quiet. `--no-baseline` shows everything.
- **`audit --sarif <file>`**: the findings as SARIF 2.1.0 for GitHub code scanning and editor viewers.
- 13 rules for newer platform features, each with a source, a check and fixtures: `css/closed-overlay-display`, `html/invoker-target`, `css/container-query-container`, `css/has-argument`, `css/starting-style-order`, `css/discrete-transition`, `css/property-descriptors`, `css/animation-timeline-order`, `css/view-transition-name-unique`, `perf/speculation-rules-valid`, `perf/speculation-rules-unsafe-url`, `perf/inp-not-fid` and `a11y/scroll-padding-sticky` (288 rules in all).
- Two skills: `fe-popovers` (popover, dialog, invoker buttons, anchor positioning, entry and exit animation) and `fe-page-transitions` (speculation rules, view transitions, the back/forward cache), 52 in all.

### Changed

- `--changed` and `--lines` compare with the point where the branch left `--base`, so work that landed on the base since then is not counted as yours.
- Baseline support data refreshed on 2026-12-22 (web-features 3.51.0): anchor positioning and cross-document view transitions are now Newly available, `light-dark()` is Widely available. `css/limited-needs-supports` keeps its meaning and says so.
- `fe-review` runs `audit --lines`; `fe-fix` never updates the baseline to make an audit pass.
- `init` mentions the baseline after a first audit with findings.

### Fixed

- Rules that look at the whole project (for example `css/light-dark-color-scheme`) saw only the changed files with `--changed` or a path and reported things defined elsewhere; they now see every file and report only inside the part you asked for.
- Closing the output early (`| head`) no longer prints an error.

## [0.1.0] - 2026-12-07

### Added

- The command `npx github:dawidolko/frontend-skills` with `init`, `audit`, `learn`, `list`, `explain`, `doctor`, `update`, `uninstall` and `tokens`; no runtime dependencies.
- Stack detection (package manager, frameworks and versions, TypeScript, styling, testing, build, lint, data and i18n tools, plain HTML sites, pnpm, npm, Yarn, Lerna and Nx workspaces) written to `.frontend-skills/profile.json`.
- Project helpers: the project's own px-to-rem function, px-to-rem build step, icon font or SVG sprite build, design tokens and custom properties are detected and recorded, rules can require them, and fixes name them.
- Confirmed project lessons in `.frontend-skills/lessons.md`, read first by every skill.
- Adapters for 17 coding agents: Claude Code, OpenAI Codex, Cursor, GitHub Copilot, Gemini CLI, Antigravity CLI, Devin and Windsurf, OpenCode, Cline, Zed, JetBrains Junie, Kiro, Augment, Trae, Continue, Amazon Q Developer and Aider, with glob-scoped rule files where the agent supports them and the fewest skills folders.
- A static audit engine for HTML, JSX and TSX, Vue, Svelte, Astro and Angular templates, CSS, SCSS and Less, with a Markdown report, condensed JSON for agents and exit codes by severity; `--url` adds Lighthouse and axe-core on a running page, fetched only after consent.
- 23 rules with stable ids and sources, 20 of them checked statically with bad and good fixtures; the reference skills `fe-html`, `fe-a11y-forms` and `fe-react`.
- The full dictionary at this release: 50 skills and 275 rules across accessibility, foundations, frameworks, performance, quality, styling and workflow, with the workflow skills `fe-audit`, `fe-fix`, `fe-review`, `fe-learn` and `fe-component`.
- The site skills.dawidolko.pl, built from the dictionary in English and Polish.
- The format, the architecture, the authoring guide, the agent table and the skills plan in `docs/`.
- The README in English and Polish (`README.pl.md`): quick start, the three steps, an example report, the agent table, the dictionary and project helpers, commands, measured token cost, the limits of automated checks, FAQ and how to add a rule.
- Terminal recordings of `init`, `audit` and `explain` as animated SVG with PNG fallbacks, made from real runs on a fixture project and shown on skills.dawidolko.pl; the banner and the mark in `docs/media/`.
