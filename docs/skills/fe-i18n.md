<!-- Written by tools/docs.mjs from skills/quality/fe-i18n/SKILL.md. Change the skill, not this page. -->

# Internationalisation (`fe-i18n`)

Makes front-end code ready for more than one language and region - lang and dir, right-to-left layout with logical properties, whole messages with ICU plurals, Intl for dates, numbers, prices and sorting, complete locale files. Use when adding a locale or translations, formatting dates or money, building a language switcher, or when asked "translate this" or "support Arabic".

| | |
| --- | --- |
| Area | Quality |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.js` `**/*.vue` `**/*.svelte` and more |
| Size (estimated tokens) | 83 always, 1055 when used, 531 and 1550 for the reference |
| Source | [SKILL.md](../../skills/quality/fe-i18n/SKILL.md), [example.md](../../skills/quality/fe-i18n/references/example.md), [i18n.md](../../skills/quality/fe-i18n/references/i18n.md) |

## What it tells the agent

- `<html lang>` follows the active locale and every `lang` is a valid tag (a11y/html-lang, a11y/lang-valid).
- Right-to-left locales set `dir="rtl"` on `<html>`; user text gets `dir="auto"` (i18n/dir-rtl).
- One message per sentence with placeholders; never join translated fragments (i18n/no-string-concat).
- Plurals use ICU `plural` or `Intl.PluralRules`, never `count === 1 ?` (i18n/plural-rules).
- Dates, numbers and prices go through `Intl` formatters, never hand-built strings (i18n/intl-format).
- Pass the app's locale to every formatter; never rely on the runtime default (i18n/explicit-locale).
- Every locale has the same keys, placeholders and the plural categories its language needs (i18n/same-keys).
- With a right-to-left locale, layout uses logical properties (i18n/logical-properties).
- Keep text out of images, let boxes grow for longer translations, and sort user-visible lists with `Intl.Collator`.
- Use the one i18n library the framework already has; never add a second.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`a11y/html-lang`](../../rules/a11y/html-lang/rule.md) | serious | audit | The html element names the language of the page in a non-empty lang attribute. |
| [`a11y/lang-valid`](../../rules/a11y/lang-valid/rule.md) | serious | audit | Every lang value is a valid BCP 47 language tag ("en", "en-GB", "pl"), never "en_US" or a language name. |
| [`i18n/dir-rtl`](../../rules/i18n/dir-rtl/rule.md) | serious | audit | Pages in right-to-left languages (Arabic, Hebrew, Persian, Urdu) set dir="rtl" on html together with lang. |
| [`i18n/no-string-concat`](../../rules/i18n/no-string-concat/rule.md) | moderate | audit | User-facing sentences are one message with placeholders, never joined from translated fragments and values. |
| [`i18n/plural-rules`](../../rules/i18n/plural-rules/rule.md) | moderate | audit | Plurals use the locale's plural rules (ICU plural or Intl.PluralRules), never count === 1 ? singular : plural. |
| [`i18n/intl-format`](../../rules/i18n/intl-format/rule.md) | moderate | audit | Dates, times, numbers and prices are formatted with Intl for the user's locale, never assembled from parts. |
| [`i18n/explicit-locale`](../../rules/i18n/explicit-locale/rule.md) | minor | audit | Intl formatters and toLocale*String() receive the app's active locale instead of relying on the runtime default. |
| [`i18n/same-keys`](../../rules/i18n/same-keys/rule.md) | serious | a person | Every locale file has the same keys and placeholders as the source locale, and the plural forms its language needs. |
| [`i18n/logical-properties`](../../rules/i18n/logical-properties/rule.md) | moderate | a person | In projects with a right-to-left locale, layout uses logical properties (margin-inline-start, inset-inline-end, text-align start). |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-i18n
```

It works together with [`fe-seo-metadata`](fe-seo-metadata.md).

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-i18n/)
