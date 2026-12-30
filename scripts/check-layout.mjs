// Layout and behaviour checks on the built site (real CSP): `npm run build && npm run check:layout`.
// Needs a local Chrome or Chromium; point CHROME at it if it is not /usr/bin/google-chrome-stable.
import { mkdirSync, readFileSync } from 'node:fs'
import { chromium } from 'playwright-core'
import { preview } from 'vite'
const server = await preview({ preview: { port: 4274 }, logLevel: 'silent' })
const BASE = server.resolvedUrls.local[0]
const OUT = process.env.OUT // set it to keep screenshots
if (OUT) mkdirSync(OUT, { recursive: true })
const sizes = [
  [1440, 900],
  [1366, 768],
  [768, 1024],
  [390, 844],
  [320, 568],
  [844, 390],
  [2560, 1080],
  [2536, 900],
  [1920, 1080],
  [1886, 900],
  [1366, 650],
  [1280, 600],
  [1024, 500],
]
const data = readFileSync('src/data/index.ts', 'utf8')
const ids = (name) =>
  [
    ...data
      .split(`const ${name} = [`)[1]
      .split('] as const')[0]
      .matchAll(/\bid: '([^']+)'/g),
  ].map((m) => m[1])
const topics = [
  ...data
    .split('export type TopicId =')[1]
    .split('export interface')[0]
    .matchAll(/'([^']+)'/g),
].map((m) => m[1])
const routes = [
  '',
  ...topics,
  ...ids('PROJECTS').map((id) => 'trabajo/' + id),
  ...ids('TOOLS').map((id) => 'github/' + id),
]
const shots = new Set([
  '',
  'trabajo',
  'contacto',
  'github',
  'stack',
  'trayectoria',
  'trabajo/sol-y-sombra',
  'github/poplienzo',
  'pocket-tape',
])
const browser = await chromium.launch({
  executablePath: process.env.CHROME || '/usr/bin/google-chrome-stable',
  headless: true,
})
const problems = []
for (const [w, h] of sizes)
  for (const lang of ['es', 'en']) {
    const context = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' })
    await context.addInitScript((l) => {
      if (!localStorage.getItem('fp_prefs'))
        localStorage.setItem('fp_prefs', JSON.stringify({ state: { lang: l }, version: 0 }))
    }, lang)
    const page = await context.newPage()
    const tag = `${w}x${h}-${lang}`
    page.on('console', (m) => ['error', 'warning'].includes(m.type()) && problems.push(`${tag} console: ${m.text()}`))
    page.on('pageerror', (e) => problems.push(`${tag} pageerror: ${e.message}`))
    page.on('requestfailed', (r) => problems.push(`${tag} failed: ${r.url()}`))
    page.on(
      'request',
      (r) =>
        !r.url().startsWith('http://localhost') &&
        !r.url().startsWith('data:') &&
        problems.push(`${tag} external: ${r.url()}`),
    )
    await page.goto(BASE)
    for (const route of routes) {
      // back to the wall first, so every view opens from its own home panel
      await page.evaluate(() => {
        location.hash = ''
      })
      await page.waitForFunction(() => !document.querySelector('.spread'))
      await page.evaluate((r) => {
        location.hash = r ? '#/' + r : ''
      }, route)
      await page.evaluate(() => document.fonts.ready)
      await page.waitForTimeout(120)
      const found = await page.evaluate(() => {
        const out = []
        const d = document.documentElement
        if (d.scrollWidth > innerWidth || d.scrollHeight > innerHeight || scrollX || scrollY)
          out.push(`scroll ${d.scrollWidth}x${d.scrollHeight}`)
        const texts = (el) => {
          const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT),
            res = []
          for (let n; (n = w.nextNode());) {
            if (!n.textContent.trim() || n.parentElement.closest('.sr-only')) continue
            const r = document.createRange()
            r.selectNodeContents(n)
            for (const rect of r.getClientRects()) res.push([n.textContent.trim().slice(0, 30), rect])
          }
          return res
        }
        const spread = document.querySelector('.spread')
        const card = spread?.querySelector('.ficha')
        const cells = card
          ? []
          : spread
            ? spread.querySelectorAll('.back:not(.back--blank)')
            : document.querySelectorAll('.tile')
        for (const c of cells) {
          // photos and the home tiles' transformed type overflow on purpose; content cells must not scroll
          if (spread && (c.scrollWidth > c.clientWidth + 1 || c.scrollHeight > c.clientHeight + 1))
            out.push(
              `overflow in ${c.dataset.area} ${c.scrollWidth - c.clientWidth}w ${c.scrollHeight - c.clientHeight}h`,
            )
          const box = c.getBoundingClientRect()
          const big = c.matches('.tile--years, .tile--work, .tile--hello')
          for (const [t, r] of texts(c)) {
            // the glyph box of the big type overshoots its line in proportion to its size
            const slack = big ? Math.max(11, r.height * 0.1) : 1
            if (
              r.left < box.left - 1 ||
              r.right > box.right + 1 ||
              r.top < box.top - slack ||
              r.bottom > box.bottom + slack
            )
              out.push(
                `cut in cell ${c.dataset.area} "${t}" ${Math.round(r.right - box.right)}r ${Math.round(r.bottom - box.bottom)}b ${Math.round(box.left - r.left)}l ${Math.round(box.top - r.top)}t`,
              )
          }
          for (const el of c.querySelectorAll(
            'a,button,input,textarea,img,svg.back-svg,.pads,.stepper,.landings,.field',
          )) {
            const r = el.getBoundingClientRect()
            if (
              el.tagName !== 'IMG' &&
              (r.bottom > box.bottom + 1 || r.top < box.top - 1 || r.right > box.right + 1 || r.left < box.left - 1)
            )
              out.push(`cut control in ${c.dataset.area} <${el.tagName}> ${el.textContent.trim().slice(0, 20)}`)
          }
        }
        if (card) {
          // on wide screens everything fits; on phones the card scrolls and the buttons stay in view
          if (innerWidth > 760)
            for (const part of card.querySelectorAll(
              '.ficha-shot, .ficha-title, .ficha-tech, .ficha-links, .ficha-nav',
            ))
              if (part.scrollHeight > part.clientHeight + 1 || part.scrollWidth > part.clientWidth + 1)
                out.push(`card overflow ${part.className} ${part.scrollHeight - part.clientHeight}h`)
          if (card.scrollWidth > card.clientWidth + 1) out.push('card scrolls sideways')
          for (const el of card.querySelectorAll('.ficha-nav button')) {
            if (new Set(texts(el).map(([, t]) => Math.round(t.top))).size > 1)
              out.push(`card button wraps ${el.textContent}`)
            const r = el.getBoundingClientRect()
            if (r.bottom > innerHeight + 1 || r.right > innerWidth + 1 || r.top < 0)
              out.push(`card button out of view ${el.textContent}`)
          }
        } else if (spread) {
          const prose = spread.querySelector('.prose'),
            p = prose.getBoundingClientRect()
          for (const [t, r] of texts(prose))
            if (r.bottom > p.bottom + 1.5) out.push(`prose cut bottom "${t}" ${Math.round(r.bottom - p.bottom)}`)
          for (const el of prose.querySelectorAll('img,a')) {
            const r = el.getBoundingClientRect()
            if (r.bottom > p.bottom + 1.5) out.push(`prose el cut ${el.tagName} ${Math.round(r.bottom - p.bottom)}`)
          }
          const sheet = spread.querySelector('.sheet').getBoundingClientRect()
          for (const [t, r] of texts(spread.querySelector('.sheet-foot')))
            if (r.right > sheet.right || r.bottom > sheet.bottom) out.push(`foot cut "${t}"`)
        } else {
          // time, language button, name and cats never touch each other
          const big = document.querySelector('.intro-big')
          const block = big.getBoundingClientRect()
          // one box per line of the name: the glyphs' width, the line box's height
          const lines = [...big.childNodes]
            .filter((n) => n.nodeType === Node.TEXT_NODE)
            .map((n, i) => {
              const range = document.createRange()
              range.selectNodeContents(n)
              const { left, right } = range.getBoundingClientRect()
              const top = block.top + (i * block.height) / 2
              return { left, right, top, bottom: top + block.height / 2 }
            })
          const mark = big.querySelector('.brand-mark').getBoundingClientRect()
          const boxes = [
            ['clock', document.querySelector('.clock').getBoundingClientRect()],
            ['switch', document.querySelector('.wall .lang-switch').getBoundingClientRect()],
            ['name', ...lines],
            ['cats', mark],
          ]
          boxes.forEach(([a, ...ra], i) =>
            boxes.slice(i + 1).forEach(([b, ...rb]) => {
              for (const p of ra)
                for (const q of rb) {
                  const x = Math.min(p.right, q.right) - Math.max(p.left, q.left)
                  const y = Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top)
                  if (x > 0.5 && y > 0.5) out.push(`overlap ${a}/${b} ${Math.round(x)}x${Math.round(y)}`)
                }
            }),
          )
          // the cats sit on the PINILLA line, inside their tile
          const line = lines[1]
          const tile = big.closest('.tile').getBoundingClientRect()
          if (mark.left < line.right || mark.right > tile.right || mark.top < line.top || mark.bottom > line.bottom + 1)
            out.push(`mark off the name line ${Math.round(mark.right - tile.right)}r`)
        }
        return out
      })
      found.forEach((f) => problems.push(`${tag} #/${route}: ${f}`))
      if (OUT && shots.has(route))
        await page.screenshot({ path: `${OUT}/${tag}-${route.replace('/', '_') || 'mural'}.png` })
    }
    await context.close()
  }

// Keyboard, focus, Escape, Back, pages, audio and both motion settings
for (const reducedMotion of ['no-preference', 'reduce']) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion })
  await page.addInitScript(() => {
    const Real = window.AudioContext
    window.contexts = []
    window.AudioContext = class extends Real {
      constructor() {
        super()
        window.contexts.push(this)
      }
    }
  })
  page.on(
    'console',
    (m) => ['error', 'warning'].includes(m.type()) && problems.push(`${reducedMotion} console: ${m.text()}`),
  )
  page.on('pageerror', (e) => problems.push(`${reducedMotion} pageerror: ${e.message}`))
  const check = async (name, fn) => {
    try {
      await page.waitForFunction(fn, null, { timeout: 4000 })
    } catch {
      problems.push(`${reducedMotion}: ${name}`)
    }
  }
  const covered = () => document.querySelector('.wall--covered') && document.activeElement?.closest('.back--selected')
  const onWall = () => !document.querySelector('.spread') && !document.querySelector('.wall').inert
  await page.goto(BASE)
  await page.waitForTimeout(2000)
  await check('intro cover is removed', () => !document.querySelector('.intro-cover'))
  await page.focus('.tile[data-area="stack"]')
  await page.keyboard.press('Enter')
  await check('Enter opens, covers the wall and focuses Close', covered)
  await page.keyboard.press('Escape')
  await check('Escape closes', onWall)
  await check('focus returns to the panel', () => document.activeElement?.dataset.area === 'stack')
  await page.keyboard.press('Enter')
  await check('reopens', covered)
  await page.goBack()
  await check('Back closes', onWall)
  await page.click('.tile[data-area="work"]')
  await check('opens by click', covered)
  await check('index has pages', () => document.querySelector('.pager-count')?.textContent.startsWith('1 /'))
  await page.keyboard.press('ArrowRight')
  await check('arrow turns the page', () => document.querySelector('.pager-count').textContent.startsWith('2 /'))
  await page.click('.back--selected button')
  await check('Close button closes', onWall)
  await page.click('.tile[data-area="tape"]')
  await check('opens the sequencer', covered)
  await page.click('.back .pill[aria-pressed]')
  await check('audio runs', () => window.contexts[0]?.state === 'running')
  await page.keyboard.press('Escape')
  await check('audio stops on leaving', () => window.contexts[0].state === 'closed')
  await page.close()
}
// Cards by keyboard, the ASCII entrance and transition, and reduced motion
for (const reducedMotion of ['no-preference', 'reduce']) {
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 }, reducedMotion })
  const chunks = []
  page.on('request', (r) => r.url().includes('/ascii-') && chunks.push(r.url()))
  page.on(
    'console',
    (m) => ['error', 'warning'].includes(m.type()) && problems.push(`${reducedMotion} console: ${m.text()}`),
  )
  page.on('pageerror', (e) => problems.push(`${reducedMotion} pageerror: ${e.message}`))
  const expect = async (name, fn) => {
    try {
      await page.waitForFunction(fn, null, { timeout: 4000 })
    } catch {
      problems.push(`${reducedMotion}: ${name}`)
    }
  }
  const moving = reducedMotion === 'no-preference'
  await page.goto(BASE)
  if (moving) await expect('entrance is drawn', () => document.querySelector('canvas.ascii-overlay'))
  else if (await page.$('canvas, .intro-cover')) problems.push('entrance with reduced motion')
  if (moving) await page.keyboard.press('Shift')
  await expect('a key skips the entrance', () => !document.querySelector('.ascii-overlay, .intro-cover'))
  const colors = () => page.evaluate(() => document.documentElement.getAttribute('style'))
  const before = await colors()
  await page.reload()
  if ((await colors()) === before) problems.push(`${reducedMotion}: palette repeated after a reload`)
  if (moving) {
    // every load draws it, and a window resize (a tiling compositor does it on open) must not cut it
    await expect('entrance again on reload', () => document.querySelector('canvas.ascii-overlay'))
    await page.setViewportSize({ width: 1100, height: 700 })
    await page.waitForTimeout(400)
    await expect('entrance survives a resize', () => document.querySelector('canvas.ascii-overlay')?.width === 1100)
    await page.setViewportSize({ width: 1366, height: 768 })
    await expect('entrance ends', () => !document.querySelector('.ascii-overlay, .intro-cover'))
  }
  const loaded = await colors()
  await page.click('.tile[data-area="work"]')
  if (moving) await expect('transition runs with the flip', () => document.querySelector('canvas.ascii-overlay'))
  else if (await page.$('canvas')) problems.push('transition with reduced motion')
  if (!moving && chunks.length) problems.push('reduced motion downloads the ASCII chunk')
  await expect('transition ends', () => !document.querySelector('canvas'))
  await page.click('.sheet-foot .lang-switch')
  await page.click('.sheet-foot .lang-switch')
  await page.setViewportSize({ width: 800, height: 1000 })
  await page.setViewportSize({ width: 1366, height: 768 })
  if ((await colors()) !== loaded) problems.push(`${reducedMotion}: palette changes after load`)
  await page.click('.prose a[href^="#/trabajo/"]')
  await expect('card focuses Close', () => document.activeElement?.closest('.ficha-nav'))
  const first = await page.evaluate(() => location.hash)
  await page.keyboard.press('ArrowRight')
  await page.waitForFunction((h) => location.hash !== h, first)
  await page.keyboard.press('ArrowLeft')
  await page.waitForFunction((h) => location.hash === h, first)
  await page.click('.ficha-meta .chip')
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('Escape')
  await expect(
    'Escape only closes the index',
    () => !document.querySelector('dialog[open]') && document.querySelector('.ficha'),
  )
  if ((await page.evaluate(() => location.hash)) !== first) problems.push('arrows act with the index open')
  await page.keyboard.press('Escape')
  await expect('Escape goes back to the list', () => location.hash === '#/trabajo' && !document.querySelector('.ficha'))
  await page.goBack()
  await expect('Back from the list reaches the wall', () => !document.querySelector('.spread'))
  await page.goto(BASE + '#/trabajo/sol-y-sombra')
  await page.evaluate(() => sessionStorage.clear())
  await page.reload()
  await page.waitForTimeout(300)
  if (await page.$('.ascii-overlay, .intro-cover')) problems.push(`${reducedMotion}: entrance on a direct link`)
  await page.close()
}
// Panel animations: each one starts on hover and leaves its tile exactly as it was
for (const [width, height] of [
  [1440, 900],
  [390, 844],
]) {
  const page = await browser.newPage({ viewport: { width, height } })
  const tag = `${width}x${height} animation`
  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && problems.push(`${tag} console: ${m.text()}`))
  page.on('pageerror', (e) => problems.push(`${tag} pageerror: ${e.message}`))
  await page.goto(BASE)
  await page.waitForSelector('.ascii-overlay', { state: 'attached' })
  await page.keyboard.press('Shift')
  await page.waitForSelector('.ascii-overlay, .intro-cover', { state: 'detached' })
  await page.evaluate(() => document.fonts.ready)
  // every box inside the tile, and how far the project count is from the centre of its circle
  const rest = (area) =>
    page.evaluate((a) => {
      const tile = document.querySelector(`.tile[data-area="${a}"]`)
      const boxes = [tile, ...tile.querySelectorAll('*:not(.fx-ring)')].map((el) => {
        const r = el.getBoundingClientRect()
        return [r.x, r.y, r.width, r.height].map(Math.round).join()
      })
      const circle = tile.querySelector('.circle')
      let off = 0
      if (circle) {
        const range = document.createRange()
        range.selectNodeContents(circle)
        const t = range.getBoundingClientRect()
        const c = circle.getBoundingClientRect()
        off = Math.max(
          Math.abs(t.x + t.width / 2 - c.x - c.width / 2),
          Math.abs(t.y + t.height / 2 - c.y - c.height / 2),
        )
      }
      return { boxes: boxes.join(' '), off }
    }, area)
  const areas = await page.$$eval('.wall .tile', (tiles) => tiles.map((t) => t.dataset.area))
  for (const area of areas) {
    const tile = page.locator(`.tile[data-area="${area}"]`)
    const shot = (name) => OUT && tile.screenshot({ path: `${OUT}/anim-${width}x${height}-${area}-${name}.png` })
    await page.mouse.move(-1, -1)
    const before = await rest(area)
    await shot('1-before')
    await tile.hover({ position: { x: 4, y: 4 } })
    if (!(await tile.evaluate((el) => el.classList.contains('play')))) problems.push(`${tag} ${area}: does not start`)
    if (OUT) await page.waitForTimeout(350)
    await shot('2-during')
    await page.mouse.move(-1, -1)
    await page.waitForFunction(() => !document.querySelector('.tile.play'), null, { timeout: 4000 })
    // the tail gesture eases back after the pointer leaves
    await page.waitForTimeout(700)
    const after = await rest(area)
    await shot('3-after')
    if (after.boxes !== before.boxes) problems.push(`${tag} ${area}: something moved`)
    if (before.off > 1 || after.off > 1) problems.push(`${tag} ${area}: count off centre ${before.off} ${after.off}`)
  }
  await page.focus('.tile[data-area="name"]')
  await page.keyboard.press('Tab')
  if (!(await page.$('.tile:focus-visible.play'))) problems.push(`${tag}: keyboard focus does not start it`)
  await page.close()
}
{
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })
  const page = await context.newPage()
  await page.goto(BASE)
  const turn = await page.waitForSelector('.tile.play', { timeout: 12000 }).catch(() => null)
  if (!turn) problems.push('touch: no turns')
  if (await page.$('.ascii-overlay, .intro-cover')) problems.push('touch: turn during the entrance')
  // a tap on a cell that opens nothing would also do: dispatch one without opening a panel
  await page.dispatchEvent('.wall', 'pointerdown')
  await page.waitForTimeout(9000)
  if (await page.$('.tile.play')) problems.push('touch: turns resume after a touch')
  await context.close()
}
{
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })
  const page = await context.newPage()
  await page.goto(BASE + '#/trabajo/sol-y-sombra')
  if (await page.$('.ficha-hint')) problems.push('touch screen mentions keys')
  if ((await page.$$('.ficha-nav button')).length < 3) problems.push('touch screen lacks buttons')
  await context.close()
}
await browser.close()
await server.close()
process.exitCode = problems.length ? 1 : 0
console.log(problems.length, 'problems')
const seen = {}
for (const p of problems) {
  const k = p.replace(/^\S+-(es|en) /, '').replace(/-?\d+/g, 'N')
  ;(seen[k] ||= []).push(p)
}
for (const v of Object.values(seen).slice(0, 70)) console.log(v.length > 1 ? `[x${v.length}] ` : '', v[0])
