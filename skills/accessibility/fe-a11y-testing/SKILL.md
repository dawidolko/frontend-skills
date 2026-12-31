---
name: fe-a11y-testing
description: Plans and runs accessibility tests - axe in component and end-to-end tests for each state, keyboard walkthroughs, screen reader checks with a script, zoom, contrast and forced colours - and writes findings with a WCAG criterion and a fix. Use when adding accessibility tests, before a release, when asked whether something is accessible, or when axe passes and people still cannot use it.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: Accessibility testing
  area: accessibility
  lane: A
  requires: web
  globs: "**/*.html **/*.jsx **/*.tsx **/*.vue **/*.svelte **/*.astro **/*.css **/*.scss"
  rules: "test/keyboard-walkthrough test/axe-per-state"
  version: 1.0.1
---

# Accessibility testing

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

- Automatic tests find a part of the problems; "no axe errors" is not "accessible". Say what was tested.
- Run axe on each state: menu open, dialog open, form with errors, dark theme (test/axe-per-state).
- Write the keyboard path of each main task as a test (test/keyboard-walkthrough).
- Find elements by role and name in tests; what the test cannot find that way, a screen reader cannot either.
- Never switch off a rule for the whole project; exclude one element with a reason and a date.
- Test with a real screen reader before you ship a custom widget.
- A finding has: where, what happens to whom, the WCAG criterion, how to fix it, how to check it.

## Do this

1. Choose the main tasks and the pages they cross. Test tasks, not a random list of pages.
2. Add axe to the component tests and to the end-to-end tests, with one helper and one list of tags.
3. Write the keyboard tests: reach, operate, leave, and where the focus is afterwards.
4. Work through the manual list in the reference: 10 to 15 minutes for each page.
5. Fix the shared component first; one repair often solves many findings.
6. Record what was tested, with which versions, and what is still open.

## Check

- `npx github:dawidolko/frontend-skills audit --url URL` runs axe in a browser; `audit --changed` reads the source.
- Break something on purpose (remove a label): the tests must fail.

## References

- [references/a11y-testing.md](references/a11y-testing.md): what tools can and cannot see, axe with Playwright and with component tests, keyboard tests, a manual routine with screen reader commands, and a template for findings. Read it when you add tests or audit a page.
- [references/example.md](references/example.md): a test that checks each state, not only the first, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
