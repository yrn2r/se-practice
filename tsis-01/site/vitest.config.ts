// TSIS #01: test configuration. This is a separate file so that vite.config.ts stays unchanged.
// Tests live in ./tests, outside src/, so `tsc -b` (part of `npm run build`) does not include them.
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./tests/setup.ts'],
    include: ['tests/**/*.test.{ts,tsx}'],
    css: false,
  },
})
