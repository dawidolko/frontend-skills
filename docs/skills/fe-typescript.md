<!-- Written by tools/docs.mjs from skills/foundations/fe-typescript/SKILL.md. Change the skill, not this page. -->

# TypeScript (`fe-typescript`)

Writes and reviews TypeScript for front-end apps (TypeScript 7, React, Vue, Svelte, Angular, Astro) - strict config, no any, types checked at the boundaries (API, storage, forms), narrowing instead of casts, a tsconfig that builds on 6 and 7. Use when editing .ts or .tsx files or a tsconfig, upgrading TypeScript, or when asked to type an API response or review types.

| | |
| --- | --- |
| Area | Foundations |
| Installed when the project has | `typescript` |
| Loaded for files like | `**/*.ts` `**/*.tsx` `**/*.mts` `**/*.cts` `**/tsconfig*.json` |
| Size (estimated tokens) | 87 always, 1046 when used, 419 and 2090 for the reference |
| Source | [SKILL.md](../../skills/foundations/fe-typescript/SKILL.md), [example.md](../../skills/foundations/fe-typescript/references/example.md), [typescript.md](../../skills/foundations/fe-typescript/references/typescript.md) |

## What it tells the agent

- Keep `strict` on; never set it or one of its flags to `false` (ts/strict).
- Use no option removed in TypeScript 7: `baseUrl`, `moduleResolution: "node"`, `target: "es5"`, `outFile` (ts/no-deprecated-options).
- With Vite or another per-file compiler, set `verbatimModuleSyntax` and write `import type` (ts/isolated-modules).
- Never write `any`: use the real type, a generic, or `unknown` and narrow it (ts/no-explicit-any).
- Validate data from `fetch`, `JSON.parse`, storage, `postMessage` and URLs at run time; never type it with `as` (ts/validate-untrusted).
- Silence an error only with `@ts-expect-error` and a reason, never `@ts-ignore` (ts/no-ts-ignore).
- Narrow with `typeof`, `instanceof`, `in` and type guards instead of `as` casts and `!` assertions.
- Model states as discriminated unions (`{ status: 'error'; error: Error }`) and end a `switch` over them with a `never` check.
- Infer local types; annotate exported functions, component props and module boundaries.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`ts/strict`](../../rules/ts/strict/rule.md) | moderate | audit | TypeScript runs with strict on; no config turns strict or one of its checks (strictNullChecks, noImplicitAny...) off. |
| [`ts/no-deprecated-options`](../../rules/ts/no-deprecated-options/rule.md) | moderate | audit | A TypeScript 6 or 7 tsconfig uses no option deprecated in 6.0 and removed in 7.0 (baseUrl, moduleResolution node, target es5). |
| [`ts/isolated-modules`](../../rules/ts/isolated-modules/rule.md) | minor | audit | A Vite project's tsconfig sets isolatedModules or verbatimModuleSyntax, so code the bundler compiles file by file type-checks the same way. |
| [`ts/no-explicit-any`](../../rules/ts/no-explicit-any/rule.md) | moderate | audit | Type values with a real type or unknown (then narrow), never any. |
| [`ts/validate-untrusted`](../../rules/ts/validate-untrusted/rule.md) | moderate | audit | Data from outside the program (fetch, JSON.parse, storage) is validated at run time, not given a type with as or an annotation. |
| [`ts/no-ts-ignore`](../../rules/ts/no-ts-ignore/rule.md) | minor | audit | Silence a type error with @ts-expect-error and a reason, never @ts-ignore or @ts-nocheck. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-typescript
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-typescript/)
