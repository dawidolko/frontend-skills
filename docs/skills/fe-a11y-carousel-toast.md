<!-- Written by tools/docs.mjs from skills/accessibility/fe-a11y-carousel-toast/SKILL.md. Change the skill, not this page. -->

# Carousels and toasts (`fe-a11y-carousel-toast`)

Builds carousels, sliders of content, toasts, snackbars and notifications that people can pause, operate and hear (WAI-ARIA APG Carousel and Alert patterns, WCAG 2.2.1, 2.2.2, 4.1.3 at AA as a target). Use when adding a hero slider, product carousel, testimonial rotator, toast system, snackbar or notification banner, or when asked "is this carousel accessible".

| | |
| --- | --- |
| Area | Accessibility |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` and more |
| Size (estimated tokens) | 102 always, 838 when used, 1127 and 419 for the reference |
| Source | [SKILL.md](../../skills/accessibility/fe-a11y-carousel-toast/SKILL.md), [carousel-toast.md](../../skills/accessibility/fe-a11y-carousel-toast/references/carousel-toast.md), [example.md](../../skills/accessibility/fe-a11y-carousel-toast/references/example.md) |

## What it tells the agent

- A carousel has named previous and next buttons, slide labels ("2 of 5") and a container label (a11y/carousel-controls).
- Auto-rotation has a pause button first in the carousel's Tab order and stops on hover and focus (a11y/carousel-controls).
- Anything that moves by itself for more than 5 seconds can be paused (a11y/pause-auto-motion).
- Toasts with actions or needed information stay until closed; others pause on hover and focus (a11y/toast-timing).
- Toasts are announced from one live region that is always in the page (a11y/status-message-live).
- Icon-only arrows, dots and close buttons have names (a11y/control-name).
- Never move focus into a toast; never put the only copy of important information in a toast.
- Respect `prefers-reduced-motion`: no auto-rotation and no slide animation when it is set.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`a11y/carousel-controls`](../../rules/a11y/carousel-controls/rule.md) | serious | a person | A carousel has named previous and next buttons, a pause button first in its Tab order when it rotates, and stops on hover and focus. |
| [`a11y/pause-auto-motion`](../../rules/a11y/pause-auto-motion/rule.md) | serious | a person | Anything that moves, blinks, scrolls or updates by itself for more than 5 seconds has a visible pause or stop control. |
| [`a11y/toast-timing`](../../rules/a11y/toast-timing/rule.md) | moderate | a person | Toasts with actions or information the user needs do not disappear on a timer; others stay long enough and pause on hover and focus. |
| [`a11y/status-message-live`](../../rules/a11y/status-message-live/rule.md) | serious | a person | Messages that appear without moving focus (saved, results, errors, progress) are announced through a live region. |
| [`a11y/control-name`](../../rules/a11y/control-name/rule.md) | critical | audit | Every button and link has an accessible name; icon-only controls get visually hidden text or aria-label. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-a11y-carousel-toast
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-a11y-carousel-toast/)
