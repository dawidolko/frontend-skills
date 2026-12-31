<!-- Written by tools/docs.mjs from skills/quality/fe-structured-data/SKILL.md. Change the skill, not this page. -->

# Structured data (`fe-structured-data`)

Adds JSON-LD that matches the page - Organization, Article, Product, BreadcrumbList, Event, LocalBusiness, SoftwareApplication, Video, JobPosting and Q&A - with the properties search engines require, valid script output in each framework, and tests. Use when adding schema.org markup or rich results, when Search Console reports a problem, or when building product, article, event or job pages.

| | |
| --- | --- |
| Area | Quality |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` |
| Size (estimated tokens) | 85 always, 672 when used, 422 and 1315 for the reference |
| Source | [SKILL.md](../../skills/quality/fe-structured-data/SKILL.md), [example.md](../../skills/quality/fe-structured-data/references/example.md), [structured-data.md](../../skills/quality/fe-structured-data/references/structured-data.md) |

## What it tells the agent

- Mark up what the visitor sees on this page, with the same values. Nothing hidden, nothing invented, no ratings that do not exist.
- One type that fits the main content, plus breadcrumbs; more types do not rank better.
- Give the properties the search engine requires for the type (seo/jsonld-required).
- Absolute URLs, ISO dates with a time zone, prices as numbers with a currency code.
- Render it on the server, in one `<script type="application/ld+json">`.
- Build the object in code and serialise it; escape `<` as `\u003c`, so that text of a user cannot close the script.
- Connect things with `@id` instead of repeating them.
- Markup allows a rich result, it never promises one. Check which types are still shown before you invest.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`seo/jsonld-required`](../../rules/seo/jsonld-required/rule.md) | moderate | audit | Structured data has the properties Google requires for its type. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-structured-data
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-structured-data/)
