<!-- Written by tools/docs.mjs from skills/styling/fe-motion/SKILL.md. Change the skill, not this page. -->

# Motion and animation (`fe-motion`)

Adds smooth, safe motion - transitions and keyframes on transform and opacity, prefers-reduced-motion, pause controls for auto-playing content, View Transitions and scroll-driven animations with feature checks, @starting-style for entry effects, and motion libraries set for reduced motion. Use when animating UI, adding page transitions, parallax or a carousel, or when an animation stutters.

| | |
| --- | --- |
| Area | Styling |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.css` `**/*.scss` `**/*.less` `**/*.jsx` `**/*.tsx` `**/*.vue` and more |
| Size (estimated tokens) | 79 always, 932 when used, 437 and 1477 for the reference |
| Source | [SKILL.md](../../skills/styling/fe-motion/SKILL.md), [example.md](../../skills/styling/fe-motion/references/example.md), [motion.md](../../skills/styling/fe-motion/references/motion.md) |

## What it tells the agent

- Animate `transform` (`translate`, `scale`, `rotate`) and `opacity`, never `width`, `height`, `top`, `left` or `margin` (css/animate-composited).
- Non-essential motion runs only under `@media (prefers-reduced-motion: no-preference)` or is toned down under `reduce` (css/reduced-motion).
- Anything that moves on its own for more than five seconds has a pause control and stops on focus and hover (css/pause-auto-motion).
- Scroll-driven animations and anchor-positioned effects sit in `@supports` with a still fallback (css/limited-needs-supports); `animation-timeline` comes after the `animation` shorthand (css/animation-timeline-order).
- Call `document.startViewTransition` only after checking it exists; for page-to-page transitions see `fe-page-transitions`.
- Keep UI transitions short (about 150–300 ms) and purposeful; never animate for its own sake.
- Entry effects use `@starting-style`, exit effects `transition-behavior: allow-discrete`, not timers.
- `will-change` only to fix a measured problem, never on many elements.
- Animation libraries follow the user setting (Motion `MotionConfig reducedMotion="user"`, `useReducedMotion`).
- No flashing more than three times per second.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`css/animate-composited`](../../rules/css/animate-composited/rule.md) | moderate | audit | Animations and transitions change transform and opacity, not layout properties such as width, height, top, left or margin. |
| [`css/reduced-motion`](../../rules/css/reduced-motion/rule.md) | moderate | audit | Non-essential motion (entrance animations, parallax, smooth scrolling) respects prefers-reduced-motion. |
| [`css/pause-auto-motion`](../../rules/css/pause-auto-motion/rule.md) | serious | a person | Anything that moves, blinks or scrolls on its own for more than five seconds (carousels, marquees, background video) can be paused. |
| [`css/limited-needs-supports`](../../rules/css/limited-needs-supports/rule.md) | moderate | audit | CSS that only just became Baseline (anchor positioning, scroll-driven animations) sits in @supports with a working fallback. |
| [`css/animation-timeline-order`](../../rules/css/animation-timeline-order/rule.md) | moderate | audit | animation-timeline and animation-range come after the animation shorthand, which resets them. |
| [`css/keyframes-typo`](../../rules/css/keyframes-typo/rule.md) | serious | audit | An animation names keyframes that exist in the project. |
| [`js/motion-reduced`](../../rules/js/motion-reduced/rule.md) | moderate | audit | Movement started from a script checks prefers-reduced-motion first. |
| [`js/view-transition-guard`](../../rules/js/view-transition-guard/rule.md) | moderate | audit | A view transition is an extra; the update runs in browsers without document.startViewTransition too. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-motion
```

It works together with [`fe-page-transitions`](fe-page-transitions.md).

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-motion/)
