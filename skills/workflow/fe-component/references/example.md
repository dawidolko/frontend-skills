# Worked example: a rating with five stars

The task: "Build a component to rate a repair." The agent starts to write before it looks.

## Bad

```jsx
export const Rating = ({ value, onChange }) => (
  <div className="rating">
    {[1, 2, 3, 4, 5].map((n) => (
      <span key={n} onClick={() => onChange(n)} style={{ color: n <= value ? '#fbbf24' : '#ddd' }}>★</span>
    ))}
  </div>
)
```

The audit reports `a11y/no-click-on-static`. A person or the agent checks `a11y/state-exposed`.

## Good

```jsx
export const Rating = ({ name, value, onChange }) => (
  <fieldset className="rating">
    <legend>How good was the repair?</legend>
    {[1, 2, 3, 4, 5].map((n) => (
      <label key={n} className={n <= value ? 'star star-on' : 'star'}>
        <input type="radio" name={name} value={n} checked={n === value} onChange={() => onChange(n)} className="visually-hidden" />
        <span aria-hidden="true">★</span>
        <span className="visually-hidden">{n} of 5</span>
      </label>
    ))}
  </fieldset>
)
```

## Why

- One out of five is what radio buttons do. They bring the arrow keys, the state and the value in the form.
- `visually-hidden` is the class the project already has. A second one would be made by an agent that did not look.
- The colours stand in the stylesheet with the tokens, so dark mode works too.
- The question is in the `legend`, because five stars alone do not say what is rated.

## Checklist

- [ ] Before the first line: `npx github:dawidolko/frontend-skills search "rating"` and a look at two components of the project.
- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports nothing.
- [ ] It was used with Tab and the arrow keys, at 320 px and in dark mode.
- [ ] Loading, empty, wrong and disabled were built, or it is said why they do not exist.
- [ ] The project's own lint and tests pass.
