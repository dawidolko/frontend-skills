# Frontend Skills

79 front-end skills and 379 sourced rules for every AI coding agent. Built with Node.js, JavaScript, Markdown, Biome. Live at https://skills.dawidolko.pl.

## Commands

- `npm ci`
- `npm run check`: `biome check . && node tools/validate.mjs && node tools/check-headers.mjs && node tools/check-links.mjs && node tools/calibrate-tokens.mjs --check && node tools/docs.mjs --check && node --test --test-concurrency=4 "test/*.test.mjs"`
- `npm run lint`: `biome check .`
- `npm run docs`: `node tools/docs.mjs`, after a change to a skill, a rule or the output of a command
- `npm run test`: `node --test --test-concurrency=4 "test/*.test.mjs"`

The steps in full, with what they need, are under Getting Started in [README.md](README.md).

<!-- standard:start -->
## Shared rules

The same in every repository of the owner. Their source is `standard/` in [dawidolko/dawidolko](https://github.com/dawidolko/dawidolko/tree/main/standard).

- Code, file names, commits and docs are in English. Visible texts live in the language files, with the same keys in every language, where the project has them.
- A source file opens with one block comment that says what it is for. No other comments unless the reason cannot be read from the code, and then as a block.
- Never invent a number, a review, a client or a source. An unknown value stays empty.
- Never commit a secret. Keys come from the environment.
- A change that a user can see updates `README.md`, `CHANGELOG.md` and the docs in the same commit.
- Interface: WCAG 2.2 AA, no sideways scroll at 320 px, reduced motion respected. Look at real pictures before calling it done (skill `ui-review`).
- Commits are short, in the imperative, and carry no trailers of tools.
- Skills for this repository: `release`, `repo-standard`, `ui-review`.
<!-- standard:end -->
