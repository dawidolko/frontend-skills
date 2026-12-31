# update

Installs the recorded agents and skills again from the current version of the package.

<!-- run: update --dry-run | in: fixtures/projects/react-vite | after: init --agents claude --only accessibility --yes --no-audit -->
```text
$ npx github:dawidolko/frontend-skills update --dry-run
Agents: Claude Code
Skills (13): fe-a11y-aria (~1128 tokens), fe-a11y-carousel-toast (~838 tokens), fe-a11y-combobox (~917 tokens), fe-a11y-core (~1144 tokens), fe-a11y-dialog (~902 tokens), fe-a11y-forms (~921 tokens), fe-a11y-keyboard (~1204 tokens), fe-a11y-media (~825 tokens), fe-a11y-menus (~918 tokens), fe-a11y-tables (~910 tokens), fe-a11y-tabs-accordion (~866 tokens), fe-a11y-testing (~670 tokens), fe-a11y-visual (~1056 tokens)
Skills folders: .claude/skills
Unchanged: 53 files
```

Files you changed are kept and listed. The stack is not detected again; that is [`learn`](learn.md). What changed between versions is in the [changelog](../../CHANGELOG.md).
