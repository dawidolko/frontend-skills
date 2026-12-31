<!-- Written by tools/docs.mjs from skills/quality/fe-security/SKILL.md. Change the skill, not this page. -->

# Front-end security (`fe-security`)

Keeps front-end code from opening security holes in any stack - XSS sinks (innerHTML, dangerouslySetInnerHTML, v-html, {@html}) and sanitizing, no eval, postMessage origins, secrets kept out of public env variables, CSP and HTTP-only headers, SRI, window.open, HTTPS. Use when rendering user or CMS content, embedding third parties, adding env variables or headers, or when asked "is this safe".

| | |
| --- | --- |
| Area | Quality |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.js` `**/*.vue` `**/*.svelte` and more |
| Size (estimated tokens) | 90 always, 1016 when used, 447 and 1450 for the reference |
| Source | [SKILL.md](../../skills/quality/fe-security/SKILL.md), [example.md](../../skills/quality/fe-security/references/example.md), [security.md](../../skills/quality/fe-security/references/security.md) |

## What it tells the agent

- Never pass user, CMS or API data to a raw HTML sink unsanitized; render text, or sanitize with DOMPurify (security/raw-html-sink).
- Never run strings as code: no `eval`, `new Function`, string timers (security/no-eval).
- `postMessage` names an exact origin; window message listeners check `event.origin` (security/postmessage-origin).
- Secrets never use a public env prefix (`NEXT_PUBLIC_`, `VITE_`, `PUBLIC_`); they stay in server code (security/no-secrets-in-client-env).
- Versioned CDN files carry `integrity` and `crossorigin`, or are self-hosted (security/sri-cdn).
- `window.open` to other sites passes `noopener,noreferrer` (security/window-open-noopener).
- `frame-ancestors`, `X-Frame-Options`, HSTS and CSP reporting are HTTP headers, never meta tags (security/csp-meta-ignored).
- Production sends a strict CSP with nonces or hashes (security/csp-strict); everything loads over HTTPS (security/https-only).
- Validate URLs before binding them to `href` or `src`: allow `https:`, `http:`, `mailto:`, `tel:` only.
- Auth cookies are set by the server with `Secure`, `HttpOnly` and `SameSite`; never write tokens into the DOM or URLs.
- Never say code "is secure"; say what was checked and what a person must review.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`security/raw-html-sink`](../../rules/security/raw-html-sink/rule.md) | serious | audit | Never pass user or remote data to a raw HTML sink (innerHTML, dangerouslySetInnerHTML, v-html, {@html}) without sanitizing it. |
| [`security/no-eval`](../../rules/security/no-eval/rule.md) | serious | audit | Front-end code never runs strings as code - no eval, new Function or string arguments to setTimeout and setInterval. |
| [`security/postmessage-origin`](../../rules/security/postmessage-origin/rule.md) | serious | audit | postMessage names an exact target origin, and every window message listener checks event.origin against an allowlist. |
| [`security/no-secrets-in-client-env`](../../rules/security/no-secrets-in-client-env/rule.md) | critical | audit | Secrets never use a client-exposed environment prefix (NEXT_PUBLIC_, VITE_, PUBLIC_, NUXT_PUBLIC_); they stay on the server. |
| [`security/sri-cdn`](../../rules/security/sri-cdn/rule.md) | moderate | audit | Versioned files from a public CDN carry Subresource Integrity (integrity plus crossorigin), or are self-hosted. |
| [`security/window-open-noopener`](../../rules/security/window-open-noopener/rule.md) | minor | audit | window.open for another site passes "noopener" (and "noreferrer" when needed) so the new page cannot control yours. |
| [`security/csp-meta-ignored`](../../rules/security/csp-meta-ignored/rule.md) | moderate | audit | frame-ancestors, report-uri, sandbox and X-Frame-Options are sent as HTTP headers; in a meta tag they do nothing. |
| [`security/csp-strict`](../../rules/security/csp-strict/rule.md) | moderate | audit --url | Production pages send a strict Content Security Policy (nonces or hashes with strict-dynamic, object-src none, base-uri none). |
| [`security/https-only`](../../rules/security/https-only/rule.md) | serious | audit --url | Every page and every resource it loads use HTTPS; no mixed content and no http:// links to your own site. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-security
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-security/)
