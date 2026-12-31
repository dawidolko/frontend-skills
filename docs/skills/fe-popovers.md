<!-- Written by tools/docs.mjs from skills/foundations/fe-popovers/SKILL.md. Change the skill, not this page. -->

# Popovers and overlays (`fe-popovers`)

Builds menus, tooltips, pickers, drawers and other overlays on the platform - the popover attribute, dialog, popovertarget and commandfor buttons, CSS anchor positioning, @starting-style entry and exit - instead of a positioning library. Use when adding a dropdown, tooltip or floating panel, replacing Floating UI, or when a popover stays visible, does nothing or closes without its animation.

| | |
| --- | --- |
| Area | Foundations |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` and more |
| Size (estimated tokens) | 79 always, 905 when used, 406 and 1366 for the reference |
| Source | [SKILL.md](../../skills/foundations/fe-popovers/SKILL.md), [example.md](../../skills/foundations/fe-popovers/references/example.md), [popovers.md](../../skills/foundations/fe-popovers/references/popovers.md) |

## What it tells the agent

- Never set `display` on `dialog` or `[popover]` itself: a closed one becomes visible. Use `dialog[open]`, `:popover-open`, Tailwind `open:flex` (css/closed-overlay-display).
- Open with `<button type="button" popovertarget="id">` or `commandfor="id" command="show-modal"`; the id exists and its element is a popover or a dialog (html/invoker-target).
- A popover for what the person may ignore (menu, tooltip, picker); `<dialog>` with `showModal()` for what they must answer.
- `@starting-style` goes after the rule with the final values, or last inside it (css/starting-style-order).
- To animate closing, transition `display` and `overlay` with `allow-discrete` (css/discrete-transition).
- Place it next to its button with anchor positioning inside `@supports (anchor-name: --a)`; the browser's centred default is the fallback (css/limited-needs-supports).
- In that block reset the popover's own `inset` and `margin`, or the placement is off.
- Put the popover right after its button in the DOM, so reading order and Tab order match.
- `popover` gives behaviour, not a role: a list of links needs none; add `role="menu"` only with the full arrow-key pattern.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`css/closed-overlay-display`](../../rules/css/closed-overlay-display/rule.md) | serious | audit | display is never set on a dialog or a popover itself, only on its open state ([open], :popover-open), so a closed one stays hidden. |
| [`html/invoker-target`](../../rules/html/invoker-target/rule.md) | serious | audit | popovertarget and commandfor sit on a button, name an element that exists, and ask for something that element can do. |
| [`css/starting-style-order`](../../rules/css/starting-style-order/rule.md) | moderate | audit | Put @starting-style after the rule it belongs to, or last inside it; placed before, it is overridden and nothing animates. |
| [`css/discrete-transition`](../../rules/css/discrete-transition/rule.md) | moderate | audit | A transition of display, overlay or content-visibility says allow-discrete, or the element vanishes before its exit animation. |
| [`css/limited-needs-supports`](../../rules/css/limited-needs-supports/rule.md) | moderate | audit | CSS that only just became Baseline (anchor positioning, scroll-driven animations) sits in @supports with a working fallback. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-popovers
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-popovers/)
