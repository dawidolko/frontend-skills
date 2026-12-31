<!-- Written by tools/docs.mjs from skills/foundations/fe-html/SKILL.md. Change the skill, not this page. -->

# HTML documents and semantics (`fe-html`)

Writes and reviews HTML documents and templates (plain HTML, JSX, Vue, Svelte, Astro, Angular) with valid structure, semantic elements, landmarks, headings, images and buttons that work for everyone. Use when creating or editing markup, a page layout or a document head, or when asked "is this HTML correct", "make this semantic", "fix the markup".

| | |
| --- | --- |
| Area | Foundations |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.htm` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` and more |
| Size (estimated tokens) | 76 always, 944 when used, 1289 and 609 for the reference |
| Source | [SKILL.md](../../skills/foundations/fe-html/SKILL.md), [document.md](../../skills/foundations/fe-html/references/document.md), [example.md](../../skills/foundations/fe-html/references/example.md) |

## What it tells the agent

- Start every full document with `<!doctype html>` and `<html lang="…">` (html/doctype, a11y/html-lang).
- Put `<meta charset="utf-8">` first in `<head>`, then the viewport meta tag, then a specific `<title>` (a11y/page-title).
- Give every `<img>` an `alt`: the meaning in context, or `alt=""` when it only decorates (a11y/img-alt).
- Use the element that already does the job: `<button type="button">` for actions, `<a href>` for navigation, `<nav>`, `<main>`, `<header>`, `<footer>` for regions (html/button-type).
- One `<main>` per page; headings go in order (`h1` then `h2`, never skipping a level for size; size is CSS).
- Load head scripts with `defer` or `type="module"` (perf/render-blocking-script).
- Never put a click handler on a `div` or `span`, never use `<br>` for spacing or tables for layout, never invent ARIA where a native element exists.
- Lowercase element and attribute names, quoted attribute values, closed non-void elements.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`html/doctype`](../../rules/html/doctype/rule.md) | moderate | audit | Every HTML document starts with &lt;!doctype html> so the browser renders it in standards mode. |
| [`html/button-type`](../../rules/html/button-type/rule.md) | minor | audit | Every button states its type (button, submit or reset); the default is submit. |
| [`a11y/html-lang`](../../rules/a11y/html-lang/rule.md) | serious | audit | The html element names the language of the page in a non-empty lang attribute. |
| [`a11y/page-title`](../../rules/a11y/page-title/rule.md) | serious | audit | Every HTML document has a title element that says what the page is about. |
| [`a11y/img-alt`](../../rules/a11y/img-alt/rule.md) | critical | audit | Every img and area element has an alt attribute; a decorative image has alt="". |
| [`perf/render-blocking-script`](../../rules/perf/render-blocking-script/rule.md) | moderate | audit | A script in the head loads with defer, async or type="module", never as a plain blocking script. |
| [`a11y/heading-order`](../../rules/a11y/heading-order/rule.md) | moderate | audit | Heading levels go down one step at a time: an h2 is followed by an h3, not by an h4. |
| [`a11y/list-children`](../../rules/a11y/list-children/rule.md) | moderate | audit | ul and ol hold only li elements; dl holds dt, dd, or div groups of them. |
| [`html/details-summary`](../../rules/html/details-summary/rule.md) | moderate | audit | The first child of a details element is its summary. |
| [`html/valid-nesting`](../../rules/html/valid-nesting/rule.md) | serious | audit | A paragraph holds only phrasing content: no div, list, heading, table or another p inside a p. |
| [`html/duplicate-id`](../../rules/html/duplicate-id/rule.md) | serious | audit | An id is used once in a document. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-html
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-html/)
