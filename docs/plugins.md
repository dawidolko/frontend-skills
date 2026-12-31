# Claude Code plugins and the GitHub Action

Two more ways to use this repository, besides the command and the [MCP server](commands/mcp.md).

## Claude Code plugins

One line in Claude Code (2.1.275 or newer):

```text
/plugin install frontend-skills --marketplace dawidolko/frontend-skills
```

Or add the marketplace once and choose from the list:

```text
/plugin marketplace add dawidolko/frontend-skills
/plugin install frontend-react@frontend-skills
```

| Plugin | What is in it |
| --- | --- |
| `frontend-skills` | audit, review, fix, components, the design and UX skills, and the MCP server |
| `frontend-accessibility` | WCAG 2.2 in practice, from names and forms to testing with assistive technology |
| `frontend-html-css` | HTML, forms, responsive and mobile pages, JavaScript, TypeScript, CSS, Sass, Tailwind CSS, motion, icons, HTML for email |
| `frontend-quality` | Core Web Vitals, images, fonts, SEO, structured data, security, translations, PWA, tests, tooling |
| `frontend-react` | React, Next.js, React Native, shadcn/ui, React Aria, Headless UI, Ark UI, component libraries, state, data fetching |
| `frontend-vue` | Vue, Nuxt, Reka UI, PrimeVue, Vuetify |
| `frontend-svelte` | Svelte, SvelteKit, Bits UI |
| `frontend-more-frameworks` | Angular, Angular Aria, Astro, Solid, Kobalte, Qwik, web components |

Take only what fits: the description of every installed skill is loaded in each session. `claude plugin details <name>` shows that cost.

**Plugin or `init`?** A plugin is the quickest start and works in every project. [`init`](commands/init.md) reads one project, installs the skills that fit its stack, fills in the project's own helpers and versions, and works for all 17 agents. Use one of them in a project, not both, or the agent sees each skill twice.

## GitHub Action

It audits the pull request, writes the report to the summary of the job and a SARIF file for code scanning. It posts no comments, installs nothing and needs no token.

```yaml
name: Front-end audit
on: pull_request
permissions:
  contents: read
  security-events: write
jobs:
  audit:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
        with:
          fetch-depth: 0
      - uses: dawidolko/frontend-skills@v1.0.0
        id: audit
        with:
          base: origin/${{ github.base_ref }}
      - uses: github/codeql-action/upload-sarif@v4
        if: always() && steps.audit.outputs.sarif != ''
        with:
          sarif_file: ${{ steps.audit.outputs.sarif }}
```

| Input | Default | Meaning |
| --- | --- | --- |
| `working-directory` | `.` | the project folder |
| `path` | | only this file or folder |
| `base` | | report only lines changed against this ref; needs `fetch-depth: 0` |
| `fail-on` | `serious` | the lowest severity that fails the job; `none` never fails |

The output `sarif` is the path of the SARIF file, in the temporary folder of the job, so nothing is written into the checkout. Leave out the last step and `security-events: write` when code scanning is not available for your repository; the summary works everywhere. The runner needs Node.js 20 or newer, which the GitHub images have.
