# Worked example: a lesson that will be found again

The owner wrote in a review: "We never write px for text, there is a function for it."

## Bad

```scss src/styles/card.scss
.card { font-size: 15px; }
```

The audit reports `css/rem-units`. A person or the agent checks `tooling/use-project-scripts`.

## Good

```scss src/styles/card.scss
@use 'tools';

.card { font-size: tools.rem(15px); }
```

## Why

- The remark is about every file, not about this card. Repaired only here, it comes back next week.
- In `.frontend-skills/lessons.md` it is one line with a date, the rule and the way it is done here: "Text sizes use `tools.rem()` from `src/styles/_tools.scss`. [css/rem-helper]"
- The helper in the profile (`helpers.rem`) lets the audit find the next place by itself.
- "The owner likes small cards" is not a lesson. It was one decision for one card.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills learn` shows the helper in the profile.
- [ ] The lesson says what to do, where the helper is and which rule it belongs to.
- [ ] No lesson says the opposite; an old one is replaced, not joined.
- [ ] Nothing private is in it: no names of customers, no keys.
