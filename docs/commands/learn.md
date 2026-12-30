# learn

Keeps the profile true: after a new dependency it detects the stack again and adjusts the installed skills. With `--lesson` it records a convention that every skill reads first.

<!-- run: learn --help -->
```text
$ npx github:dawidolko/frontend-skills learn --help
Usage: frontend-skills learn [options]

  (no options)          refresh the profile and the installed skills after the stack changed
  --lesson "<text>"     record a confirmed lesson (one line, no secrets)
  --kind <kind>         convention | command | pitfall (with --lesson; default convention)
  --dry-run             show the changes, write nothing
  --yes, -y             apply without asking
```

## Record a lesson

<!-- run: learn --lesson "Forms use the Field component from src/ui, never a bare input." --yes | in: fixtures/projects/react-vite | after: init --agents claude --only accessibility --yes --no-audit -->
```text
$ npx github:dawidolko/frontend-skills learn --lesson "Forms use the Field component from src/ui, never a bare input." --yes
Lesson (convention): Forms use the Field component from src/ui, never a bare input.
Recorded. Every skill reads it first.
```

A lesson is one line in `.frontend-skills/lessons.md`. It wins over a skill, so write only what a person has confirmed. Texts that look like a password or a key are refused.

## After the stack changed

<!-- run: learn --dry-run | in: fixtures/projects/react-vite | after: init --agents claude --only accessibility --yes --no-audit | lines: 12 -->
```text
$ npx github:dawidolko/frontend-skills learn --dry-run
Stack:
  project: react 19.3.1, typescript 7.0.2, tailwind, vitest, testing-library
No change in the stack.
Agents: Claude Code
Skills (13): fe-a11y-aria (~1080 tokens), fe-a11y-carousel-toast (~791 tokens), fe-a11y-combobox (~872 tokens), fe-a11y-core (~1097 tokens), fe-a11y-dialog (~858 tokens), fe-a11y-forms (~875 tokens), fe-a11y-keyboard (~1157 tokens), fe-a11y-media (~781 tokens), fe-a11y-menus (~872 tokens), fe-a11y-tables (~864 tokens), fe-a11y-tabs-accordion (~821 tokens), fe-a11y-testing (~621 tokens), fe-a11y-visual (~1009 tokens)
Skills folders: .claude/skills
Unchanged: 40 files
```

Your settings under `audit`, helpers marked `"source": "person"` and the choice made with `init --only` or `--without` stay.
