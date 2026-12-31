---
name: fe-structured-data
description: Adds JSON-LD that matches the page - Organization, Article, Product, BreadcrumbList, Event, LocalBusiness, SoftwareApplication, Video, JobPosting and Q&A - with the properties search engines require, valid script output in each framework, and tests. Use when adding schema.org markup or rich results, when Search Console reports a problem, or when building product, article, event or job pages.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: Structured data
  area: quality
  lane: A
  requires: web
  globs: "**/*.html **/*.jsx **/*.tsx **/*.vue **/*.svelte **/*.astro"
  rules: "seo/jsonld-required"
  version: 1.0.1
---

# Structured data

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

- Mark up what the visitor sees on this page, with the same values. Nothing hidden, nothing invented, no ratings that do not exist.
- One type that fits the main content, plus breadcrumbs; more types do not rank better.
- Give the properties the search engine requires for the type (seo/jsonld-required).
- Absolute URLs, ISO dates with a time zone, prices as numbers with a currency code.
- Render it on the server, in one `<script type="application/ld+json">`.
- Build the object in code and serialise it; escape `<` as `\u003c`, so that text of a user cannot close the script.
- Connect things with `@id` instead of repeating them.
- Markup allows a rich result, it never promises one. Check which types are still shown before you invest.

## Do this

1. Say what the page is about in one word: a product, an article, an event. Choose the type from the table in the reference.
2. Take the values from the same source as the page, in the loader or the page component.
3. Add `BreadcrumbList` below the top level, and `Organization` with `WebSite` on the home page only.
4. Print it with the helper of the project; the reference has one per framework.
5. Test a real URL with the Rich Results Test and the schema.org validator.
6. After the release watch the report in Search Console for a few weeks.

## Check

- `npx github:dawidolko/frontend-skills audit --changed` reports invalid JSON-LD and missing required properties.
- By hand: compare each value of the markup with the visible page. An offer that ended must be gone in both.

## References

- [references/structured-data.md](references/structured-data.md): which type for which page with the required properties, complete examples, safe output in React, Vue, Svelte and Astro, linking with @id, and what is no longer shown. Read it when you add or fix JSON-LD.
- [references/example.md](references/example.md): a product for the search results, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
