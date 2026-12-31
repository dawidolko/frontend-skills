<!-- Written by tools/docs.mjs from skills/accessibility/fe-a11y-core/SKILL.md. Change the skill, not this page. -->

# Accessibility, WCAG 2.2 map (`fe-a11y-core`)

The entry point for accessibility in any front-end stack - WCAG 2.2 A and AA mapped to code, the page basics (language, title, landmarks, iframes, timing), what automated checks find and what needs a person, and which accessibility skill to load next. Use when starting accessibility work, auditing a page or a component library, or when asked "is this accessible" or "WCAG".

| | |
| --- | --- |
| Area | Accessibility |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` and more |
| Size (estimated tokens) | 92 always, 1144 when used, 487 and 2711 for the reference |
| Source | [SKILL.md](../../skills/accessibility/fe-a11y-core/SKILL.md), [example.md](../../skills/accessibility/fe-a11y-core/references/example.md), [wcag-map.md](../../skills/accessibility/fe-a11y-core/references/wcag-map.md) |

## What it tells the agent

- Work to WCAG 2.2 level AA as the target; say "helps you work to WCAG 2.2 AA", never "compliant" or "accessible".
- Use native HTML first; add ARIA only where no element does the job.
- `<html lang>` is set and every `lang` value is a valid tag (a11y/html-lang, a11y/lang-valid).
- Every page and route has a unique `<title>`; the layout has one `<main>` and labelled landmarks (a11y/page-title, a11y/landmarks).
- Images have `alt`, buttons and links have names, fields have labels (a11y/img-alt, a11y/control-name, a11y/input-label).
- Everything works with the keyboard and shows where focus is (a11y/no-click-on-static, a11y/focus-visible).
- Text contrast is at least 4.5:1, large text 3:1 (a11y/color-contrast).
- Every iframe has a `title` (a11y/iframe-title).
- No timed refresh or redirect; time limits can be turned off or extended (a11y/no-meta-refresh).
- Report results as "N problems found, M items need a person", never as a pass.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`a11y/lang-valid`](../../rules/a11y/lang-valid/rule.md) | serious | audit | Every lang value is a valid BCP 47 language tag ("en", "en-GB", "pl"), never "en_US" or a language name. |
| [`a11y/no-meta-refresh`](../../rules/a11y/no-meta-refresh/rule.md) | serious | audit | No meta refresh reloads or redirects the page after a delay; redirect on the server or let people choose. |
| [`a11y/iframe-title`](../../rules/a11y/iframe-title/rule.md) | serious | audit | Every visible iframe has a title that says what it contains (map, video, payment form). |
| [`a11y/landmarks`](../../rules/a11y/landmarks/rule.md) | moderate | audit --url | Each page has one main landmark, all content sits inside landmarks, and repeated landmarks of a kind have distinct labels. |
| [`a11y/html-lang`](../../rules/a11y/html-lang/rule.md) | serious | audit | The html element names the language of the page in a non-empty lang attribute. |
| [`a11y/page-title`](../../rules/a11y/page-title/rule.md) | serious | audit | Every HTML document has a title element that says what the page is about. |
| [`a11y/img-alt`](../../rules/a11y/img-alt/rule.md) | critical | audit | Every img and area element has an alt attribute; a decorative image has alt="". |
| [`a11y/control-name`](../../rules/a11y/control-name/rule.md) | critical | audit | Every button and link has an accessible name; icon-only controls get visually hidden text or aria-label. |
| [`a11y/input-label`](../../rules/a11y/input-label/rule.md) | critical | audit | Every form field has a programmatic label (label element, aria-label or aria-labelledby); a placeholder is not a label. |
| [`a11y/no-click-on-static`](../../rules/a11y/no-click-on-static/rule.md) | serious | audit | A click handler belongs on a button or link; a static element with one also needs a role, tabindex and a key handler. |
| [`a11y/focus-visible`](../../rules/a11y/focus-visible/rule.md) | serious | audit | Never remove the focus outline without drawing a visible replacement for keyboard focus. |
| [`a11y/color-contrast`](../../rules/a11y/color-contrast/rule.md) | serious | audit --url | Text has a contrast ratio of at least 4.5:1 with its background; large text (24px, or 18.5px bold) at least 3:1. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-a11y-core
```

It works together with [`fe-a11y-forms`](fe-a11y-forms.md), [`fe-a11y-keyboard`](fe-a11y-keyboard.md), [`fe-a11y-aria`](fe-a11y-aria.md), [`fe-a11y-visual`](fe-a11y-visual.md), [`fe-a11y-media`](fe-a11y-media.md), [`fe-a11y-dialog`](fe-a11y-dialog.md), [`fe-a11y-menus`](fe-a11y-menus.md), [`fe-a11y-tabs-accordion`](fe-a11y-tabs-accordion.md), [`fe-a11y-combobox`](fe-a11y-combobox.md), [`fe-a11y-carousel-toast`](fe-a11y-carousel-toast.md), [`fe-a11y-tables`](fe-a11y-tables.md).

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-a11y-core/)
