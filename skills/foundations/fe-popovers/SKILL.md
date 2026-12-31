---
name: fe-popovers
description: Builds menus, tooltips, pickers, drawers and other overlays on the platform - the popover attribute, dialog, popovertarget and commandfor buttons, CSS anchor positioning, @starting-style entry and exit - instead of a positioning library. Use when adding a dropdown, tooltip or floating panel, replacing Floating UI, or when a popover stays visible, does nothing or closes without its animation.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: Popovers and overlays
  area: foundations
  lane: A
  requires: web
  globs: "**/*.html **/*.jsx **/*.tsx **/*.vue **/*.svelte **/*.astro **/*.component.html **/*.css **/*.scss"
  rules: "css/closed-overlay-display html/invoker-target css/starting-style-order css/discrete-transition css/limited-needs-supports"
  version: 1.1.0
---

# Popovers and overlays

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson (for example the project's own menu component) wins over this skill.

## Rules

- Never set `display` on `dialog` or `[popover]` itself: a closed one becomes visible. Use `dialog[open]`, `:popover-open`, Tailwind `open:flex` (css/closed-overlay-display).
- Open with `<button type="button" popovertarget="id">` or `commandfor="id" command="show-modal"`; the id exists and its element is a popover or a dialog (html/invoker-target).
- A popover for what the person may ignore (menu, tooltip, picker); `<dialog>` with `showModal()` for what they must answer.
- `@starting-style` goes after the rule with the final values, or last inside it (css/starting-style-order).
- To animate closing, transition `display` and `overlay` with `allow-discrete` (css/discrete-transition).
- Place it next to its button with anchor positioning inside `@supports (anchor-name: --a)`; the browser's centred default is the fallback (css/limited-needs-supports).
- In that block reset the popover's own `inset` and `margin`, or the placement is off.
- Put the popover right after its button in the DOM, so reading order and Tab order match.
- `popover` gives behaviour, not a role: a list of links needs none; add `role="menu"` only with the full arrow-key pattern.

## Do this

1. Look for the project's overlay component or library first; keep it if it works. Replace a library only when asked, one component at a time.
2. Choose the element from the table in the reference: `popover`, `popover="hint"`, `popover="manual"`, `<dialog>`, `<details>`.
3. Write the button and the target with the declarative attributes; add JavaScript only for what they cannot do (loading content, a custom `--command`).
4. Style the open state, then the anchored position with `position-try-fallbacks: flip-block`.
5. Add entry and exit motion inside `prefers-reduced-motion: no-preference`.
6. Delete what the platform now does: outside-click listeners, Escape handlers, `z-index` for the top layer, scroll and resize observers.

## Check

- `npx github:dawidolko/frontend-skills audit --changed` finds closed overlays that are shown, buttons that point nowhere, and entry or exit animations that never run.
- By hand: open with Enter, Tab goes into the panel next, Escape closes it and focus is back on the button; scroll near the edge of the window and the panel flips.

## References

- [references/popovers.md](references/popovers.md): which element for which job, the full menu, tooltip and drawer code, anchor positioning with its fallback, entry and exit animation, Baseline dates. Read it when you build or replace an overlay.
- [references/example.md](references/example.md): a small menu that opens over the page, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
