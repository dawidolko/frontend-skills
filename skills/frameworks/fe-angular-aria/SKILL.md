---
name: fe-angular-aria
description: Builds accessible custom widgets in Angular with the headless directives of @angular/aria - listbox, combobox, select, menu, tabs, tree, grid, toolbar and accordion - with your own markup and styles. Use when an Angular project imports from @angular/aria, when writing a custom select, autocomplete, tree or toolbar, or choosing between a native element, Angular Material, the CDK and Angular Aria.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: Angular Aria
  area: frameworks
  lane: B
  requires: angular-aria
  globs: "**/*.component.html **/*.html **/*.ts"
  rules: "ui/angular-aria-name a11y/prefer-native-element angular/for-track-id a11y/state-exposed"
  version: 1.0.1
---

# Angular Aria

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

- Native first: `<select>`, `<details>`, `<button>`; a directive only for what they cannot do (a11y/prefer-native-element).
- Every listbox, toolbar, tree, grid and tab list has `aria-label` or `aria-labelledby` (ui/angular-aria-name).
- The directives write roles, `aria-*` and `tabindex`; do not write them by hand on the same element (a11y/state-exposed).
- State is a signal bound both ways: `[(value)]`, `[(expanded)]`. The value of a listbox is an array.
- Style `[aria-selected='true']`, `[data-active='true']` and `:focus-visible`: the active item and the chosen one differ.
- Track options by an id, so the active item survives a new list (angular/for-track-id).
- `@angular/aria`, `@angular/cdk` and `@angular/core` have the same version.
- The popup is your work: `cdkConnectedOverlay` places it, the directive does not.

## Do this

1. Choose: native element, then Angular Material when its look fits, then Angular Aria for a look of your own.
2. Import the directives per widget: `import { Listbox, Option } from '@angular/aria/listbox'`.
3. Write the markup, one directive per part, and a real `<button type="button">` for each control.
4. Bind the value to a signal, derive filtered lists with `computed`.
5. Render popup content with `ng-template` and the combobox popup directive, so it exists only while it is open.
6. Test with the harness of the widget (`@angular/aria/listbox/testing`), then with a keyboard.

## Check

- `npx github:dawidolko/frontend-skills audit --changed` finds containers without a name in the templates.
- By hand: arrows, Home, End, typing a letter, Escape, and right to left.

## References

- [references/angular-aria.md](references/angular-aria.md): which directive for which need, a listbox, an autocomplete with an overlay, selection modes and tests. Read it when you build a widget.
- [references/example.md](references/example.md): a list to choose from, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
