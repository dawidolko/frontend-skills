---
name: fe-visual-testing
description: Sets up screenshot tests that find real changes and stay quiet otherwise - which states to picture, fixed data, time, fonts and motion, one rendering environment, thresholds, reviewing and updating baselines with Playwright or Storybook. Use when adding visual regression tests, when screenshots are flaky or differ in CI, or before a redesign, a token change or a CSS upgrade.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: Visual tests
  area: quality
  lane: B
  requires: playwright storybook cypress
  globs: "**/*.html **/*.jsx **/*.tsx **/*.vue **/*.svelte **/*.astro **/*.css **/*.scss"
  rules: "test/visual-states test/visual-determinism"
  version: 1.1.0
---

# Visual tests

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

- Picture states, not only the happy page: empty, loading, error, long text, focus, dark, narrow (test/visual-states).
- Everything that changes by itself is fixed: data, clock, random values, animation, fonts, caret (test/visual-determinism).
- Baselines come from one environment, a container or CI, never from several laptops.
- Prefer components and regions to whole pages; a small picture says what changed.
- A changed picture is reviewed like code. Nobody updates all baselines to get a green build.
- Wait for a condition, never for a number of milliseconds.
- Mask what cannot be fixed (a map, an advert) instead of raising the threshold for all.
- Pictures do not replace checks of behaviour and accessibility.

## Do this

1. List the ten to twenty views that would hurt most when broken. Start there, not with everything.
2. Give each its states through stories or routes with fixed data.
3. Write one helper that prepares the page: clock, reduced motion, fonts ready, network answers.
4. Create baselines in the environment of the CI and commit them.
5. Set a small tolerance once, for all; explain exceptions beside the test.
6. When a picture differs: read the diff, decide "wanted" or "bug", update only the wanted one.

## Check

- Run the same tests three times without a change: no difference may appear.
- Change a token on purpose: the expected pictures, and only these, must fail.

## References

- [references/visual-testing.md](references/visual-testing.md): Playwright and Storybook setup, the preparation helper, a table of flaky causes, the list of states and a review routine. Read it when you set up screenshot tests or fight a flaky one.
- [references/example.md](references/example.md): a picture of every state of a button, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
