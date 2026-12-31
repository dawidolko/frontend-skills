<!-- Written by tools/docs.mjs from skills/accessibility/fe-a11y-keyboard/SKILL.md. Change the skill, not this page. -->

# Keyboard access and focus (`fe-a11y-keyboard`)

Makes every control work from the keyboard in any stack (HTML, React, Vue, Svelte, Angular, Astro) to WCAG 2.2 AA as a target - native controls, focus order, visible focus, focus not hidden by sticky bars, skip links, focus after route changes, no traps. Use when building interactive UI, custom widgets or a layout, removing an outline, or when asked "can I use this with a keyboard".

| | |
| --- | --- |
| Area | Accessibility |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` and more |
| Size (estimated tokens) | 93 always, 1204 when used, 451 and 1593 for the reference |
| Source | [SKILL.md](../../skills/accessibility/fe-a11y-keyboard/SKILL.md), [example.md](../../skills/accessibility/fe-a11y-keyboard/references/example.md), [keyboard.md](../../skills/accessibility/fe-a11y-keyboard/references/keyboard.md) |

## What it tells the agent

- Actions are `<button type="button">`, navigation is `<a href>`; never a click handler on a `div` or `span` (a11y/no-click-on-static).
- Never `<a>` without `href`, with `href="#"` or `javascript:` as a button (a11y/link-is-link).
- Never `tabindex` above 0; fix the order in the DOM, and keep CSS `order` and `*-reverse` from scrambling it (a11y/positive-tabindex).
- Never remove the outline without a visible `:focus-visible` style of at least 3:1 contrast (a11y/focus-visible).
- Sticky headers, footers and banners never cover the focused element: set `scroll-padding` (a11y/focus-not-obscured, a11y/scroll-padding-sticky).
- Layouts with repeated navigation start with a working "Skip to main content" link (a11y/skip-link).
- Focus can always leave a component with Tab or Escape; only an open modal traps it (a11y/no-keyboard-trap).
- After a client-side route change, move focus to the new heading or `<main>` (a11y/focus-route-change).
- Scrollable regions with nothing focusable inside get `tabindex="0"` and a name (a11y/scrollable-region-focusable).
- Custom widgets (tabs, menus, listboxes) have one Tab stop and arrow keys inside, as the APG pattern says.
- Act on `click`, not `mousedown` or `touchstart`; give drag interactions a click alternative (WCAG 2.5.2, 2.5.7).

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`a11y/no-click-on-static`](../../rules/a11y/no-click-on-static/rule.md) | serious | audit | A click handler belongs on a button or link; a static element with one also needs a role, tabindex and a key handler. |
| [`a11y/link-is-link`](../../rules/a11y/link-is-link/rule.md) | serious | audit | An &lt;a> is a real link with an href; an action is a &lt;button>, never &lt;a> without href, href="#" or javascript:. |
| [`a11y/positive-tabindex`](../../rules/a11y/positive-tabindex/rule.md) | serious | audit | No element has a tabindex greater than 0; focus order follows the source order. |
| [`a11y/focus-visible`](../../rules/a11y/focus-visible/rule.md) | serious | audit | Never remove the focus outline without drawing a visible replacement for keyboard focus. |
| [`a11y/focus-not-obscured`](../../rules/a11y/focus-not-obscured/rule.md) | serious | a person | Sticky headers, footers, cookie banners and chat widgets never fully cover the element that has keyboard focus. |
| [`a11y/scroll-padding-sticky`](../../rules/a11y/scroll-padding-sticky/rule.md) | moderate | audit | A project with a sticky or fixed page header sets scroll-padding or scroll-margin, so the header never covers the focused element. |
| [`a11y/skip-link`](../../rules/a11y/skip-link/rule.md) | moderate | audit --url | Pages with repeated header or navigation start with a "Skip to main content" link whose target exists and takes focus. |
| [`a11y/no-keyboard-trap`](../../rules/a11y/no-keyboard-trap/rule.md) | critical | a person | Keyboard focus can always leave a component with Tab, Shift+Tab or Escape; only an open modal keeps focus inside. |
| [`a11y/focus-route-change`](../../rules/a11y/focus-route-change/rule.md) | moderate | a person | After a client-side route change, focus moves to the new page's heading or main region and the new title is announced. |
| [`a11y/scrollable-region-focusable`](../../rules/a11y/scrollable-region-focusable/rule.md) | serious | audit --url | A scrolling region with no focusable content inside can itself take focus (tabindex="0") and has a name. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-a11y-keyboard
```

It works together with [`fe-a11y-dialog`](fe-a11y-dialog.md), [`fe-a11y-menus`](fe-a11y-menus.md), [`fe-a11y-tabs-accordion`](fe-a11y-tabs-accordion.md), [`fe-a11y-combobox`](fe-a11y-combobox.md).

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-a11y-keyboard/)
