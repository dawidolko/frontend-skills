<!-- Written by tools/docs.mjs from skills/quality/fe-tooling/SKILL.md. Change the skill, not this page. -->

# Build, lint and format tooling (`fe-tooling`)

Sets up front-end tooling the way the project already does - package manager and lockfile, Vite 8, ESLint 10 flat config with accessibility plugins, Prettier 3 or Biome 2, Stylelint, TypeScript type checks, browserslist with Baseline targets, Node LTS. Use when adding or upgrading a linter, formatter, bundler or TypeScript, fixing a broken config or CI step, or when asked "set up linting".

| | |
| --- | --- |
| Area | Quality |
| Installed when the project has | `vite`, `eslint`, `prettier`, `biome` |
| Loaded for files like | `**/package.json` `**/eslint.config.*` `**/vite.config.*` `**/tsconfig*.json` `**/biome.json` `**/.prettierrc*` and more |
| Size (estimated tokens) | 88 always, 904 when used, 399 and 1519 for the reference |
| Source | [SKILL.md](../../skills/quality/fe-tooling/SKILL.md), [example.md](../../skills/quality/fe-tooling/references/example.md), [tooling.md](../../skills/quality/fe-tooling/references/tooling.md) |

## What it tells the agent

- Run the project's scripts with its package manager; never install tools globally (tooling/use-project-scripts).
- Keep one committed lockfile; CI installs with the frozen command (tooling/one-lockfile).
- ESLint 10 reads only `eslint.config.*`; migrate `.eslintrc*` and `.eslintignore` (tooling/eslint-flat-config).
- TypeScript projects run a separate type check in CI; bundlers only strip types (tooling/typecheck-separately).
- Lint with the framework's accessibility plugin or compiler warnings (tooling/a11y-lint).
- Declare browser targets once, as a Baseline query; no blanket polyfills (perf/no-legacy-javascript).
- One formatter per file type; with ESLint and Prettier together, turn off ESLint's style rules (`eslint-config-prettier`).
- Pin the Node version to a supported LTS line (22, 24 or 26 in November 2026) in `.nvmrc` and `engines`.
- Never weaken a lint rule or a type to make a check pass; fix the code or explain the exception inline.
- Do not switch tools in passing (ESLint to Oxlint, Prettier to Biome); propose it separately.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`tooling/use-project-scripts`](../../rules/tooling/use-project-scripts/rule.md) | minor | a person | Run checks through the project's own scripts and package manager; never install tools globally or switch package managers. |
| [`tooling/one-lockfile`](../../rules/tooling/one-lockfile/rule.md) | moderate | a person | A project has exactly one committed lockfile, and CI installs from it with the frozen command (npm ci, pnpm install --frozen-lockfile). |
| [`tooling/eslint-flat-config`](../../rules/tooling/eslint-flat-config/rule.md) | moderate | a person | ESLint is configured in eslint.config.* (flat config); .eslintrc files and .eslintignore are migrated, not kept beside it. |
| [`tooling/typecheck-separately`](../../rules/tooling/typecheck-separately/rule.md) | moderate | a person | A TypeScript project runs a separate type check (tsc --noEmit, vue-tsc, svelte-check, astro check) in CI; the bundler does not. |
| [`tooling/a11y-lint`](../../rules/tooling/a11y-lint/rule.md) | minor | a person | The linter runs the framework's accessibility rules (jsx-a11y, vuejs-accessibility, angular-eslint template, Svelte a11y warnings). |
| [`perf/no-legacy-javascript`](../../rules/perf/no-legacy-javascript/rule.md) | minor | audit --url | Do not ship polyfills and down-level transforms for features your target browsers already support; declare targets once. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-tooling
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-tooling/)
