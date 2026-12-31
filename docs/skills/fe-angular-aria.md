<!-- Written by tools/docs.mjs from skills/frameworks/fe-angular-aria/SKILL.md. Change the skill, not this page. -->

# Angular Aria (`fe-angular-aria`)

Builds accessible custom widgets in Angular with the headless directives of @angular/aria - listbox, combobox, select, menu, tabs, tree, grid, toolbar and accordion - with your own markup and styles. Use when an Angular project imports from @angular/aria, when writing a custom select, autocomplete, tree or toolbar, or choosing between a native element, Angular Material, the CDK and Angular Aria.

| | |
| --- | --- |
| Area | Frameworks and component libraries |
| Installed when the project has | `angular-aria` |
| Loaded for files like | `**/*.component.html` `**/*.html` `**/*.ts` |
| Size (estimated tokens) | 83 always, 741 when used, 896 and 366 for the reference |
| Source | [SKILL.md](../../skills/frameworks/fe-angular-aria/SKILL.md), [angular-aria.md](../../skills/frameworks/fe-angular-aria/references/angular-aria.md), [example.md](../../skills/frameworks/fe-angular-aria/references/example.md) |

## What it tells the agent

- Native first: `<select>`, `<details>`, `<button>`; a directive only for what they cannot do (a11y/prefer-native-element).
- Every listbox, toolbar, tree, grid and tab list has `aria-label` or `aria-labelledby` (ui/angular-aria-name).
- The directives write roles, `aria-*` and `tabindex`; do not write them by hand on the same element (a11y/state-exposed).
- State is a signal bound both ways: `[(value)]`, `[(expanded)]`. The value of a listbox is an array.
- Style `[aria-selected='true']`, `[data-active='true']` and `:focus-visible`: the active item and the chosen one differ.
- Track options by an id, so the active item survives a new list (angular/for-track-id).
- `@angular/aria`, `@angular/cdk` and `@angular/core` have the same version.
- The popup is your work: `cdkConnectedOverlay` places it, the directive does not.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`ui/angular-aria-name`](../../rules/ui/angular-aria-name/rule.md) | serious | audit | A listbox, toolbar, tree, grid or tab list of Angular Aria has a name. |
| [`a11y/prefer-native-element`](../../rules/a11y/prefer-native-element/rule.md) | minor | audit | Use the native element instead of a role it already provides (button, a href, input, h1–h6, nav, main, ul, li). |
| [`angular/for-track-id`](../../rules/angular/for-track-id/rule.md) | moderate | audit | An @for block tracks a stable unique field of the item (track item.id), not the item object itself. |
| [`a11y/state-exposed`](../../rules/a11y/state-exposed/rule.md) | serious | a person | Custom toggles, disclosures and selections expose their state (aria-expanded, aria-pressed, aria-checked, aria-selected). |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-angular-aria
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-angular-aria/)
