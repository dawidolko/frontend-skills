<!-- Written by tools/docs.mjs from skills/quality/fe-visual-testing/SKILL.md. Change the skill, not this page. -->

# Visual tests (`fe-visual-testing`)

Sets up screenshot tests that find real changes and stay quiet otherwise - which states to picture, fixed data, time, fonts and motion, one rendering environment, thresholds, reviewing and updating baselines with Playwright or Storybook. Use when adding visual regression tests, when screenshots are flaky or differ in CI, or before a redesign, a token change or a CSS upgrade.

| | |
| --- | --- |
| Area | Quality |
| Installed when the project has | `playwright`, `storybook`, `cypress` |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` and more |
| Size (estimated tokens) | 77 always, 630 when used, 426 and 809 for the reference |
| Source | [SKILL.md](../../skills/quality/fe-visual-testing/SKILL.md), [example.md](../../skills/quality/fe-visual-testing/references/example.md), [visual-testing.md](../../skills/quality/fe-visual-testing/references/visual-testing.md) |

## What it tells the agent

- Picture states, not only the happy page: empty, loading, error, long text, focus, dark, narrow (test/visual-states).
- Everything that changes by itself is fixed: data, clock, random values, animation, fonts, caret (test/visual-determinism).
- Baselines come from one environment, a container or CI, never from several laptops.
- Prefer components and regions to whole pages; a small picture says what changed.
- A changed picture is reviewed like code. Nobody updates all baselines to get a green build.
- Wait for a condition, never for a number of milliseconds.
- Mask what cannot be fixed (a map, an advert) instead of raising the threshold for all.
- Pictures do not replace checks of behaviour and accessibility.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`test/visual-states`](../../rules/test/visual-states/rule.md) | moderate | a person | Visual tests cover the states of a component, not only its default look. |
| [`test/visual-determinism`](../../rules/test/visual-determinism/rule.md) | moderate | a person | Screenshots are taken in one fixed environment, with time, data, fonts and motion held still. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-visual-testing
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-visual-testing/)
