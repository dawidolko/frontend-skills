---
name: fe-page-transitions
description: Makes moving between pages feel instant and continuous without a client router - speculation rules (prefetch and prerender), cross-document and same-document view transitions, the back/forward cache - and keeps it safe for logout links, analytics and reduced motion. Use when asked for page transitions, prerendering, "SPA feel" on a multi-page site, or when a view transition is skipped.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: Page transitions and prerendering
  area: performance
  lane: C
  requires: web
  globs: "**/*.html **/*.jsx **/*.tsx **/*.js **/*.vue **/*.svelte **/*.astro **/*.css **/*.scss"
  rules: "perf/speculation-rules-valid perf/speculation-rules-unsafe-url css/view-transition-name-unique perf/bfcache-no-unload css/reduced-motion a11y/focus-route-change"
  version: 1.1.0
---

# Page transitions and prerendering

Read `.frontend-skills/profile.json` (framework and router) and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

- Speculation rules are strict JSON; `prefetch` and `prerender` are lists, each rule has `urls` or `where` (perf/speculation-rules-valid).
- Rules exclude links that change something on a plain GET: sign out, add to cart, language or consent switches (perf/speculation-rules-unsafe-url).
- Prefetch broadly, prerender narrowly; start with `"eagerness": "moderate"`, never `immediate` for a whole site.
- Code that must run once per visit (analytics, ads, view counters) waits for `prerenderingchange` while `document.prerendering` is true.
- A `view-transition-name` belongs to one visible element at a time; in a list build it from the item's id (css/view-transition-name-unique).
- Between pages, opt in with `@view-transition { navigation: auto; }` in the CSS of both pages.
- Sliding and zooming transitions run only under `prefers-reduced-motion: no-preference` (css/reduced-motion).
- No `unload` listener and no `Cache-Control: no-store` without a reason: they switch off the back/forward cache (perf/bfcache-no-unload).
- After a same-document navigation move focus to the new heading (a11y/focus-route-change); a real page load does it for you.

## Do this

1. Find out who navigates. A client router (Next.js, Nuxt, SvelteKit, Astro's `ClientRouter`) has its own prefetch and transition hooks: use those. Plain links between pages: use this skill.
2. Fix the server first: a slow page is still slow the first time. Then make it safe: actions become `POST` forms.
3. Add one speculation script to the shared layout: prefetch same-origin pages with the exclusions, prerender only the likely next step.
4. Add `@view-transition` and name the one or two elements that continue (the title, the photo). Leave the rest to the default cross-fade.
5. Test back and forward, a new tab, and the page with JavaScript off. Everything must work without the features.

## Check

- `npx github:dawidolko/frontend-skills audit --changed` finds broken speculation JSON, rules that cover sign-out links and repeated transition names.
- By hand: DevTools, Application, Speculative loads shows each rule and why a page was not prerendered; Back/forward cache in the same panel names the blocker.
- With "reduce motion" on, pages change with no movement.

## References

- [references/page-transitions.md](references/page-transitions.md): a ready speculation script with exclusions, eagerness values, analytics during prerender, view transition recipes for both kinds, Baseline dates. Read it when adding either feature.
- [references/example.md](references/example.md): from the list to the product, without a white flash, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
