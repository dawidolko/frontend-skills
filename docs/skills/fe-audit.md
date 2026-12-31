<!-- Written by tools/docs.mjs from skills/workflow/fe-audit/SKILL.md. Change the skill, not this page. -->

# Audit the project (`fe-audit`)

Audits a front-end project with frontend-skills - runs the static audit (and the page audit with --url when a page is running), reads the condensed JSON, explains the top findings by rule id with their source, lists what needs a person, and proposes an order of fixes. Use when asked to audit, check or score a project or page, "what is wrong with this site", or before a release.

| | |
| --- | --- |
| Area | Workflow |
| Installed when the project has | any front end |
| Loaded for files like | `**/frontend-report.md` `**/.frontend-skills/**` |
| Size (estimated tokens) | 83 always, 872 when used, 432 and 731 for the reference |
| Source | [SKILL.md](../../skills/workflow/fe-audit/SKILL.md), [example.md](../../skills/workflow/fe-audit/references/example.md), [report.md](../../skills/workflow/fe-audit/references/report.md) |

## What it tells the agent

- Run the audit, do not imitate it: `npx github:dawidolko/frontend-skills audit --json` and read the JSON, not the source by eye.
- Run the page audit only on a page the person started, with their yes: `audit --url <address>`.
- Present findings by rule id, severity first: critical, serious, moderate, minor.
- For each top rule say why it matters, the fix and how many places; `explain <id>` gives the text and the source.
- Blocking problems first: missing names and labels (a11y/control-name, a11y/input-label, a11y/img-alt) before contrast (a11y/color-contrast) and speed (perf/lcp-image).
- Group fixes by file and by shared component, so one change clears many findings.
- List what the audit cannot check (browser rules without `--url`, manual rules) as a checklist for a person.
- Never claim the project is accessible, compliant, secure or fast; say "N problems found, M items need a person".
- Never change files during an audit; propose the fixes and let `fe-fix` apply them.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`a11y/control-name`](../../rules/a11y/control-name/rule.md) | critical | audit | Every button and link has an accessible name; icon-only controls get visually hidden text or aria-label. |
| [`a11y/input-label`](../../rules/a11y/input-label/rule.md) | critical | audit | Every form field has a programmatic label (label element, aria-label or aria-labelledby); a placeholder is not a label. |
| [`a11y/img-alt`](../../rules/a11y/img-alt/rule.md) | critical | audit | Every img and area element has an alt attribute; a decorative image has alt="". |
| [`a11y/color-contrast`](../../rules/a11y/color-contrast/rule.md) | serious | audit --url | Text has a contrast ratio of at least 4.5:1 with its background; large text (24px, or 18.5px bold) at least 3:1. |
| [`perf/lcp-image`](../../rules/perf/lcp-image/rule.md) | moderate | audit --url | The LCP image is in the initial HTML, not lazy, and has fetchpriority="high"; a CSS background LCP image is preloaded. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-audit
```

It works together with [`fe-fix`](fe-fix.md).

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-audit/)
