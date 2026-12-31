# uninstall

Removes what the install record lists, and nothing else.

<!-- run: uninstall --help -->
```text
$ npx github:dawidolko/frontend-skills uninstall --help
Usage: frontend-skills uninstall [--dry-run] [--yes]
```

<!-- run: uninstall --yes | in: fixtures/projects/react-vite | after: init --agents claude --only accessibility --yes --no-audit | lines: 8 -->
```text
$ npx github:dawidolko/frontend-skills uninstall --yes
Will remove 53 files or blocks.
  .claude/skills/fe-a11y-aria/SKILL.md
  .claude/skills/fe-a11y-aria/references/aria.md
  .claude/skills/fe-a11y-aria/references/example.md
  .claude/skills/fe-a11y-carousel-toast/SKILL.md
  .claude/skills/fe-a11y-carousel-toast/references/carousel-toast.md
  .claude/skills/fe-a11y-carousel-toast/references/example.md
  .claude/skills/fe-a11y-combobox/SKILL.md
[… 34 more lines]
```

A file you edited since is kept and named. Text outside the marked block of `CLAUDE.md` or `AGENTS.md` is not touched, and a file that existed before keeps its content.
