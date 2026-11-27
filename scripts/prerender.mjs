// Simple static prerender: copy the built SPA entry to each route folder
// so /shop, /track, /login, /admin serve the app even on static hosts.
import { cpSync, existsSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

const dist = new URL('../dist/', import.meta.url).pathname
const entry = join(dist, 'index.html')
if (!existsSync(entry)) { console.error('dist/index.html not found — run vite build first'); process.exit(1) }
for (const route of ['shop', 'track', 'login', 'admin']) {
  const dir = join(dist, route)
  mkdirSync(dir, { recursive: true })
  cpSync(entry, join(dir, 'index.html'))
}
console.log('prerender: copied index.html to /shop, /track, /login, /admin')
