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

## In daily work

```sh
npx github:dawidolko/frontend-skills audit src/components        # one folder
npx github:dawidolko/frontend-skills audit --changed             # the files you changed
npx github:dawidolko/frontend-skills audit --lines --base main   # only the lines of this branch
npx github:dawidolko/frontend-skills audit --update-baseline     # accept what is there, fail on new findings
npx github:dawidolko/frontend-skills audit --url http://localhost:5173
```

`--url` adds Lighthouse and axe-core on a running page. It asks before it downloads them.

## In CI

```yaml
- uses: actions/checkout@v5
  with:
    fetch-depth: 0
- run: npx github:dawidolko/frontend-skills audit --lines --base origin/main --sarif frontend.sarif
```

## Silencing a finding

Write `fs-ignore <rule id>` in a comment on the line or the line above, with the reason. For the whole project use `audit.ignore` and `audit.exclude` in the profile.

## Exit codes

`0` nothing at or above `--fail-on` (default `serious`), `1` something is, `2` a wrong option, `3` the browser tools for `--url` are not available.
