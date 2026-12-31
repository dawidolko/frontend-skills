---
name: fe-mobile
description: Makes web pages comfortable on a phone - thumb reach, tap size and spacing, the on-screen keyboard, safe areas and notches, bottom sheets, gestures with tap alternatives, no zoom on focus, and scroll behaviour. Use when building or fixing a mobile view, a bottom bar, a sheet or a swipe gesture, or when something works on the desktop and is awkward on iOS or Android.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: Mobile ergonomics
  area: foundations
  lane: A
  requires: web
  globs: "**/*.html **/*.jsx **/*.tsx **/*.vue **/*.svelte **/*.astro **/*.css **/*.scss"
  rules: "responsive/input-zoom responsive/safe-area a11y/drag-alternative a11y/target-size"
  version: 1.0.1
---

# Mobile ergonomics

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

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

## Do this

1. Take the main task and do it with one thumb. Move what you had to stretch for.
2. Set the viewport tag without `maximum-scale` or `user-scalable=no`. Add `viewport-fit=cover` only together with safe-area insets.
3. Put the main action at the end of the content, or in a bar at the bottom when the content is long; keep that bar free of the keyboard.
4. Use a `<dialog>` as a sheet at the bottom for short choices, a new page for long ones.
5. Set `touch-action` where you handle gestures, and leave the edge swipe of the system alone.
6. Check a mid-range Android phone on a slow network, not only a new iPhone.

## Check

- `npx github:dawidolko/frontend-skills audit --changed` reports small field text, missing safe areas, `100vh`, blocked zoom and content that appears only on hover.
- By hand: keyboard open on the last field, landscape, text size 200 percent in the system, back gesture inside a sheet.

## References

- [references/mobile.md](references/mobile.md): reach and target sizes, keyboard attributes, viewport and safe areas, a bottom sheet with dialog, gestures, scroll details and the differences of iOS Safari. Read it when you build a mobile view or fix a phone-only bug.
- [references/example.md](references/example.md): a search bar at the bottom of a phone, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
