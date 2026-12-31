# doctor

Checks for every agent whether its files exist and are current, and whether an agent reads the same skill twice.

<!-- run: doctor | in: fixtures/projects/react-vite | after: init --agents claude --only accessibility --yes --no-audit -->
```text
$ npx github:dawidolko/frontend-skills doctor
Claude Code            ok: 53 files
Everything is installed and current.
```

Run it when an agent does not seem to know the skills, or in CI after an update. `--json` gives the same for a script.

## Exit codes

`0` everything is in place, `1` something is missing or old; [`update`](update.md) or [`init`](init.md) repairs it.
