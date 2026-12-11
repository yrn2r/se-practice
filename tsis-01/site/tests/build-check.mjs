// TSIS #01 — T-18: static checks on the production build (NFR-02, NFR-05, NFR-06, FR-13).
// Run with `npm run test:build`, which runs `npm run build` first.
// Exits with code 1 if any check fails.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist')
const results = []
const check = (name, ok, detail = '') => results.push({ name, ok, detail })

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f)
    return statSync(p).isDirectory() ? walk(p) : [p]
  })
}

check('dist/ exists', existsSync(dist))
if (existsSync(dist)) {
  const indexPath = join(dist, 'index.html')
  const index = existsSync(indexPath) ? readFileSync(indexPath, 'utf8') : ''
  check('dist/index.html exists', index.length > 0)
  check('index.html has #root mount point', index.includes('<div id="root"></div>'))
  check('index.html loads a built JS bundle', /<script type="module"[^>]+src="\/assets\/[^"]+\.js"/.test(index))
  check('index.html has <title> and meta description', /<title>.+<\/title>/.test(index) && index.includes('name="description"'))

  const ht = join(dist, '.htaccess')
  const htText = existsSync(ht) ? readFileSync(ht, 'utf8') : ''
  check('dist/.htaccess exists (InfinityFree SPA fallback)', htText.length > 0)
  check('.htaccess rewrites unknown paths to /index.html', htText.includes('RewriteRule . /index.html [L]'))

  const files = walk(dist)
  const envFiles = files.filter((f) => /(^|[\\/])\.env/.test(f))
  check('no .env files in dist/', envFiles.length === 0, envFiles.join(', '))

  // Only the public anon key may be in the bundle. Fail if a service-role JWT
  // or a new-style secret key appears anywhere in the text assets.
  const leaks = []
  for (const f of files.filter((f) => /\.(js|html|css|json|txt)$/.test(f))) {
    const text = readFileSync(f, 'utf8')
    if (text.includes('sb_secret_')) leaks.push(`${f}: sb_secret_ key`)
    for (const jwt of text.match(/eyJ[A-Za-z0-9_-]+\.eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/g) ?? []) {
      try {
        const payload = JSON.parse(Buffer.from(jwt.split('.')[1], 'base64url').toString('utf8'))
        if (payload.role === 'service_role') leaks.push(`${f}: service_role JWT`)
      } catch {
        /* not a JWT */
      }
    }
  }
  check('no Supabase service-role or secret keys in dist/', leaks.length === 0, leaks.join('; '))
}

for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.detail ? `  (${r.detail})` : ''}`)
const failed = results.filter((r) => !r.ok).length
console.log(`\n${results.length - failed}/${results.length} build checks passed`)
process.exit(failed ? 1 : 0)
