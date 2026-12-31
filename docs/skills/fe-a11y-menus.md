<!-- Written by tools/docs.mjs from skills/accessibility/fe-a11y-menus/SKILL.md. Change the skill, not this page. -->

# Navigation, disclosures and menus (`fe-a11y-menus`)

Builds site navigation, dropdowns, disclosure menus and menu buttons that work with keyboard and screen readers (WAI-ARIA APG Disclosure and Menu Button patterns) - links in a nav, aria-expanded, aria-current, when role="menu" is right and its keys. Use when building a header, mega menu, hamburger menu, dropdown, account or actions menu, or when asked "make this menu accessible".

| | |
| --- | --- |
| Area | Accessibility |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` and more |
| Size (estimated tokens) | 89 always, 918 when used, 466 and 1271 for the reference |
| Source | [SKILL.md](../../skills/accessibility/fe-a11y-menus/SKILL.md), [example.md](../../skills/accessibility/fe-a11y-menus/references/example.md), [menus.md](../../skills/accessibility/fe-a11y-menus/references/menus.md) |

## What it tells the agent

- Site navigation is `<nav aria-label>` with a list of `<a href>`, not `role="menu"` or `menubar` (a11y/menu-not-for-site-nav).
- A control with `aria-haspopup`, and every combobox, has `aria-expanded` that follows the open state (a11y/popup-button-expanded).
- A show/hide trigger is a `<button>` with `aria-expanded`, and `aria-controls` for the panel (a11y/state-exposed).
- Navigation items are real links; a sub-list opens from a button, never from a link with `href="#"` (a11y/link-is-link).
- Mark the current page with `aria-current="page"`, not only with a colour.
- A `role="menu"` implements the APG keys: arrows, Home, End, Enter, Escape, type-ahead (a11y/menu-keyboard).
- Escape closes an open menu or panel and focus goes back to its button; a click outside closes it too.
- Never open a submenu on hover alone; hover may open it, but a click and the keyboard must too.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`a11y/menu-not-for-site-nav`](../../rules/a11y/menu-not-for-site-nav/rule.md) | moderate | audit | Site navigation is a nav with a list of links and disclosure buttons, not role="menu" or role="menubar". |
| [`a11y/popup-button-expanded`](../../rules/a11y/popup-button-expanded/rule.md) | serious | audit | A control that opens a popup (aria-haspopup or role="combobox") has aria-expanded that follows the open state. |
| [`a11y/menu-keyboard`](../../rules/a11y/menu-keyboard/rule.md) | serious | a person | Menus implement their keys - arrows move between items, Enter activates, Escape closes and returns focus to the button. |
| [`a11y/state-exposed`](../../rules/a11y/state-exposed/rule.md) | serious | a person | Custom toggles, disclosures and selections expose their state (aria-expanded, aria-pressed, aria-checked, aria-selected). |
| [`a11y/link-is-link`](../../rules/a11y/link-is-link/rule.md) | serious | audit | An &lt;a> is a real link with an href; an action is a &lt;button>, never &lt;a> without href, href="#" or javascript:. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-a11y-menus
```

It works together with [`fe-a11y-combobox`](fe-a11y-combobox.md), [`fe-a11y-dialog`](fe-a11y-dialog.md).

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-a11y-menus/)
