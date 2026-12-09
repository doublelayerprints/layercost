import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { basename, join } from 'node:path'
import { gzipSync } from 'node:zlib'

const ASSETS_DIR = 'dist/assets'
const KB = 1024

function gzipBytes(path) {
  return gzipSync(readFileSync(path)).length
}

function gzipFiles(files) {
  return files.reduce((total, file) => total + gzipBytes(join(ASSETS_DIR, file)), 0)
}

const files = readdirSync(ASSETS_DIR).filter((file) => statSync(join(ASSETS_DIR, file)).isFile())
const html = readFileSync('dist/index.html', 'utf8')
const initialFiles = new Set(
  [...html.matchAll(/(?:src|href)="([^"]+\.js)"/g)].map((match) => basename(match[1])),
)

if (initialFiles.size === 0) {
  console.error('Budget: nessun JavaScript iniziale trovato in dist/index.html.')
  process.exit(1)
}

const jsFiles = files.filter((file) => file.endsWith('.js'))
const workerFiles = jsFiles.filter((file) => file.includes('worker'))
const lazyFiles = jsFiles.filter((file) => !initialFiles.has(file) && !workerFiles.includes(file))
const initialJsFiles = jsFiles.filter((file) => initialFiles.has(file))

const initialJsBytes = gzipFiles(initialJsFiles)
const workerBytes = gzipFiles(workerFiles)
const lazyBytes = gzipFiles(lazyFiles)
const cssBytes = gzipFiles(files.filter((file) => file.endsWith('.css')))
const fontBytes = gzipFiles(files.filter((file) => file.endsWith('.woff2')))
const htmlBytes = gzipBytes('dist/index.html')
// ADR-0035: the English landing is a second pre-rendered page with its own
// budget. A missing page is a build regression, not an absence: fail loudly.
const HTML_EN_PATH = 'dist/en/index.html'
const htmlEnMissing = !existsSync(HTML_EN_PATH)
const htmlEnBytes = htmlEnMissing ? Number.POSITIVE_INFINITY : gzipBytes(HTML_EN_PATH)

const checks = [
  {
    label: 'JS iniziale',
    bytes: initialJsBytes,
    // EVO-5 (ADR-0029): the public landing is the first screen and lives in the
    // initial chunk, together with its IT/EN copy. The measured size is 218.0 KB
    // gzip; the limit is raised from 210 KB to 230 KB with the motivation in
    // ADR-0029 and STATUS.md. EVO-3a (ADR-0026) had raised it to 210 KB.
    // EVO-7 (ADR-0031) adds visible names and quote audit tags: 229.9 KB gzip,
    // limit raised to 232 KB to keep a small margin on the initial chunk.
    // ADR-0032 replaces the native select menu with the app listbox: 232.1 KB
    // gzip, limit raised to 236 KB to cover the accessible combobox.
    // ADR-0033 adds the printer catalog: 233.6 KB gzip, within the same limit.
    // The compact printer list adds 1.1 KB: 234.7 KB gzip, still within 236 KB.
    // EVO-8 (ADR-0034) adds the admin console bootstrap: the `admin.*` IT/EN
    // keys live in the eager dictionaries and the admin store is wired into the
    // session bootstrap for the sidebar flag. The console itself stays lazy
    // (17.9 KB / 3.8 KB gzip): measured 239.0 KB gzip, limit raised to 240 KB.
    // EVO-11 (ADR-0037) adds password recovery: the `auth.recovery.*` IT/EN
    // keys and the two auth-store actions sit in the eager auth bootstrap
    // (measured 241.1 KB). The form page stays lazy; the limit is raised to
    // 243 KB to keep the same margin as before.
    // EVO-14 (ADR-0039) adds per-line extra quantities: the quantity field and
    // subtotal in the line editor plus the `line.*`/error keys (measured
    // 243.6 KB). Limit raised to 245 KB with the motivation in ADR-0039.
    limit: 245 * KB,
  },
  {
    label: 'Chunk lazy',
    bytes: lazyBytes,
    // ADR-0033 adds the lazy printer catalog page (+4.5 KB gzip); the measured
    // lazy total is 77.7 KB, so the limit stays at 80 KB.
    // EVO-11 (ADR-0037) adds the lazy password-recovery page (1.4 KB gzip):
    // measured 80.5 KB, limit raised to 82 KB.
    limit: 82 * KB,
  },
  {
    label: 'Worker .3mf',
    bytes: workerBytes,
    limit: 40 * KB,
  },
  { label: 'CSS', bytes: cssBytes, limit: 20 * KB },
  { label: 'Font WOFF2', bytes: fontBytes, limit: 120 * KB },
  {
    label: 'HTML',
    bytes: htmlBytes,
    // EVO-5 (ADR-0029): the Italian landing is pre-rendered into index.html for
    // crawlers and no-JS visitors. The gzip size is 6.1 KB; the limit is raised
    // from 4 KB to 10 KB with the motivation in ADR-0029.
    limit: 10 * KB,
  },
  {
    label: 'HTML EN',
    bytes: htmlEnBytes,
    // EVO-9 (ADR-0035): /en/index.html mirrors the Italian page (same head
    // structure, English copy and hreflang). Same 10 KB envelope; the check
    // also fails while the build does not produce the page.
    limit: 10 * KB,
  },
  {
    label: 'Totale iniziale',
    bytes: initialJsBytes + cssBytes + fontBytes,
    limit: 350 * KB,
  },
]

let failed = false
for (const check of checks) {
  const missing = check.bytes === Number.POSITIVE_INFINITY
  const used = missing ? 'assente' : `${(check.bytes / KB).toFixed(1)} KB`
  const limit = (check.limit / KB).toFixed(0)
  const status = check.bytes <= check.limit ? 'ok' : 'SFIDATO'
  if (check.bytes > check.limit) failed = true
  console.log(`${status.padEnd(8)} ${check.label.padEnd(22)} ${used.padStart(7)} / ${limit} KB`)
}if (failed) {
  console.error(
    '\nBudget di performance superato: riduci il bundle o aggiorna il budget con una motivazione.',
  )
  process.exit(1)
}
