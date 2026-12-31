<!-- Written by tools/docs.mjs from skills/frameworks/fe-web-components/SKILL.md. Change the skill, not this page. -->

# Web components and Lit (`fe-web-components`)

Writes and reviews custom elements, plain or with Lit 3 - names, lifecycle, attributes and properties, shadow DOM styling, events, form-associated controls with ElementInternals, accessibility across the shadow boundary. Use when defining a custom element, writing a LitElement, wrapping a native control in shadow DOM, or asked to review a web component.

| | |
| --- | --- |
| Area | Frameworks and component libraries |
| Installed when the project has | `lit`, `webc` |
| Loaded for files like | `**/*.js` `**/*.ts` `**/*.css` `**/*.html` |
| Size (estimated tokens) | 76 always, 1127 when used, 503 and 1699 for the reference |
| Source | [SKILL.md](../../skills/frameworks/fe-web-components/SKILL.md), [example.md](../../skills/frameworks/fe-web-components/references/example.md), [web-components.md](../../skills/frameworks/fe-web-components/references/web-components.md) |

## What it tells the agent

- Name elements lowercase with a hyphen and a project prefix (`acme-date-picker`) (webc/valid-name).
- The constructor calls `super()` and never reads or adds attributes or children; do that in `connectedCallback` (webc/constructor-no-attributes).
- Next to `:host { display: … }` write `:host([hidden]) { display: none }` (webc/host-hidden).
- Never declare a Lit reactive property as a JavaScript class field; set it in the constructor or use `accessor` (webc/lit-class-fields).
- Replace reactive arrays and objects instead of mutating them (webc/lit-immutable-updates).
- `unsafeHTML`, `unsafeSVG` and `unsafeStatic` only get constants or sanitized strings (webc/lit-unsafe-html).
- Build autonomous elements around native ones; no `is=` built-ins, which Safari lacks (webc/no-customized-builtins).
- Custom form controls are form-associated and report value and validity through `ElementInternals` (webc/form-associated).
- Keep `for` and `aria-*` id references inside one tree; they do not cross a shadow root (webc/aria-idrefs-same-tree).
- Remove global listeners, timers and observers in `disconnectedCallback` (js/listener-cleanup).
- Inside the shadow root use real `<button>`, `<a>` and `<input>`, not `div` with `role` (a11y/no-click-on-static).

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`webc/valid-name`](../../rules/webc/valid-name/rule.md) | serious | audit | A custom element name is lowercase, starts with a letter, contains a hyphen and is not a reserved name, or define() throws. |
| [`webc/constructor-no-attributes`](../../rules/webc/constructor-no-attributes/rule.md) | serious | audit | A custom element constructor never reads or adds attributes or children; do that in connectedCallback. |
| [`webc/host-hidden`](../../rules/webc/host-hidden/rule.md) | moderate | audit | Shadow styles that give :host a display also add :host([hidden]) { display none }, or the hidden attribute stops working. |
| [`webc/lit-class-fields`](../../rules/webc/lit-class-fields/rule.md) | serious | audit | In JavaScript, a Lit reactive property is never also declared as a class field; the field hides Lit's accessor and updates stop. |
| [`webc/lit-immutable-updates`](../../rules/webc/lit-immutable-updates/rule.md) | moderate | audit | A Lit reactive array is replaced, not mutated in place (push, splice, sort), unless requestUpdate() follows. |
| [`webc/lit-unsafe-html`](../../rules/webc/lit-unsafe-html/rule.md) | serious | audit | Lit's unsafeHTML, unsafeSVG and unsafeStatic only receive strings the developer wrote or sanitized, never data. |
| [`webc/no-customized-builtins`](../../rules/webc/no-customized-builtins/rule.md) | moderate | audit | Build autonomous custom elements that wrap a native element; do not extend built-ins with is=, which Safari does not support. |
| [`webc/form-associated`](../../rules/webc/form-associated/rule.md) | serious | a person | A custom form control is form-associated (formAssociated and attachInternals) and reports its value and validity to the form. |
| [`webc/aria-idrefs-same-tree`](../../rules/webc/aria-idrefs-same-tree/rule.md) | serious | a person | id references (for, aria-labelledby, aria-describedby, aria-controls) point at an element in the same DOM tree, not across a shadow root. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-web-components
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-web-components/)
