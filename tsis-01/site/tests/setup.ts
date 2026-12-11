// TSIS #01: shared test setup. Only browser APIs that jsdom lacks are stubbed here.
// No application source file is modified.
import '@testing-library/jest-dom/vitest'
import { afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'
import { MotionGlobalConfig } from 'framer-motion'

// Finish Framer Motion animations instantly, so that enter/exit transitions
// (e.g. AnimatePresence mode="wait") don't slow the tests down.
MotionGlobalConfig.skipAnimations = true

// The tests must never call a real Supabase project, even if a developer
// has a .env.local file. This simulates the "not configured" state, which the
// app supports by design (src/projects/aura/lib/supabase.ts exports null).
vi.mock('../src/projects/aura/lib/supabase', () => ({ supabase: null }))

// jsdom does not implement these browser APIs; Framer Motion and AURA use them.
class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return []
  }
  root = null
  rootMargin = ''
  thresholds = []
}
vi.stubGlobal('IntersectionObserver', IntersectionObserverStub)
window.scrollTo = vi.fn() as unknown as typeof window.scrollTo
Element.prototype.scrollIntoView = vi.fn()
if (!window.matchMedia) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }))
}

afterEach(() => {
  cleanup()
  window.localStorage.clear()
})
