# Changelog

All notable changes are listed here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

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
