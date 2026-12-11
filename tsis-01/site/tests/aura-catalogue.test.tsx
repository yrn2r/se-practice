import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import ScentFinder from '../src/projects/aura/components/ScentFinder'
import { renderApp } from './helpers'

const ALL = ['VERDE', 'NOIR', 'ÉCLAT', 'SABLE', 'LUNA', 'EMBER', 'MIST']

const cardTitles = () => screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)

describe('AURA catalogue (FR-06, FR-09, FR-10, PR-02)', () => {
  it('T-08: /projects/aura shows all 7 fragrances and the fictional-brand notice', () => {
    renderApp('/projects/aura')
    expect(cardTitles()).toEqual(ALL)
    expect(
      screen.getByText('AURA is a fictional concept brand created for portfolio purposes.'),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Portfolio/ })).toHaveAttribute('href', '/')
  })

  it('T-09: gender filters show the right subsets', async () => {
    const user = userEvent.setup()
    renderApp('/projects/aura')

    await user.click(screen.getByRole('tab', { name: 'For Him' }))
    await waitFor(() => expect(cardTitles()).toEqual(['NOIR', 'EMBER']))

    await user.click(screen.getByRole('tab', { name: 'For Her' }))
    await waitFor(() => expect(cardTitles()).toEqual(['ÉCLAT', 'LUNA']))

    await user.click(screen.getByRole('tab', { name: 'Unisex' }))
    await waitFor(() => expect(cardTitles()).toEqual(['VERDE', 'SABLE', 'MIST']))
  })

  it('T-10: a product page shows name and default (50 ml) price; an unknown slug shows not-found', () => {
    renderApp('/projects/aura/fragrance/verde')
    expect(screen.getByRole('heading', { level: 1, name: 'VERDE' })).toBeInTheDocument()
    expect(screen.getByText('€125')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Add to Cart/ })).toBeInTheDocument()
  })

  it('T-10b: an unknown fragrance slug shows the not-found message', () => {
    renderApp('/projects/aura/fragrance/does-not-exist')
    expect(screen.getByText('Lost the scent.')).toBeInTheDocument()
  })

  it('T-14: Scent Finder recommends VERDE for Fresh + Rain', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <ScentFinder />
      </MemoryRouter>,
    )
    await user.click(screen.getByRole('button', { name: 'Fresh' }))
    await user.click(await screen.findByRole('button', { name: 'Rain' }))

    expect(await screen.findByRole('heading', { name: 'VERDE' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Discover VERDE' })).toHaveAttribute(
      'href',
      '/projects/aura/fragrance/verde',
    )
  })
})
