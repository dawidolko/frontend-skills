# Worked example: what to look at in somebody's change

The task: "Review this change." It adds a message after saving.

## Bad

```tsx src/save.test.tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Save } from './save'

it.only('saves', async () => {
  const { container } = render(<Save />)
  userEvent.click(container.querySelector('.save'))
  expect(container.querySelector('.toast')).toBeTruthy()
})
```

The audit reports `test/await-user-event`. A person or the agent checks `a11y/status-message-live`.

## Good

```tsx src/save.test.tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Save } from './save'

it('says that the changes are saved', async () => {
  render(<Save />)
  await userEvent.click(screen.getByRole('button', { name: 'Save' }))
  expect(await screen.findByRole('status')).toHaveTextContent('Your changes are saved.')
})
```

## Why

- `it.only` is the first thing to say: with it the other tests do not run, and everything else in the change is unproven.
- The missing `await` lets the test end before the click has happened.
- The old test passes also when the message is empty or not announced. The question of the review is what the person notices.
- A remark names the place, what happens to whom, and a way out. Taste is marked as taste.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed --base main` ran first, so that people talk about what a script cannot see.
- [ ] The change was used, not only read: keyboard, 320 px, dark, slow network.
- [ ] Each remark says whether it stops the merge.
- [ ] Something good was named too, if there is something.
