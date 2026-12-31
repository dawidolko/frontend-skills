# Worked example: data from outside

The task: "Read the saved settings."

## Bad

```ts
type Settings = { theme: 'light' | 'dark'; size: number }

export function readSettings(): Settings {
  // @ts-ignore
  const saved: any = JSON.parse(localStorage.getItem('settings'))
  return saved as Settings
}
```

The audit reports `ts/no-explicit-any`, `ts/no-ts-ignore`. A person or the agent checks `ts/validate-untrusted`.

## Good

```ts
type Settings = { theme: 'light' | 'dark'; size: number }
const START: Settings = { theme: 'light', size: 16 }

const isSettings = (value: unknown): value is Settings =>
  typeof value === 'object' && value !== null && 'theme' in value && 'size' in value && (value.theme === 'light' || value.theme === 'dark') && typeof value.size === 'number'

export function readSettings(): Settings {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem('settings') ?? 'null')
    return isSettings(saved) ? saved : START
  } catch {
    return START
  }
}
```

## Why

- `as Settings` checks nothing. An old version of the app or an extension can have written anything there.
- `any` switches the checks off for every value that touches it. `unknown` asks for a check first.
- `@ts-ignore` hides the next mistake on that line too. It hid that `getItem` can return `null`.

## Checklist

- [ ] `npx tsc --noEmit` passes with `strict` on.
- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `ts/no-explicit-any` and no `ts/no-ts-ignore`.
- [ ] Everything that comes from a server, a file, the address or the storage goes through one check.
- [ ] `as` stays only where the code itself proves the type, with a line that says why.
