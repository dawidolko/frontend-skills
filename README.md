<p align="center">
  <a href="https://skills.dawidolko.pl"><img src="docs/media/banner.svg" alt="Frontend Skills: write one sentence and your coding agent gets a design, the skills to build it and an audit" width="100%"></a>
</p>

<h1 align="center">Frontend Skills for AI coding agents</h1>

<p align="center">
  <strong>A design system from one sentence, skills that teach your agent to build it, and an audit that checks the result.<br>For Claude Code, Codex, Cursor, Copilot, Gemini CLI and 12 more.</strong>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/licence-MIT-8a00ad" alt="Licence: MIT"></a>
  <img src="https://img.shields.io/badge/node-%E2%89%A5%2020-8a00ad" alt="Node.js 20 or newer">
  <img src="https://img.shields.io/badge/runtime%20deps-0-8a00ad" alt="Runtime dependencies: 0">
  <a href="https://skills.dawidolko.pl/skills/"><img src="https://img.shields.io/badge/skills-87-2a1733" alt="87 skills"></a>
  <a href="https://skills.dawidolko.pl/rules/"><img src="https://img.shields.io/badge/rules-395-2a1733" alt="395 rules"></a>
  <a href="docs/reference.md#supported-agents"><img src="https://img.shields.io/badge/agents-17-2a1733" alt="17 coding agents"></a>
</p>

<p align="center">
  <a href="https://skills.dawidolko.pl/studio/"><b>Try the Studio</b></a> ·
  <a href="https://skills.dawidolko.pl/library/"><b>Design library</b></a> ·
  <a href="https://skills.dawidolko.pl/check/"><b>Check your code</b></a> ·
  <a href="https://skills.dawidolko.pl/rules/">Rules</a> ·
  <a href="docs/reference.md">Reference</a> ·
  <a href="README.pl.md">Polski</a>
</p>

## One sentence in, a design out

<table>
<tr>
<td width="33%"><a href="https://skills.dawidolko.pl/studio/#brief=clinic%20booking%2C%20calm%2C%20for%20older%20people"><img src="docs/media/brief-clinic.webp" alt="a clinic page in teal with the free times of the week" width="100%"></a><br><sub>clinic booking, calm, for older people</sub></td>
<td width="33%"><a href="https://skills.dawidolko.pl/studio/#brief=ceramics%20shop%2C%20warm%2C%20handmade"><img src="docs/media/brief-shop.webp" alt="a shop page on pale pink with a large photograph of bowls" width="100%"></a><br><sub>ceramics shop, warm, handmade</sub></td>
<td width="33%"><a href="https://skills.dawidolko.pl/studio/#brief=repair%20festival%2C%20loud%2C%20yellow"><img src="docs/media/brief-event.webp" alt="a yellow festival page with very large type" width="100%"></a><br><sub>repair festival, loud, yellow</sub></td>
</tr>
<tr>
<td width="33%"><a href="https://skills.dawidolko.pl/studio/#brief=dispatch%20board%20for%20a%20transport%20company%2C%20dark%2C%20dense"><img src="docs/media/brief-freight.webp" alt="a dark departure board with a table" width="100%"></a><br><sub>dispatch board for a transport company, dark, dense</sub></td>
<td width="33%"><a href="https://skills.dawidolko.pl/studio/#brief=shift%20planning%20app%20for%20caf%C3%A9s%2C%20friendly"><img src="docs/media/brief-launch.webp" alt="a peach app page with a weekly rota" width="100%"></a><br><sub>shift planning app for cafés, friendly</sub></td>
<td width="33%"><a href="https://skills.dawidolko.pl/studio/#brief=flat%20for%20rent%2C%20premium"><img src="docs/media/brief-property.webp" alt="a page of a flat with photographs of three rooms" width="100%"></a><br><sub>flat for rent, premium</sub></td>
</tr>
</table>

Each picture is what `design` wrote for the sentence below it, untouched. Click one to open it in the [Studio](https://skills.dawidolko.pl/studio/) and change a word: it runs in your browser and sends nothing.

```sh
npx github:dawidolko/frontend-skills design "clinic booking, calm, for older people"
```

You get `DESIGN.md` for your agent, CSS variables for light and dark, a Tailwind CSS 4 theme, design tokens, components for HTML, React or Vue, and a preview page. No model is asked: the words of the brief choose from a [library](docs/design-library.md) of 60 colour systems, 51 type pairings and 24 styles, and every pair of text and background is measured before a file is written.

<img src="docs/media/design.svg" alt="Animation: three briefs are typed, and for each the style, the colours, the type and the finished page appear" width="100%">

## The same page, before and after

<table>
<tr><th width="50%">Before: 36 findings</th><th width="50%">After: 0 findings</th></tr>
<tr>
<td><img src="docs/media/page-before.webp" alt="A clinic page the way a generator likes it: a violet gradient, a pill label, emoji in tiles, pale grey text, clickable divs" width="100%"></td>
<td><img src="docs/media/page-after.webp" alt="The same clinic page on the design system: teal, large text, a form with labels beside the heading and a table of free visits" width="100%"></td>
</tr>
</table>

The same clinic with the same facts. The left page is written the way generators like to write ([source](fixtures/showcase-page/before/index.html)), the right one stands on the tokens and components from the command above ([source](fixtures/showcase-page/after/index.html)). The numbers come from `audit`, and a test keeps them true.

## Ask your agent this, get that

| You say | What happens |
| --- | --- |
| "Make a calm look for a clinic booking page" | It runs `design`, reads `DESIGN.md` and builds with those tokens, not with its habits |
| "Build the sign-up form" | [`fe-form-ux`](docs/skills/fe-form-ux.md) and [`fe-a11y-forms`](docs/skills/fe-a11y-forms.md): labels, autofill, errors next to the field, one button |
| "Add a table of orders with filters" | [`fe-data-tables`](docs/skills/fe-data-tables.md): sorting, empty and loading states, a layout for phones |
| "Why does this look like every other AI page?" | `review` counts font sizes, distances and colours, and names the signs of a stock look |
| "Check what you changed" | `audit --changed` gives the rule, the line, the reason, the fix and the source |
| "Fix what needs no decision" | `audit --fix` edits the files and lists what is left for you |

## Install

```sh
npx github:dawidolko/frontend-skills init
```

It reads your project, finds the agents you use, installs the skills that fit and runs a first audit. Add `--dry-run` to see the plan first; `uninstall` removes everything it wrote. No account, no build step.

**As a Claude Code plugin** ([all eight](docs/plugins.md)):

```text
/plugin install frontend-skills --marketplace dawidolko/frontend-skills
```

**As an MCP server** in Claude Code ([Codex, Cursor and VS Code](docs/commands/mcp.md)):

```sh
claude mcp add frontend-skills -- npx -y github:dawidolko/frontend-skills mcp
```

**In pull requests:** a [GitHub Action](docs/plugins.md) that writes SARIF and a summary.

## What is inside

| | |
| --- | --- |
| [87 skills](docs/skills/README.md) | from [visual hierarchy](docs/skills/fe-ui-craft.md) and [empty states](docs/skills/fe-ui-states.md) to React, Vue, Svelte, Angular, Solid, Astro, Next.js, Nuxt and React Native, each with a worked example; only those that fit your project are installed |
| [395 rules](docs/rules.md) | accessibility, speed, SEO, security, design and UX, each with a reason, a fix and a public source; 269 are checked in the source without a browser |
| [Design library](docs/design-library.md) | 60 colour systems, 51 type pairings, 24 styles, 44 page patterns, 20 charts, 32 messages; [see them](https://skills.dawidolko.pl/library/) |
| [15 commands](docs/commands/README.md) | `design`, `audit`, `review`, `contrast`, `search`, `explain`, `mcp` and more; nothing to install and no network of their own |

Your conventions win: your `rem()` function, your icon font, your tokens and the lessons you confirm stand above any skill.

## Fixes that need no decision

<!-- run: audit --fix --dry-run --force --lang en | in: fixtures/showcase/before | lines: 21 -->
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

1 file, 159 rules: 3 critical, 4 serious, 5 moderate, 2 minor.
  critical a11y/img-alt  1× (first: newsletter.html:15)
[… 7 more lines]
```

The rest of the findings needs a person or an agent, so each comes with its line and what to do. [Paste your own code](https://skills.dawidolko.pl/check/) to try the audit in the browser.

It helps you work towards WCAG 2.2 AA, but automated checks find only part of the problems; the report says [what a person still has to test](docs/reference.md#what-automated-checks-cannot-do).

## More

[What happens in your project](docs/reference.md#what-happens) · [Supported agents](docs/reference.md#supported-agents) · [An existing project](docs/reference.md#an-existing-project) · [Token cost](docs/reference.md#token-cost) · [FAQ](docs/reference.md#faq) · [Changelog](CHANGELOG.md) · [Roadmap](docs/roadmap.md) · [Security](SECURITY.md)

## Contributing

Issues and pull requests are welcome. The command has no runtime dependencies and no build step; development uses Node.js 22 or newer.

```sh
npm ci
npm run check            # Biome, the skill and rule validator, headers, links, token estimate, all tests
node cli/index.mjs new rule <area>/<name> --static
```

[How to add a rule](docs/reference.md#adding-a-rule) · [Authoring guide](docs/authoring.md) · [How it is built](docs/architecture.md)

If it helped you, a star makes it easier for others to find.

## Licence

[MIT](LICENSE). Made by [Dawid Olko](https://dawidolko.pl).
