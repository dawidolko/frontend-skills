# update

Installs the recorded agents and skills again from the current version of the package.

<!-- run: update --dry-run | in: fixtures/projects/react-vite | after: init --agents claude --only accessibility --yes --no-audit -->
```text
$ npx github:dawidolko/frontend-skills update --dry-run
Agents: Claude Code
Skills (13): fe-a11y-aria (~1080 tokens), fe-a11y-carousel-toast (~791 tokens), fe-a11y-combobox (~872 tokens), fe-a11y-core (~1097 tokens), fe-a11y-dialog (~858 tokens), fe-a11y-forms (~875 tokens), fe-a11y-keyboard (~1157 tokens), fe-a11y-media (~781 tokens), fe-a11y-menus (~872 tokens), fe-a11y-tables (~864 tokens), fe-a11y-tabs-accordion (~821 tokens), fe-a11y-testing (~621 tokens), fe-a11y-visual (~1009 tokens)
Skills folders: .claude/skills
Unchanged: 40 files
```

Files you changed are kept and listed. The stack is not detected again; that is [`learn`](learn.md). What changed between versions is in the [changelog](../../CHANGELOG.md).
