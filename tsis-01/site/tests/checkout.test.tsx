import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderApp } from './helpers'

describe('AURA checkout and ordering (FR-11, PR-03)', () => {
  it('T-15: checkout with an empty cart redirects to the cart page', async () => {
    renderApp('/projects/aura/checkout')
    expect(await screen.findByText('Your cart is empty.')).toBeInTheDocument()
  })

  it('T-16: a visitor can place an order; the cart is emptied and form data is not stored', async () => {
    const user = userEvent.setup()
    window.localStorage.setItem(
      'aura-cart',
      JSON.stringify([{ fragranceId: 'verde', name: 'VERDE', slug: 'verde', size: '50ml', quantity: 2 }]),
    )
    renderApp('/projects/aura/checkout')

    expect(screen.getByRole('heading', { level: 1, name: 'Checkout' })).toBeInTheDocument()
    expect(screen.getAllByText('€250').length).toBeGreaterThan(0)

    await user.type(screen.getByLabelText('Full name'), 'Test Buyer')
    await user.type(screen.getByLabelText('Email'), 'buyer@example.com')
    await user.type(screen.getByLabelText('Address'), '1 Test Street')
    await user.type(screen.getByLabelText('City'), 'Almaty')
    await user.type(screen.getByLabelText('Postal code'), '050000')
    await user.type(screen.getByLabelText('Country'), 'Kazakhstan')
    await user.click(screen.getByRole('button', { name: 'Place order' }))

    const heading = await screen.findByRole('heading', { name: 'Thank you.' })
    const confirmation = heading.parentElement as HTMLElement
    expect(within(confirmation).getByText(/^Order AURA-\d{6}$/)).toBeInTheDocument()

    expect(window.localStorage.getItem('aura-cart')).toBe('[]')
    const everythingStored = Object.keys(window.localStorage)
      .map((k) => window.localStorage.getItem(k))
      .join(' ')
    expect(everythingStored).not.toContain('Test Buyer')
    expect(everythingStored).not.toContain('buyer@example.com')
  })
})
