import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

test('saves', () => {
  const user = userEvent.setup()
  render(<Form />)
  user.click(screen.getByRole('button', { name: 'Save' }))
  expect(screen.getByRole('status')).toHaveTextContent('Saved')
})
