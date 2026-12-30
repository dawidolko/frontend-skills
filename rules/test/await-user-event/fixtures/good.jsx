import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

const press = (user, key) => user.keyboard(key)

test('saves', async () => {
  const user = userEvent.setup()
  render(<Form />)
  await user.click(screen.getByRole('button', { name: 'Save' }))
  await Promise.all([
    user.hover(screen.getByRole('button'))
  ])
  await press(user, '{Enter}')
})
