<!-- Written by tools/docs.mjs from skills/foundations/fe-mobile/SKILL.md. Change the skill, not this page. -->

# Mobile ergonomics (`fe-mobile`)

Makes web pages comfortable on a phone - thumb reach, tap size and spacing, the on-screen keyboard, safe areas and notches, bottom sheets, gestures with tap alternatives, no zoom on focus, and scroll behaviour. Use when building or fixing a mobile view, a bottom bar, a sheet or a swipe gesture, or when something works on the desktop and is awkward on iOS or Android.

| | |
| --- | --- |
| Area | Foundations |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` and more |
| Size (estimated tokens) | 78 always, 779 when used, 525 and 1354 for the reference |
| Source | [SKILL.md](../../skills/foundations/fe-mobile/SKILL.md), [example.md](../../skills/foundations/fe-mobile/references/example.md), [mobile.md](../../skills/foundations/fe-mobile/references/mobile.md) |

## What it tells the agent

- Tap targets are 44 pixels or more with space between them; 24 is the floor of WCAG (a11y/target-size).
- Frequent actions sit in the lower half; nothing important depends on the top corners.
- Fields have text of 16px or more, or iOS zooms on focus (responsive/input-zoom); never switch zoom off.
- Give the keyboard its hint: `type`, `inputmode`, `enterkeyhint`, `autocomplete`.
- Bars at the edges respect `env(safe-area-inset-*)` (responsive/safe-area).
- Heights use `dvh` or `svh`, not `vh`.
- Every swipe, drag and long press has a visible button that does the same (a11y/drag-alternative).
- Nothing is reachable only by hover.
- One thing scrolls at a time; an open sheet stops the page behind it.
- Test on a real phone, in portrait and landscape, with the keyboard open.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`responsive/input-zoom`](../../rules/responsive/input-zoom/rule.md) | moderate | audit | Text fields use a font size of at least 16px, so iOS Safari does not zoom the page on focus. |
| [`responsive/safe-area`](../../rules/responsive/safe-area/rule.md) | moderate | audit | A page that asks for viewport-fit=cover keeps its content inside the safe area with env(). |
| [`a11y/drag-alternative`](../../rules/a11y/drag-alternative/rule.md) | serious | a person | Everything that works by dragging also works with single taps or buttons. |
| [`a11y/target-size`](../../rules/a11y/target-size/rule.md) | serious | audit --url | Pointer targets are at least 24 by 24 CSS pixels, or spaced so a 24px circle on each does not touch another target. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-mobile
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-mobile/)
