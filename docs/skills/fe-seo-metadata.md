<!-- Written by tools/docs.mjs from skills/quality/fe-seo-metadata/SKILL.md. Change the skill, not this page. -->

# SEO and metadata (`fe-seo-metadata`)

Gets pages found and shared correctly - titles, meta descriptions, canonical URLs, robots and noindex, status codes, sitemaps, hreflang, Open Graph and JSON-LD structured data, with the metadata API of Next.js, Nuxt, Astro, SvelteKit and Angular. Use when adding a page or route, a layout head, social previews, structured data, i18n URLs, or when asked "fix SEO" or "why is this not indexed".

| | |
| --- | --- |
| Area | Quality |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` and more |
| Size (estimated tokens) | 93 always, 996 when used, 541 and 1689 for the reference |
| Source | [SKILL.md](../../skills/quality/fe-seo-metadata/SKILL.md), [example.md](../../skills/quality/fe-seo-metadata/references/example.md), [seo.md](../../skills/quality/fe-seo-metadata/references/seo.md) |

## What it tells the agent

- Every page has its own title, topic first and site name last (seo/title-unique).
- Every indexable page has its own meta description (seo/meta-description).
- One absolute `rel="canonical"` per page, without a fragment (seo/canonical-valid).
- No `noindex` on pages that should rank; set robots per environment from configuration (seo/indexable).
- Missing pages return 404, moved pages 301 or 308; no soft 404s (seo/http-status).
- hreflang uses valid codes (`en-GB`, not `en_UK`), absolute URLs, every version listed, plus `x-default` (seo/hreflang-valid).
- JSON-LD is valid JSON with the schema.org context, describes only visible content, and uses supported types (seo/jsonld-valid, seo/jsonld-type-supported).
- Social tags use absolute https URLs for images and URLs (seo/og-absolute-url).
- Links are `<a href>` with real URLs and descriptive text; never script-only links (a11y/link-is-link).
- Metadata, canonical and robots are in the server HTML, not added by client script.
- Never claim a ranking result; say what was fixed and how to verify it in Search Console.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`seo/title-unique`](../../rules/seo/title-unique/rule.md) | minor | a person | Each page has its own descriptive title, page topic first and site name last, in the page's language. |
| [`seo/meta-description`](../../rules/seo/meta-description/rule.md) | moderate | audit | Each indexable page has its own meta description that summarises that page. |
| [`seo/canonical-valid`](../../rules/seo/canonical-valid/rule.md) | moderate | audit | A page has at most one rel="canonical", in the head, with an absolute URL of an indexable page and no fragment. |
| [`seo/indexable`](../../rules/seo/indexable/rule.md) | serious | audit --url | Pages meant to rank are crawlable and carry no noindex (meta robots or X-Robots-Tag) in production. |
| [`seo/http-status`](../../rules/seo/http-status/rule.md) | moderate | audit --url | Missing pages return 404 or 410, moved pages 301 or 308, and a client-rendered error view is not served with 200. |
| [`seo/hreflang-valid`](../../rules/seo/hreflang-valid/rule.md) | moderate | audit | hreflang values are ISO 639-1 language codes with an optional script and ISO 3166-1 region (or x-default), linking absolute URLs. |
| [`seo/jsonld-valid`](../../rules/seo/jsonld-valid/rule.md) | moderate | audit | Every JSON-LD block is valid JSON with "@context" "https://schema.org" and a schema.org @type. |
| [`seo/jsonld-type-supported`](../../rules/seo/jsonld-type-supported/rule.md) | minor | audit | Structured data for rich results uses types in Google's current search gallery, not retired ones such as FAQPage or HowTo. |
| [`seo/og-absolute-url`](../../rules/seo/og-absolute-url/rule.md) | minor | audit | Open Graph and social image and URL tags (og:image, og:url, twitter:image) use absolute https URLs. |
| [`a11y/link-is-link`](../../rules/a11y/link-is-link/rule.md) | serious | audit | An &lt;a> is a real link with an href; an action is a &lt;button>, never &lt;a> without href, href="#" or javascript:. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-seo-metadata
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-seo-metadata/)
