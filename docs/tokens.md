# How token cost is measured

Every token number this project prints or publishes comes from `cli/lib/tokens.mjs`, a dependency-free estimator, and says so.

## Why an estimate

The command must run with no dependencies and no network, and Claude's tokenizer is not published, so the exact count for every model cannot be computed locally. The estimator counts words, long-word extra length, digits, punctuation and line breaks with weights fitted to a public tokenizer.

## Method

- Reference tokenizer: o200k_base, through the `gpt-tokenizer` dev dependency (MIT).
- Corpus: this repository's own Markdown under `skills/`, `rules/` and `docs/`, without the pages `tools/docs.mjs` fills (`docs/commands/`, `docs/skills/`, `docs/rules.md`): they repeat the corpus or show terminal output, which no agent loads.
- Fit: least squares over the five counts, no intercept, by `node tools/calibrate-tokens.mjs`.
- Check: `node tools/calibrate-tokens.mjs --check` is part of `npm run check` and fails when the total error is above 10% or any file of 200 tokens or more is off by more than 25%.

## Measured on 2026-11-11, version 0.1.0

| Corpus | Files | o200k tokens | Estimated | Total error | Mean error per file | Worst file |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| Markdown (fitted on) | 33 | 27,051 | 27,176 | +0.5% | 3.0% | −6.9% |
| JavaScript under `cli/` (not fitted on) | | | | +2.4% | 3.2% | |

For 1.0.0 (568 files, 2026-12-30) `node tools/calibrate-tokens.mjs --check` gives a total error of 3.2% and a worst file of 20.9%, inside the limits above.

Commands: `node tools/calibrate-tokens.mjs`, and for the second row a one-off script that ran the same estimator on `cli/**/*.mjs`.

Other models' tokenizers count differently (Claude's typically somewhat more tokens for the same English text); treat the numbers as o200k-equivalent and use them to compare skills and budgets, not to predict a bill.

## What the numbers mean

- **Listing**: the name and description of a skill, which an agent keeps in context for every installed skill.
- **Body**: the whole `SKILL.md`, loaded when the agent uses the skill.
- **Reference**: one file under `references/`, loaded only when a step needs it.
- **Instruction block**: the marked block in `AGENTS.md`, `CLAUDE.md` or `GEMINI.md`, always loaded.
- **Glob rule**: a rule file loaded when a matching file is open (Cursor, Copilot, Claude Code rules and the others in `docs/agents.md`).

`npx github:dawidolko/frontend-skills tokens` prints these for a project; `tokens --all` for every skill in the package.

## Three skills as an example

From `node cli/index.mjs tokens --all` on 2026-12-31:

| Skill | Listing | Body | Reference |
| --- | ---: | ---: | ---: |
| `fe-html` | ~76 | ~944 | `document.md` ~1,289, `example.md` ~609 |
| `fe-react` | ~83 | ~840 | `react.md` ~1,070, `example.md` ~488 |
| `fe-ui-craft` | ~78 | ~849 | `craft.md` ~1,387, `example.md` ~623 |

## What a project pays

On the React fixture project with Claude Code and Cursor (`tokens` on `fixtures/projects/react-vite` after `init`, 2026-12-30):

| Install | Skills | Always loaded, per agent |
| --- | ---: | ---: |
| `init` | 61 | ~5,217 (listings ~5,082, instruction block ~135) |
| `init --without design` | 48 | ~4,217 |
| `init --without design,workflow` | 42 | ~3,724 |

A glob rule file adds about 433 when a matching file is open. The listings of all 87 skills come to ~7,155 (`tokens --all`). Version 0.2.0 installed 43 skills in the same project and loaded about 3,817.
