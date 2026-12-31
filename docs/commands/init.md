# init

Fits the dictionary to one project: finds the stack and the coding agents, installs the skills that match, writes the profile, and runs a first audit.

<!-- run: init --help -->
```text
$ npx github:dawidolko/frontend-skills init --help
Usage: frontend-skills init [options]

  --agents <ids>     comma-separated: claude, codex, cursor, copilot, gemini, antigravity, devin, opencode, cline, zed, junie, kiro, augment, trae, continue, amazonq, aider (windsurf = devin)
  --only <x,y>       install only these areas or skills, for example accessibility,fe-react
  --without <x,y>    leave these areas or skills out, for example design (both are remembered)
  --format <f>       both (default: skills plus glob-scoped rule files), skills, rules
  --dry-run          show the plan and write nothing
  --yes, -y          write without asking (for scripts)
  --no-audit         skip the first audit
```

## Example

`--dry-run` shows the plan and writes nothing:

<!-- run: init --agents claude --only accessibility,fe-react --dry-run | in: fixtures/projects/react-vite | lines: 22 -->
```text
$ npx github:dawidolko/frontend-skills init --agents claude --only accessibility,fe-react --dry-run
Stack (frontend-skills 1.1.0):
  project: react 19.3.1, typescript 7.0.2, tailwind, vitest, testing-library

Agents: Claude Code
Skills (14): fe-a11y-aria (~1128 tokens), fe-a11y-carousel-toast (~838 tokens), fe-a11y-combobox (~917 tokens), fe-a11y-core (~1144 tokens), fe-a11y-dialog (~902 tokens), fe-a11y-forms (~921 tokens), fe-a11y-keyboard (~1204 tokens), fe-a11y-media (~825 tokens), fe-a11y-menus (~918 tokens), fe-a11y-tables (~910 tokens), fe-a11y-tabs-accordion (~866 tokens), fe-a11y-testing (~670 tokens), fe-a11y-visual (~1056 tokens), fe-react (~840 tokens)
Skills folders: .claude/skills
New files (56):
  .claude/skills/fe-a11y-aria/SKILL.md
  .claude/skills/fe-a11y-aria/references/aria.md
  .claude/skills/fe-a11y-aria/references/example.md
  .claude/skills/fe-a11y-carousel-toast/SKILL.md
  .claude/skills/fe-a11y-carousel-toast/references/carousel-toast.md
  .claude/skills/fe-a11y-carousel-toast/references/example.md
  .claude/skills/fe-a11y-combobox/SKILL.md
  .claude/skills/fe-a11y-combobox/references/combobox.md
  .claude/skills/fe-a11y-combobox/references/example.md
  .claude/skills/fe-a11y-core/SKILL.md
  .claude/skills/fe-a11y-core/references/example.md
  .claude/skills/fe-a11y-core/references/wcag-map.md
  .claude/skills/fe-a11y-dialog/SKILL.md
  .claude/skills/fe-a11y-dialog/references/dialog.md
  .claude/skills/fe-a11y-dialog/references/example.md
[… 31 more lines]
```

## What it writes

| File | For |
| --- | --- |
| `.claude/skills/`, `.agents/skills/` and others | the skills, in the folders your agents read ([list](../agents.md)) |
| rule files such as `.cursor/rules/*.mdc` | a short digest that is loaded while a matching file is open |
| a marked block in `CLAUDE.md`, `AGENTS.md` or `GEMINI.md` | the pointer every session reads |
| `.frontend-skills/profile.json` | stack, helpers and settings; commit it |
| `.frontend-skills/lessons.md` | conventions that a person confirmed |
| `.frontend-skills/install.json` | what was written, with hashes, so that [`uninstall`](uninstall.md) is exact |
| `frontend-report.md` | the first [audit](audit.md) |

A file you wrote is never overwritten. The plan lists it under "Not written, the file exists and is yours".

## Choosing skills

- `--only accessibility,fe-react` installs these areas and skills, as far as they fit the stack.
- `--without design` leaves an area out, for example when a design system has skills of its own.
- The choice is stored in the profile; `learn` and `update` keep it. `--only ""` removes it.

[All skills](../skills/README.md) with their token cost.

## Exit codes

`0` done (also when the first audit has findings), `1` a file could not be written, `2` a wrong option, no agent found, or no terminal to ask and no `--yes`.
