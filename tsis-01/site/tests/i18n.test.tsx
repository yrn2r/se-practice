import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { translations } from '../src/i18n/translations'
import { renderApp, setBrowserLanguage } from './helpers'

const STORAGE_KEY = 'yernur-portfolio-lang'

/** Lists every key path, recording array lengths, so the structures can be compared exactly. */
function shape(value: unknown, path = ''): string[] {
  if (Array.isArray(value)) {
    return [`${path}[len=${value.length}]`, ...value.flatMap((v, i) => shape(v, `${path}[${i}]`))]
  }
  if (value && typeof value === 'object') {
    return Object.keys(value)
      .sort()
      .flatMap((k) => shape((value as Record<string, unknown>)[k], path ? `${path}.${k}` : k))
  }
  return [path]
}

describe('i18n (FR-03, FR-04, NFR-03)', () => {
  afterEach(() => setBrowserLanguage('en-US'))

  it('T-01: en, ru and kz translations have identical structure', () => {
    const en = shape(translations.en)
    expect(shape(translations.ru)).toEqual(en)
    expect(shape(translations.kz)).toEqual(en)
  })

  it('T-02: a stored language choice is used on load', () => {
    window.localStorage.setItem(STORAGE_KEY, 'ru')
    renderApp('/')
    expect(screen.getAllByRole('link', { name: 'Работы' }).length).toBeGreaterThan(0)
    expect(screen.queryByRole('link', { name: 'Work' })).not.toBeInTheDocument()
  })

  it.each([
    ['kk-KZ', 'Жобалар'],
    ['ru-RU', 'Работы'],
    ['de-DE', 'Work'],
  ])('T-03: with no stored choice, browser language %s shows "%s"', (browserLang, navLabel) => {
    setBrowserLanguage(browserLang)
    renderApp('/')
    expect(screen.getAllByRole('link', { name: navLabel }).length).toBeGreaterThan(0)
  })

  it('T-04: switching to KZ updates text without reload and is persisted', async () => {
    const user = userEvent.setup()
    renderApp('/')
    expect(screen.getAllByRole('link', { name: 'Work' }).length).toBeGreaterThan(0)

    await user.click(screen.getByRole('button', { name: 'KZ' }))

    expect(screen.getAllByRole('link', { name: 'Жобалар' }).length).toBeGreaterThan(0)
    expect(screen.getByRole('button', { name: 'KZ' })).toHaveAttribute('aria-pressed', 'true')
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('kz')
  })
})
