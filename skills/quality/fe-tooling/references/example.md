# Worked example: checks that everybody runs the same way

The task: "Set up the checks for the project."

## Bad

```json
{
  "name": "shop",
  "scripts": {
    "dev": "vite",
    "build": "vite build"
  },
  "devDependencies": {
    "typescript": "5.9.3",
    "vite": "7.2.0"
  }
}
```

The audit finds nothing here, because no script can judge it. A person or the agent checks `tooling/typecheck-separately`, `tooling/a11y-lint`.

## Good

```json
{
  "name": "shop",
  "scripts": {
    "dev": "vite",
    "build": "tsc --noEmit && vite build",
    "lint": "eslint .",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "check": "npm run lint && npm run typecheck && npm run test"
  },
  "devDependencies": {
    "eslint": "9.39.0",
    "eslint-plugin-jsx-a11y": "6.10.2",
    "typescript": "5.9.3",
    "vite": "7.2.0",
    "vitest": "4.0.0"
  }
}
```

## Why

- Vite only removes the types. It never checks them, so a build passes with type errors.
- One command, `check`, is what a person, an agent and CI run. Nobody has to remember three.
- The lint plugin finds a missing `alt` while typing, long before an audit.

## Checklist

- [ ] `npm run check` passes on a fresh clone after `npm ci`.
- [ ] There is one lock file, and CI installs from it.
- [ ] Put a type error into a file: the build stops.
- [ ] Nothing is formatted by two tools.
