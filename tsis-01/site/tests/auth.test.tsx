import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderApp } from './helpers'

// tests/setup.ts mocks src/projects/aura/lib/supabase to `null`,
// i.e. the state of a build without VITE_SUPABASE_* variables.
describe('AURA account without Supabase configuration (FR-12, NFR-07)', () => {
  it('T-17: the Account dialog opens and shows a notice instead of the login form', async () => {
    const user = userEvent.setup()
    renderApp('/projects/aura')

    await user.click(screen.getAllByRole('button', { name: 'Account' })[0])

    const dialog = await screen.findByRole('dialog', { name: 'AURA account' })
    expect(within(dialog).getByText(/Supabase still needs to be connected/)).toBeInTheDocument()
    expect(within(dialog).queryByLabelText('Password')).not.toBeInTheDocument()

    await user.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  })
})
