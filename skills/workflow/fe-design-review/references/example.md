# Worked example: from "it looks off" to five lines

The task: "Say what is wrong with this screen and repair it."

## Bad

```css
.title { font-size: 23px; margin-bottom: 11px; }
.title-2 { font-size: 22px; margin-bottom: 14px; }
.save, .cancel, .export { background: #7c3aed; border-radius: 24px; box-shadow: 0 20px 40px rgb(0 0 0 / 25%); }
```

The audit reports `css/rem-units`. A person or the agent checks `design/type-scale`, `design/spacing-scale`, `design/one-primary`.

## Good

```css
.title { margin-bottom: var(--space-3); font-size: var(--text-xl); }
.save { border-radius: var(--radius); background: var(--action); color: var(--on-action); }
.cancel, .export { border: 1px solid var(--line-strong); border-radius: var(--radius); background: none; color: var(--ink); }
```

## Why

- 23 and 22 px are one size with a mistake. They become one step of the scale.
- Three filled buttons are no order. Saving is what people come for; the other two are outlines.
- A shadow of 40 px says that something floats. A button in a form does not float.
- "It looks off" cannot be repaired. "Two titles differ by 1 px" can.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills review` was read first: sizes, colours, spaces and the stock signs.
- [ ] The screen was seen at 390 and 1440 px, with real content, in both themes.
- [ ] Each remark names the place, the reason and the change.
- [ ] The look that the owner chose stays. The review repairs it, it does not replace it.
- [ ] A picture before and one after are in the answer.
