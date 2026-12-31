<!-- Written by tools/docs.mjs from skills/styling/fe-tailwind/SKILL.md. Change the skill, not this page. -->

# Tailwind CSS (`fe-tailwind`)

Writes and reviews Tailwind CSS 4 code - CSS-first setup with @import and @theme, complete class names, tokens instead of arbitrary values, conflict-free class lists, sr-only labels, focus and reduced-motion variants. Use when editing class lists in markup or JSX, the Tailwind CSS entry file, migrating from Tailwind 3, or asked to review Tailwind code.

| | |
| --- | --- |
| Area | Styling |
| Installed when the project has | `tailwind` |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` and more |
| Size (estimated tokens) | 75 always, 1144 when used, 558 and 1546 for the reference |
| Source | [SKILL.md](../../skills/styling/fe-tailwind/SKILL.md), [example.md](../../skills/styling/fe-tailwind/references/example.md), [tailwind.md](../../skills/styling/fe-tailwind/references/tailwind.md) |

## What it tells the agent

- Write every class as a complete string; map states to full class names, never `bg-${color}-500` (tailwind/no-dynamic-class).
- One utility per property per variant: never `p-2 p-4` or `flex grid` on one element (tailwind/conflicting-utilities).
- A value used three times becomes an `@theme` variable with its own utility, not a repeated `[#0a7a3e]` (tailwind/theme-tokens).
- Hide text visually with `sr-only` (`md:not-sr-only` to show it later), never `hidden`, when it names a control (tailwind/sr-only-label).
- Pair every `hover:` reveal with `focus-within:` or `focus-visible:` (tailwind/hover-only-reveal).
- Never remove focus with `outline-none` or `outline-hidden` without a `focus-visible:` outline or ring (a11y/focus-visible).
- Wrap decorative animation in `motion-safe:` or stop it with `motion-reduce:animate-none` (tailwind/motion-safe).
- Tailwind 4: `@import "tailwindcss"`, theme in `@theme`, a JS config only through `@config` (tailwind/v4-entry); no Sass, Less or Stylus around it (tailwind/no-preprocessor).
- Reuse with components, loops and partials; `@apply` only for small cases and markup you do not own (tailwind/components-over-apply).
- Mobile first: unprefixed classes for small screens, `sm:` and up for wider ones.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`tailwind/no-dynamic-class`](../../rules/tailwind/no-dynamic-class/rule.md) | moderate | audit | Write every Tailwind class as a complete string; never build one from fragments such as bg-${color}-500. |
| [`tailwind/conflicting-utilities`](../../rules/tailwind/conflicting-utilities/rule.md) | minor | audit | One element never carries two utilities that set the same property under the same variant (p-2 p-4, flex grid). |
| [`tailwind/theme-tokens`](../../rules/tailwind/theme-tokens/rule.md) | minor | audit | An arbitrary value used again and again (bg-[#0a7a3e], p-[18px]) becomes a theme variable in @theme with its own utility. |
| [`tailwind/sr-only-label`](../../rules/tailwind/sr-only-label/rule.md) | serious | audit | The only text of a button or link is never hidden with hidden; use sr-only (with md:not-sr-only to show it on wider screens). |
| [`tailwind/hover-only-reveal`](../../rules/tailwind/hover-only-reveal/rule.md) | moderate | audit | Content or controls revealed with hover: are also revealed on focus (focus-within:, group-focus-within:), never on hover alone. |
| [`tailwind/motion-safe`](../../rules/tailwind/motion-safe/rule.md) | minor | audit | Decorative Tailwind animations (animate-bounce, animate-ping, animate-pulse) run under motion-safe: or stop under motion-reduce:. |
| [`tailwind/v4-entry`](../../rules/tailwind/v4-entry/rule.md) | moderate | audit | In Tailwind CSS 4, load Tailwind with @import "tailwindcss" and a legacy JS config with @config; @tailwind directives do nothing. |
| [`tailwind/no-preprocessor`](../../rules/tailwind/no-preprocessor/rule.md) | moderate | audit | Do not run Tailwind CSS 4 through Sass, Less or Stylus; use plain CSS with native nesting and variables. |
| [`tailwind/components-over-apply`](../../rules/tailwind/components-over-apply/rule.md) | minor | a person | Remove repeated class lists with a component, a loop or a partial; keep @apply for small cases and third-party markup. |
| [`a11y/focus-visible`](../../rules/a11y/focus-visible/rule.md) | serious | audit | Never remove the focus outline without drawing a visible replacement for keyboard focus. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-tailwind
```

It works together with [`fe-css-architecture`](fe-css-architecture.md).

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-tailwind/)
