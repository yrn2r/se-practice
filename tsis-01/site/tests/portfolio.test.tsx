import { screen } from '@testing-library/react'
import { renderApp } from './helpers'

describe('Portfolio home (FR-01, FR-02, FR-05, FR-06, FR-08, PR-01, PR-02)', () => {
  it('T-05: renders every home section with a nav link to it', () => {
    const { container } = renderApp('/')
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()

    for (const [id, label] of [
      ['work', 'Work'],
      ['services', 'Services'],
      ['about', 'About'],
      ['contact', 'Contact'],
    ]) {
      expect(container.querySelector(`section#${id}`)).not.toBeNull()
      const hrefs = screen.getAllByRole('link', { name: label }).map((a) => a.getAttribute('href'))
      expect(hrefs).toContain(`#${id}`)
    }
  })

  it('T-06: AURA links to its case study; concept projects are labelled and not linked', () => {
    const { container } = renderApp('/')
    expect(container.querySelectorAll('a[href="/projects/aura"]').length).toBe(3)

    expect(screen.getAllByText('Concept project — not a real client engagement.')).toHaveLength(2)
    expect(screen.getByRole('heading', { name: 'NOIR COFFEE' }).closest('a')).toBeNull()
    expect(screen.getByRole('heading', { name: 'VERTEX' }).closest('a')).toBeNull()
  })

  it('T-07: contact links are correct and external links open safely', () => {
    const { container } = renderApp('/')
    expect(screen.getByRole('link', { name: /y\.ak6ergen@gmail\.com/ })).toHaveAttribute(
      'href',
      'mailto:y.ak6ergen@gmail.com',
    )
    expect(screen.getByRole('link', { name: /github\.com\/yrn2r/ })).toHaveAttribute(
      'href',
      'https://github.com/yrn2r',
    )

    const external = container.querySelectorAll('a[href^="https://t.me/"], a[href^="https://github.com/"]')
    expect(external.length).toBeGreaterThanOrEqual(3)
    external.forEach((a) => {
      expect(a).toHaveAttribute('target', '_blank')
      expect(a.getAttribute('rel')).toContain('noreferrer')
    })
  })
})
