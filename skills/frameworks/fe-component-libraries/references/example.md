# Worked example: one library for dialogs and menus

The task: "Add a menu." The project uses Radix; the first version brought another library.

## Bad

```json
{
  "name": "shop",
  "dependencies": {
    "@headlessui/react": "2.2.0",
    "@radix-ui/react-dialog": "1.1.15",
    "react": "19.2.0"
  }
}
```

The audit finds nothing here, because no script can judge it. A person or the agent checks `ui/one-primitive-library`.

## Good

```json
{
  "name": "shop",
  "dependencies": {
    "@radix-ui/react-dialog": "1.1.15",
    "@radix-ui/react-dropdown-menu": "2.1.16",
    "react": "19.2.0"
  }
}
```

## Why

- Two libraries mean two ways to trap the focus. A menu of one inside a dialog of the other closes the dialog or loses the focus.
- Both bring their own code for positions and layers, and the visitor downloads it twice.
- The next person has to learn two sets of names for the same parts.

## Checklist

- [ ] `npm ls` shows one library of primitives.
- [ ] Each library that stays has a skill or a page of documentation the agent has read.
- [ ] A native element was considered first: `dialog`, `popover`, `details`, `select`.
- [ ] Changing the library is a task of its own, screen by screen, and ends with the old one removed.
