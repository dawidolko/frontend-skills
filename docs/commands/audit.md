# audit

Reads the source, reports what breaks a rule, and names the line, the reason, the fix and the source.

<!-- run: audit --help -->
```text
$ npx github:dawidolko/frontend-skills audit --help
Usage: frontend-skills audit [path] [options]

  --url <address>     also check a running page (Lighthouse and axe-core in your Chrome; asks before fetching them)
  --changed           only files changed against --base (default HEAD), staged, unstaged or new
  --lines             only findings on the lines you added or edited (implies --changed)
  --base <ref>        the git ref for --changed and --lines, for example main
  --fail-on <level>   critical | serious | moderate | minor | none (default: profile audit.failOn or serious)
  --json              print the condensed JSON for agents instead of the summary
  --report <file>     where to write the Markdown report (default frontend-report.md)
  --no-report         do not write the report
  --sarif <file>      also write the findings as SARIF 2.1.0 (GitHub code scanning, editor viewers)
  --update-baseline   record today's findings in .frontend-skills/baseline.json; later audits report only new ones
  --no-baseline       report the recorded findings too
  --fix               apply the fixes that need no decision, list the others; files with uncommitted changes are left alone
  --dry-run           with --fix: show the changes, write nothing
  --force             with --fix: also change files with uncommitted changes, or without git
  --lang <tag>        with --fix: the language for pages without lang, for example --lang pl
  --yes               fetch the browser tools without asking (with --url)
```

## Example

[`fixtures/showcase/before/newsletter.html`](../../fixtures/showcase/before/newsletter.html) is a page of 24 lines:

<!-- run: audit | in: fixtures/showcase/before -->
```text
$ npx github:dawidolko/frontend-skills audit
1 file, 155 rules: 3 critical, 4 serious, 5 moderate, 2 minor.
  critical a11y/img-alt  1× (first: newsletter.html:15)
  critical a11y/input-label  1× (first: newsletter.html:17)
  critical a11y/zoom-not-blocked  1× (first: newsletter.html:6)
  serious  a11y/contrast-literal  2× (first: newsletter.html:9)
  serious  a11y/html-lang  1× (first: newsletter.html:2)
1 of them can be fixed without a decision: audit --fix (--dry-run shows the changes first).
Report: frontend-report.md
Explain a rule: frontend-skills explain a11y/img-alt
Failed: findings at serious or above.
```

The [corrected page](../../fixtures/showcase/after/newsletter.html):

<!-- run: audit | in: fixtures/showcase/after -->
```text
$ npx github:dawidolko/frontend-skills audit
1 file, 155 rules: 0 critical, 0 serious, 0 moderate, 0 minor.
Report: frontend-report.md
Passed: nothing at serious or above.
```

`frontend-report.md` has every finding with the reason, the fix and the sources. For agents, `--json` prints one entry per rule and nothing twice.

## Let it fix what needs no decision

`--fix` changes the files where one edit is right without knowing more, then audits again. `--dry-run` shows the changes first:

<!-- run: audit --fix --dry-run --force --lang en | in: fixtures/showcase/before -->
```text
$ npx github:dawidolko/frontend-skills audit --fix --dry-run --force --lang en
--- newsletter.html
+++ newsletter.html
@@ -1,8 +1,8 @@
 <!doctype html>
-<html>
+<html lang="en">
   <head>
     <meta charset="utf-8">
     <title>Newsletter</title>
-    <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">
+    <meta name="viewport" content="width=device-width, initial-scale=1">
     <style>
       .field { font-size: 14px; outline: none; }

Would fix 2 findings in 1 file:
  newsletter.html  a11y/zoom-not-blocked, a11y/html-lang
Your decision:
  newsletter.html:17  a11y/input-label  <label for="email">Email</label> before it and id="email" on it; the placeholder disappears while typing

1 file, 155 rules: 3 critical, 4 serious, 5 moderate, 2 minor.
  critical a11y/img-alt  1× (first: newsletter.html:15)
  critical a11y/input-label  1× (first: newsletter.html:17)
  critical a11y/zoom-not-blocked  1× (first: newsletter.html:6)
  serious  a11y/contrast-literal  2× (first: newsletter.html:9)
  serious  a11y/html-lang  1× (first: newsletter.html:2)
Report: frontend-report.md
Explain a rule: frontend-skills explain a11y/img-alt
Failed: findings at serious or above.
```

(`--force` is here because the example is a copy outside git.)

A file with uncommitted changes is left alone, so `git diff` afterwards shows only this command's work and `git restore` takes it back. The same holds for a project without git, a symbolic link, a file that is not UTF-8 and a file with mixed line endings. Line endings stay as they are.

| Applied | When |
| --- | --- |
| `html/button-type` | `type="submit"` for a button in a form without a handler of its own, which is what it does today; `type="button"` outside a form |
| `a11y/html-lang` | the page names its language in `og:locale` or `content-language`, or you gave `--lang` |
| `a11y/lang-valid` | `en_US` becomes `en-US` |
| `a11y/zoom-not-blocked` | `user-scalable` and `maximum-scale` leave the viewport, when everything else in it is plain viewport syntax |
| `a11y/autocomplete-valid` | a common name has one value in the standard: `zip` becomes `postal-code` |
| `html/password-autocomplete` | the name of the field says that the password is new or the current one |
| `perf/img-dimensions` | the size read from the file (PNG, JPEG, GIF, WebP, SVG), when the styles let images keep their shape |
| `perf/iframe-lazy` | `loading="lazy"` on a known embed |
| `perf/lcp-image-not-lazy`, `perf/lcp-image-priority` | `loading="lazy"` leaves an image that is marked as high priority |
| `perf/font-display`, `perf/font-preload-crossorigin` | the missing descriptor, parameter or attribute |
| `css/no-stale-prefixes` | the standard property is in the same block |
| `security/window-open-noopener` | nothing uses the window that is returned |
| `angular/banana-in-box`, `solid/native-attributes`, `test/no-focused-tests` | always |

Everything else that has a likely answer is listed under "Your decision" and not touched: a label made from a placeholder (`a11y/input-label`), `a11y/positive-tabindex`, `html/doctype`, `responsive/viewport-meta`, `html/no-number-for-codes`, `i18n/dir-rtl`, and the cases of the table where the condition does not hold. With `--json` the same is under `fix`.

There is no fix, and no rule, for `rel="noopener"` on links with `target="_blank"`: browsers have implied it since Chrome and Edge 88, Firefox 79 and Safari 12.1. `window.open` does not, which is why `security/window-open-noopener` exists. Add `rel="noreferrer"` yourself when the other site must not see where the visitor came from.

## In daily work

```sh
npx github:dawidolko/frontend-skills audit src/components        # one folder
npx github:dawidolko/frontend-skills audit --changed             # the files you changed
npx github:dawidolko/frontend-skills audit --lines --base main   # only the lines of this branch
npx github:dawidolko/frontend-skills audit --fix --dry-run       # what it could fix by itself
npx github:dawidolko/frontend-skills audit --update-baseline     # accept what is there, fail on new findings
npx github:dawidolko/frontend-skills audit --url http://localhost:5173
```

`--url` adds Lighthouse and axe-core on a running page. It asks before it downloads them.

## In CI

```yaml
- uses: actions/checkout@v7
  with:
    fetch-depth: 0
- run: npx github:dawidolko/frontend-skills audit --lines --base origin/main --sarif frontend.sarif
```

The [GitHub Action](../plugins.md#github-action) does the same and adds the report to the summary of the job.

## Silencing a finding

Write `fs-ignore <rule id>` in a comment on the line or the line above, with the reason. For the whole project use `audit.ignore` and `audit.exclude` in the profile.

## Exit codes

`0` nothing at or above `--fail-on` (default `serious`), `1` something is, `2` a wrong option, `3` the browser tools for `--url` are not available. A file that a rule could not read, or a check of the whole project that failed, is a critical finding, `tooling/check-error`, so nothing passes the gate unread. A file over 2 MB is not read and is named in the summary. `--lines` and the baseline keep it.

Reports are written inside the project and never through a symbolic link of it (exit code `1`). To write a report elsewhere, give an absolute path.
