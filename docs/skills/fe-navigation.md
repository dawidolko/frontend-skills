<!-- Written by tools/docs.mjs from skills/design/fe-navigation/SKILL.md. Change the skill, not this page. -->

# Navigation (`fe-navigation`)

Plans and builds navigation people understand - site menus, app sidebars, breadcrumbs, tabs or links, pagination, the current page, mobile menus and skip links, with the right HTML for each. Use when adding or reworking a header, navbar, sidebar, footer, tab bar, breadcrumb or pagination, or when visitors cannot find things or do not know where they are.

| | |
| --- | --- |
| Area | Design and UX |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` |
| Size (estimated tokens) | 75 always, 732 when used, 1546 and 1239 for the reference |
| Source | [SKILL.md](../../skills/design/fe-navigation/SKILL.md), [example.md](../../skills/design/fe-navigation/references/example.md), [navigation.md](../../skills/design/fe-navigation/references/navigation.md) |

## What it tells the agent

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

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`ux/current-location`](../../rules/ux/current-location/rule.md) | moderate | a person | Each page shows where it is: in the menu, in its heading, in its title and in its address. |
| [`ux/visible-navigation`](../../rules/ux/visible-navigation/rule.md) | moderate | a person | The main destinations are visible where there is room; a menu button is for small screens. |
| [`a11y/nav-label`](../../rules/a11y/nav-label/rule.md) | moderate | audit | When a page has more than one nav element, each has its own name. |
| [`a11y/skip-link`](../../rules/a11y/skip-link/rule.md) | moderate | audit --url | Pages with repeated header or navigation start with a "Skip to main content" link whose target exists and takes focus. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-navigation
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-navigation/)
