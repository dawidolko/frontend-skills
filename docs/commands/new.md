# new

For contributors: creates the files of a rule or a skill in a clone of this repository, with every section the validator asks for.

<!-- run: new --help -->
```text
$ npx github:dawidolko/frontend-skills new --help
Usage: frontend-skills new rule <area>/<name> [--static]
       frontend-skills new skill <area>/fe-<name>

  --static   also write check.mjs and the two fixtures of a rule checked in the source

Run it in a clone of the repository. Areas of rules: html, css, design, ux, ui, responsive, a11y, perf, seo, i18n, security, js, ts, test, tooling, react, next, vue, nuxt, angular, svelte, astro, solid, qwik, webc, tailwind, sass, state, native, email.
Areas of skills: foundations, design, styling, frameworks, accessibility, performance, quality, workflow.
```

```sh
git clone https://github.com/dawidolko/frontend-skills && cd frontend-skills && npm ci
node cli/index.mjs new rule html/some-thing --static
npm run check
```

The validator then names what is left. How to write a good rule: [Writing skills and rules](../authoring.md).
