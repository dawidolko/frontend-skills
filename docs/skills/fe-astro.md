<!-- Written by tools/docs.mjs from skills/frameworks/fe-astro/SKILL.md. Change the skill, not this page. -->

# Astro sites and islands (`fe-astro`)

Writes and reviews Astro 7 sites - islands and client directives, server islands, processed scripts, astro:assets images, content collections and environment variables - so pages ship little JavaScript and stay safe. Use when editing .astro files or astro.config, adding a React, Vue or Svelte island, upgrading from Astro 6, or asked to review Astro code.

| | |
| --- | --- |
| Area | Frameworks and component libraries |
| Installed when the project has | `astro` |
| Loaded for files like | `**/*.astro` `astro.config.*` `src/content.config.*` `src/pages/**` `src/layouts/**` `src/components/**` |
| Size (estimated tokens) | 73 always, 966 when used, 1501 and 379 for the reference |
| Source | [SKILL.md](../../skills/frameworks/fe-astro/SKILL.md), [astro.md](../../skills/frameworks/fe-astro/references/astro.md), [example.md](../../skills/frameworks/fe-astro/references/example.md) |

## What it tells the agent

- Framework components render without a directive unless they need interactivity; then use the latest directive that works (astro/static-by-default).
- `client:only` names its framework and has a `slot="fallback"` (astro/client-only-framework).
- `client:*` goes only on framework components imported into the `.astro` file, never on Astro components (astro/directive-on-framework-component).
- A `server:defer` island has `slot="fallback"` content and gets small serializable props (astro/server-defer-fallback).
- `<script>` tags carry no attribute but `src` so Astro bundles them; `is:inline` only on purpose; data via `data-*`, not `define:vars` (astro/script-processed).
- Secrets never get the `PUBLIC_` prefix; declare them in `astro:env` as server secrets (astro/public-env-secret).
- Local images live in `src/` and render with `<Image>` or `<Picture>`; never hard-code `/images/...` paths (js/asset-import).
- `set:html` only with trusted or sanitized HTML; it is not escaped.
- Every page has a unique `<title>`; close every tag and keep valid nesting (Astro 7 errors or no longer repairs it).

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`astro/static-by-default`](../../rules/astro/static-by-default/rule.md) | moderate | a person | Render framework components without a client directive unless they need interactivity, and pick the latest directive that works. |
| [`astro/client-only-framework`](../../rules/astro/client-only-framework/rule.md) | moderate | audit | Give client:only the framework of the component (client:only="react"), and a fallback slot for the space it fills. |
| [`astro/directive-on-framework-component`](../../rules/astro/directive-on-framework-component/rule.md) | moderate | audit | Put client:* directives only on UI framework components imported into the .astro file, never on Astro components. |
| [`astro/server-defer-fallback`](../../rules/astro/server-defer-fallback/rule.md) | moderate | audit | A server island (server:defer) has slot="fallback" content of the same size, and receives only small serializable props. |
| [`astro/script-processed`](../../rules/astro/script-processed/rule.md) | moderate | audit | Astro script tags carry no attribute but src so they are bundled; is:inline only on purpose, data-* instead of define:vars. |
| [`astro/public-env-secret`](../../rules/astro/public-env-secret/rule.md) | serious | audit | Never give a secret the PUBLIC_ prefix; in Astro those variables are built into client code. Declare secrets in astro:env as server secrets. |
| [`js/asset-import`](../../rules/js/asset-import/rule.md) | moderate | audit | In a bundled project, images, fonts and media in component markup are imported or use the base-path helper, not hard-coded root paths. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-astro
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-astro/)
