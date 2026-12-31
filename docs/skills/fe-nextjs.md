<!-- Written by tools/docs.mjs from skills/frameworks/fe-nextjs/SKILL.md. Change the skill, not this page. -->

# Next.js App Router (`fe-nextjs`)

Writes and reviews Next.js 16 App Router code - Server and Client Components, async params, Server Actions, caching, metadata, next/image, next/font and environment variables - so routes stay fast, safe and correct. Use when editing app/ routes, layouts, actions or next.config, upgrading from Next.js 15, or asked to review a Next.js change.

| | |
| --- | --- |
| Area | Frameworks and component libraries |
| Installed when the project has | `next` |
| Loaded for files like | `**/*.tsx` `**/*.jsx` `app/**/*.js` `app/**/*.ts` `src/app/**/*.js` `src/app/**/*.ts` and more |
| Size (estimated tokens) | 81 always, 1099 when used, 689 and 1942 for the reference |
| Source | [SKILL.md](../../skills/frameworks/fe-nextjs/SKILL.md), [example.md](../../skills/frameworks/fe-nextjs/references/example.md), [nextjs.md](../../skills/frameworks/fe-nextjs/references/nextjs.md) |

## What it tells the agent

- Pages and layouts stay Server Components; `'use client'` goes on the small interactive leaf (next/use-client-at-leaves).
- A Client Component is never `async`; await on the server or read a promise with `use()` (next/no-async-client-component).
- `await params` and `await searchParams`; Next.js 16 removed synchronous access (next/async-params).
- Call `redirect()` and `notFound()` after the `try`/`catch`, never inside it (next/redirect-outside-try).
- Every Server Action authenticates, authorizes, validates input and returns only what the UI needs (next/server-action-checks).
- Secrets never get the `NEXT_PUBLIC_` prefix; server-only modules start with `import 'server-only'` (next/public-env-secret).
- Images through `next/image` (next/use-next-image); with `fill`, always set `sizes` (next/image-fill-sizes).
- Fonts through `next/font`, never a `<link>` to Google Fonts (next/use-next-font).
- Titles and descriptions through `metadata` or `generateMetadata`; each route has a unique title.
- Never fetch your own Route Handlers from a Server Component; call the data function directly.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`next/use-client-at-leaves`](../../rules/next/use-client-at-leaves/rule.md) | moderate | audit | Keep App Router pages and layouts Server Components; put 'use client' on the small interactive component they render. |
| [`next/no-async-client-component`](../../rules/next/no-async-client-component/rule.md) | serious | audit | A Client Component is never an async function; fetch in a Server Component parent or read a promise with use(). |
| [`next/async-params`](../../rules/next/async-params/rule.md) | serious | audit | Await params and searchParams in App Router pages, layouts and generateMetadata; Next.js 16 removed synchronous access. |
| [`next/redirect-outside-try`](../../rules/next/redirect-outside-try/rule.md) | serious | audit | Call redirect(), notFound() and their kin outside try blocks; they work by throwing, and a catch swallows them. |
| [`next/server-action-checks`](../../rules/next/server-action-checks/rule.md) | serious | a person | Every Server Action checks who is calling and what they may change, validates its input and returns only what the UI needs. |
| [`next/public-env-secret`](../../rules/next/public-env-secret/rule.md) | serious | audit | Never give a secret the NEXT_PUBLIC_ prefix; those values are copied into the JavaScript every visitor downloads. |
| [`next/use-next-image`](../../rules/next/use-next-image/rule.md) | moderate | audit | In a Next.js app, render images with next/image instead of a plain img element (a picture element with its own sources is fine). |
| [`next/image-fill-sizes`](../../rules/next/image-fill-sizes/rule.md) | moderate | audit | A next/image with fill (or sized by CSS) sets sizes, so the browser does not download a viewport-wide file for a small slot. |
| [`next/use-next-font`](../../rules/next/use-next-font/rule.md) | moderate | audit | Load web fonts with next/font (google or local), not a link or @import to the Google Fonts stylesheet. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-nextjs
```

It works together with [`fe-react`](fe-react.md).

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-nextjs/)
