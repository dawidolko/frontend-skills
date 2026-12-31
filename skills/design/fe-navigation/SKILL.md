---
name: fe-navigation
description: Plans and builds navigation people understand - site menus, app sidebars, breadcrumbs, tabs or links, pagination, the current page, mobile menus and skip links, with the right HTML for each. Use when adding or reworking a header, navbar, sidebar, footer, tab bar, breadcrumb or pagination, or when visitors cannot find things or do not know where they are.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: Navigation
  area: design
  lane: A
  requires: web
  globs: "**/*.html **/*.jsx **/*.tsx **/*.vue **/*.svelte **/*.astro"
  rules: "ux/current-location ux/visible-navigation a11y/nav-label a11y/skip-link"
  version: 1.1.0
---

# Navigation

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

- Links go to places, buttons do things. A menu of a site is a list of links in `<nav>`, without `role="menu"`.
- Show the main destinations where there is room; a "Menu" button is for small screens (ux/visible-navigation).
- Mark the current page with `aria-current="page"` and style that attribute (ux/current-location).
- Name each `<nav>` when there are several (a11y/nav-label).
- Use the words of the visitors, the same in menu, heading and title.
- Every view that can be shared or returned to has an address; back and forward work.
- After a client-side route change, move focus to the new heading and update the title.
- A skip link is the first thing Tab reaches (a11y/skip-link).
- Submenus open on click, not only on hover, and close with Escape.
- Tabs switch views of one thing on one page; different pages are links.

## Do this

1. List the tasks people come for and the words they use (search queries, support mail). Group them; more than about seven entries need a second level.
2. Choose the pattern from the table in the reference: top bar, sidebar, bottom bar, hub page.
3. Build it as a list of links that works without JavaScript, then add the disclosure button for small screens.
4. Mark the place: `aria-current`, heading, title, breadcrumbs from the third level down.
5. Give lists real pages with addresses, with "Previous" and "Next" as links.
6. Try it with the keyboard, at 200 percent zoom and on a phone with one hand.

## Check

- `npx github:dawidolko/frontend-skills audit --changed` finds unnamed `<nav>` elements, a missing skip link and links without a target.
- By hand: open a deep page from a search engine. Can you tell in five seconds where you are and what else there is?

## References

- [references/navigation.md](references/navigation.md): which pattern for which size of site, markup for a responsive header, sidebar, breadcrumbs, pagination, and focus after route changes. Read it when you build or change navigation.
- [references/example.md](references/example.md): a header where one always knows the place, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
