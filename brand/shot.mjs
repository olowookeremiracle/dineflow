/**
 * Screenshot harness. Drives headless Chrome over CDP so each shot can emulate a
 * colour scheme and a viewport, and capture the full page rather than the fold.
 *
 * Usage: node brand/shot.mjs
 */
import { spawn } from 'node:child_process'
import { writeFileSync, mkdirSync } from 'node:fs'
import path from 'node:path'

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const PORT = 9333
const ROOT = process.cwd()
const OUT = path.join(ROOT, 'shots')
const BASE = process.env.BASE || 'http://localhost:5173'
mkdirSync(OUT, { recursive: true })

const CART = [
  { id: 'dinner-charred-octopus', qty: 2, note: 'No onions' },
  { id: 'drinks-matcha-latte', qty: 1, note: '' },
  { id: 'desserts-basque-cheesecake', qty: 1, note: '' },
]

// ONLY=menu-375-light,menu-375-dark re-shoots those jobs without the whole pass.
const only = process.env.ONLY ? process.env.ONLY.split(',').map((s) => s.trim()) : null

// Fills the checkout form through React's own value setter, then neutralises
// window.open so the WhatsApp hand-off doesn't spawn a popup target.
const FILL_CHECKOUT = `(() => {
  const setV = (el, v) => {
    const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype
    const setter = Object.getOwnPropertyDescriptor(proto, 'value').set
    setter.call(el, v)
    el.dispatchEvent(new Event('input', { bubbles: true }))
  }
  const name = document.querySelector('input[autocomplete="given-name"]')
  const table = document.querySelector('input[inputmode="numeric"]')
  const note = document.querySelector('#order-note')
  if (name) setV(name, 'Ada')
  if (table) setV(table, '12')
  if (note) setV(note, 'No onions, extra lemon')
  window.open = () => null
  return true
})()`

const CLICK_SEND = `(() => {
  const btn = Array.from(document.querySelectorAll('button')).find((b) => /Send order/i.test(b.textContent || ''))
  if (!btn) return 'no send button'
  btn.click()
  return 'clicked'
})()`

const jobs = [
  { name: 'sg-375-light', path: '/styleguide', w: 375, h: 812, scheme: 'light' },
  { name: 'sg-375-dark', path: '/styleguide', w: 375, h: 812, scheme: 'dark' },
  { name: 'sg-768-light', path: '/styleguide', w: 768, h: 1024, scheme: 'light' },
  { name: 'sg-768-dark', path: '/styleguide', w: 768, h: 1024, scheme: 'dark' },
  { name: 'sg-1440-light', path: '/styleguide', w: 1440, h: 900, scheme: 'light' },
  { name: 'sg-1440-dark', path: '/styleguide', w: 1440, h: 900, scheme: 'dark' },
  { name: 'home-375-light', path: '/', w: 375, h: 812, scheme: 'light' },
  { name: 'home-375-dark', path: '/', w: 375, h: 812, scheme: 'dark' },
  { name: 'home-1440-light', path: '/', w: 1440, h: 900, scheme: 'light' },
  { name: '404-375-light', path: '/nope', w: 375, h: 812, scheme: 'light' },
  { name: 'nav-375-light', path: '/', w: 375, h: 812, scheme: 'light', click: '[aria-label="Open menu"]', full: false },
  { name: 'nav-375-dark', path: '/', w: 375, h: 812, scheme: 'dark', click: '[aria-label="Open menu"]', full: false },
  { name: 'header-768', path: '/', w: 768, h: 96, scheme: 'light', full: false },
  { name: 'header-1440', path: '/', w: 1440, h: 96, scheme: 'light', full: false },

  // Phase 3 — menu and cart
  { name: 'menu-375-light', path: '/menu', w: 375, h: 812, scheme: 'light' },
  { name: 'menu-375-dark', path: '/menu', w: 375, h: 812, scheme: 'dark' },
  { name: 'menu-768-light', path: '/menu', w: 768, h: 1024, scheme: 'light' },
  { name: 'menu-1440-light', path: '/menu', w: 1440, h: 900, scheme: 'light' },
  { name: 'menu-1440-dark', path: '/menu', w: 1440, h: 900, scheme: 'dark' },
  { name: 'dish-375-light', path: '/menu?item=charred-octopus', w: 375, h: 812, scheme: 'light', full: false },
  { name: 'dish-375-dark', path: '/menu?item=charred-octopus', w: 375, h: 812, scheme: 'dark', full: false },
  { name: 'dish-1440-light', path: '/menu?item=charred-octopus', w: 1440, h: 900, scheme: 'light', full: false, rect: 'dialog[open] .df-sheet__panel' },
  { name: 'cart-375-light', path: '/cart', w: 375, h: 812, scheme: 'light', seed: CART },
  { name: 'cart-375-dark', path: '/cart', w: 375, h: 812, scheme: 'dark', seed: CART },
  { name: 'cart-375-fold-light', path: '/cart', w: 375, h: 812, scheme: 'light', seed: CART, full: false },
  { name: 'menu-375-fold-light', path: '/menu', w: 375, h: 812, scheme: 'light', full: false },
  { name: 'menu-375-fold-dark', path: '/menu', w: 375, h: 812, scheme: 'dark', full: false },
  { name: 'cart-1440-light', path: '/cart', w: 1440, h: 900, scheme: 'light', seed: CART },
  { name: 'cart-empty-375-light', path: '/cart', w: 375, h: 812, scheme: 'light' },

  // Phase 4 — checkout, success state, QR utility
  { name: 'checkout-375-light', path: '/checkout', w: 375, h: 812, scheme: 'light', seed: CART },
  { name: 'checkout-375-dark', path: '/checkout', w: 375, h: 812, scheme: 'dark', seed: CART },
  { name: 'checkout-375-fold-light', path: '/checkout', w: 375, h: 812, scheme: 'light', seed: CART, full: false },
  { name: 'checkout-1440-light', path: '/checkout', w: 1440, h: 900, scheme: 'light', seed: CART },
  { name: 'checkout-1440-dark', path: '/checkout', w: 1440, h: 900, scheme: 'dark', seed: CART },
  { name: 'success-375-light', path: '/checkout', w: 375, h: 812, scheme: 'light', seed: CART, full: false, script: FILL_CHECKOUT, clickFn: CLICK_SEND },
  { name: 'success-375-dark', path: '/checkout', w: 375, h: 812, scheme: 'dark', seed: CART, full: false, script: FILL_CHECKOUT, clickFn: CLICK_SEND },
  { name: 'success-1440-light', path: '/checkout', w: 1440, h: 900, scheme: 'light', seed: CART, full: false, script: FILL_CHECKOUT, clickFn: CLICK_SEND },
  { name: 'qr-375-light', path: '/qr', w: 375, h: 812, scheme: 'light' },
  { name: 'qr-375-dark', path: '/qr', w: 375, h: 812, scheme: 'dark' },
  { name: 'qr-1440-light', path: '/qr', w: 1440, h: 900, scheme: 'light' },
  { name: 'qr-table-375-light', path: '/qr?table=12', w: 375, h: 812, scheme: 'light' },
  { name: 'qr-print-375', path: '/qr?table=12', w: 375, h: 812, scheme: 'light', media: 'print', full: false },
  { name: 'checkout-768-light', path: '/checkout', w: 768, h: 1024, scheme: 'light', seed: CART },
  { name: 'checkout-768-dark', path: '/checkout', w: 768, h: 1024, scheme: 'dark', seed: CART },
  { name: 'qr-768-light', path: '/qr', w: 768, h: 1024, scheme: 'light' },
  { name: 'checkout-empty-375-light', path: '/checkout', w: 375, h: 812, scheme: 'light', full: false },

  // Phase 5 — home, visit, about, privacy
  { name: 'home-375-fold-light', path: '/', w: 375, h: 812, scheme: 'light', full: false },
  { name: 'home-768-light', path: '/', w: 768, h: 1024, scheme: 'light' },
  { name: 'home-1024-light', path: '/', w: 1024, h: 768, scheme: 'light' },
  { name: 'home-1440-dark', path: '/', w: 1440, h: 900, scheme: 'dark' },
  { name: 'home-768-dark', path: '/', w: 768, h: 1024, scheme: 'dark' },
  { name: 'visit-375-light', path: '/visit', w: 375, h: 812, scheme: 'light' },
  { name: 'visit-375-dark', path: '/visit', w: 375, h: 812, scheme: 'dark' },
  { name: 'visit-768-light', path: '/visit', w: 768, h: 1024, scheme: 'light' },
  { name: 'visit-1440-light', path: '/visit', w: 1440, h: 900, scheme: 'light' },
  { name: 'visit-1440-dark', path: '/visit', w: 1440, h: 900, scheme: 'dark' },
  { name: 'about-375-light', path: '/about', w: 375, h: 812, scheme: 'light' },
  { name: 'about-375-dark', path: '/about', w: 375, h: 812, scheme: 'dark' },
  { name: 'about-768-light', path: '/about', w: 768, h: 1024, scheme: 'light' },
  { name: 'about-1440-light', path: '/about', w: 1440, h: 900, scheme: 'light' },
  { name: 'about-1440-dark', path: '/about', w: 1440, h: 900, scheme: 'dark' },
  { name: 'privacy-375-light', path: '/privacy', w: 375, h: 812, scheme: 'light' },
  { name: 'privacy-375-dark', path: '/privacy', w: 375, h: 812, scheme: 'dark' },
  { name: 'privacy-768-light', path: '/privacy', w: 768, h: 1024, scheme: 'light' },
  { name: 'privacy-1440-light', path: '/privacy', w: 1440, h: 900, scheme: 'light' },
  { name: 'privacy-1440-dark', path: '/privacy', w: 1440, h: 900, scheme: 'dark' },
]

const profile = path.join(process.env.TEMP || '.', `df-shot-${Date.now()}`)
const chrome = spawn(
  CHROME,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--hide-scrollbars',
    '--no-first-run',
    '--disable-extensions',
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${profile}`,
    '--window-size=1440,900',
    'about:blank',
  ],
  { stdio: 'ignore', detached: false },
)

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function wsUrl() {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/version`)
      const json = await res.json()
      if (json.webSocketDebuggerUrl) return json.webSocketDebuggerUrl
    } catch {
      /* chrome not up yet */
    }
    await sleep(250)
  }
  throw new Error('chrome never exposed a debugging URL')
}

class Cdp {
  constructor(ws) {
    this.ws = ws
    this.id = 0
    this.pending = new Map()
    this.handlers = new Map()
    ws.addEventListener('message', (event) => {
      const msg = JSON.parse(event.data)
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id)
        this.pending.delete(msg.id)
        msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result)
      } else if (msg.method && this.handlers.has(msg.method)) {
        for (const fn of this.handlers.get(msg.method)) fn(msg.params)
      }
    })
  }

  once(method) {
    return new Promise((resolve) => {
      const fn = (params) => {
        this.handlers.get(method).delete(fn)
        resolve(params)
      }
      if (!this.handlers.has(method)) this.handlers.set(method, new Set())
      this.handlers.get(method).add(fn)
    })
  }

  on(method, fn) {
    if (!this.handlers.has(method)) this.handlers.set(method, new Set())
    this.handlers.get(method).add(fn)
  }

  send(method, params = {}, sessionId) {
    const id = ++this.id
    const message = { id, method, params }
    // Flattened CDP sessions carry the session id beside the method, not inside params.
    if (sessionId) message.sessionId = sessionId
    this.ws.send(JSON.stringify(message))
    return new Promise((resolve, reject) => this.pending.set(id, { resolve, reject }))
  }
}

const url = await wsUrl()
const ws = new WebSocket(url)
await new Promise((resolve, reject) => {
  ws.addEventListener('open', resolve, { once: true })
  ws.addEventListener('error', reject, { once: true })
})
const cdp = new Cdp(ws)

const { targetInfos } = await cdp.send('Target.getTargets')
const page = targetInfos.find((t) => t.type === 'page')
const { sessionId } = await cdp.send('Target.attachToTarget', { targetId: page.targetId, flatten: true })

// Everything below is scoped to the attached page session.
const sessionCall = (method, params = {}) => cdp.send(method, params, sessionId)

await sessionCall('Page.enable')
await sessionCall('Runtime.enable')

// Anything the page logs as an error or warning is a gate failure, so surface it.
const consoleProblems = []
cdp.on('Runtime.exceptionThrown', (params) => {
  consoleProblems.push(`exception: ${params.exceptionDetails?.exception?.description || params.exceptionDetails?.text}`)
})
cdp.on('Runtime.consoleAPICalled', (params) => {
  if (!['error', 'warning', 'assert'].includes(params.type)) return
  const text = params.args.map((a) => a.value ?? a.description ?? a.type).join(' ')
  consoleProblems.push(`${params.type}: ${text}`)
})

for (const job of jobs) {
  if (only && !only.includes(job.name)) continue
  consoleProblems.length = 0
  // The app persists an explicit choice, so the previous job's theme would stick.
  await sessionCall('Storage.clearDataForOrigin', {
    origin: new URL(BASE).origin,
    storageTypes: 'local_storage',
  })
  await sessionCall('Emulation.setDeviceMetricsOverride', {
    width: job.w,
    height: job.h,
    deviceScaleFactor: 1,
    mobile: job.w < 768,
  })
  await sessionCall('Emulation.setEmulatedMedia', {
    media: job.media || 'screen',
    features: [{ name: 'prefers-color-scheme', value: job.scheme }],
  })

  // Pin the theme through the app's own storage key. `prefers-color-scheme`
  // emulation is per-document and races navigations, so it cannot be trusted to
  // survive a fresh load; the stored choice is what the app actually honours.
  const boot = [
    `try { localStorage.setItem('dineflow.theme', ${JSON.stringify(job.scheme)}) } catch (e) {}`,
    job.seed
      ? `try { localStorage.setItem('dineflow.cart.v1', ${JSON.stringify(JSON.stringify(job.seed))}) } catch (e) {}`
      : '',
  ]
    .filter(Boolean)
    .join('\n')

  const { identifier: bootScript } = await sessionCall('Page.addScriptToEvaluateOnNewDocument', {
    source: boot,
  })

  const loaded = cdp.once('Page.loadEventFired')
  await sessionCall('Page.navigate', { url: BASE + job.path })
  await loaded
  await sleep(400)

  await sessionCall('Page.removeScriptToEvaluateOnNewDocument', { identifier: bootScript })

  // The load event can belong to a previous document (Vite serves fast SPA
  // navigations), which once captured the style guide under a 404 job name.
  const wanted = new URL(BASE + job.path).pathname
  for (let i = 0; i < 50; i++) {
    const { result } = await sessionCall('Runtime.evaluate', {
      expression: 'location.pathname',
      returnByValue: true,
    })
    if (result.value === wanted) break
    await sleep(100)
  }

  await sessionCall('Runtime.evaluate', {
    expression: 'document.fonts.ready.then(() => true)',
    awaitPromise: true,
    returnByValue: true,
  })
  await sleep(400)

  // Full-page shots grow the viewport to the document height. `captureBeyondViewport`
  // silently leaves off-screen images unpainted and misplaces fixed layers, so the
  // page is made genuinely that tall and captured as a plain viewport.
  let height = job.h
  if (job.full !== false) {
    const { cssContentSize } = await sessionCall('Page.getLayoutMetrics')
    height = Math.min(Math.ceil(cssContentSize.height), 6000)
    await sessionCall('Emulation.setDeviceMetricsOverride', {
      width: job.w,
      height,
      deviceScaleFactor: 1,
      mobile: job.w < 768,
    })
    await sleep(500)
  }

  const settled = await sessionCall('Runtime.evaluate', {
    expression: `(async () => {
      const imgs = Array.from(document.images)
      // Everything is in view now, but force the fetch and decode anyway: lazy
      // images in a resized viewport can still be deferred.
      for (const img of imgs) img.loading = 'eager'
      await Promise.race([
        Promise.all(imgs.map((img) => (img.decode ? img.decode().catch(() => null) : null))),
        new Promise((r) => setTimeout(r, 8000)),
      ])
      return JSON.stringify({
        total: imgs.length,
        pending: imgs.filter((i) => !i.complete).length,
        broken: imgs.filter((i) => i.complete && i.naturalWidth === 0).length,
        mqDark: matchMedia('(prefers-color-scheme: dark)').matches,
        htmlClass: document.documentElement.className,
        stored: localStorage.getItem('dineflow.theme'),
      })
    })()`,
    awaitPromise: true,
    returnByValue: true,
  })
  await sleep(400)
  const images = settled?.result?.value

  if (job.script) {
    await sessionCall('Runtime.evaluate', {
      expression: job.script,
      awaitPromise: true,
      returnByValue: true,
    })
    await sleep(300)
  }

  if (job.clickFn) {
    await sessionCall('Runtime.evaluate', { expression: job.clickFn, returnByValue: true })
    await sleep(900)
  }

  if (job.click) {
    await sessionCall('Runtime.evaluate', { expression: `document.querySelector('${job.click}').click()` })
    await sleep(600)
  }

  if (job.rect) {
    const probe = await sessionCall('Runtime.evaluate', {
      expression: `(() => {
        const el = document.querySelector('${job.rect}')
        if (!el) return 'missing'
        const b = el.getBoundingClientRect()
        return JSON.stringify({
          x: Math.round(b.x), y: Math.round(b.y),
          w: Math.round(b.width), h: Math.round(b.height),
          vw: innerWidth, vh: innerHeight,
          scrollW: document.documentElement.scrollWidth,
          transform: getComputedStyle(el).transform,
        })
      })()`,
      returnByValue: true,
    })
    console.log(`  rect ${job.rect}: ${probe.result.value}`)
  }

  const shot = await sessionCall('Page.captureScreenshot', { format: 'png' })
  const file = path.join(OUT, `${job.name}.png`)
  writeFileSync(file, Buffer.from(shot.data, 'base64'))
  const noise = consoleProblems.length ? `  ⚠ ${consoleProblems.length} console problem(s): ${consoleProblems.join(' | ')}` : ''
  console.log(`${job.name}  ${job.w}x${height}${images ? `  images ${images}` : ''}${noise}`)
}

ws.close()
chrome.kill()
