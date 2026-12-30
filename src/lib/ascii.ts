/** ASCII animations on canvas. Loaded on demand; never runs with reduced motion (callers check). */
import { rippleDelay, TURN_IN, TURN_OUT } from './flip'

const RAMP = ' .:-=+*#%@'
const NOISE = '01<>/\\{}[]#$%&*+=?'
const token = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim()
const noise = () => NOISE[(Math.random() * NOISE.length) | 0]

function overlay() {
  const canvas = document.body.appendChild(document.createElement('canvas'))
  canvas.className = 'ascii-overlay'
  canvas.setAttribute('aria-hidden', 'true')
  const ctx = canvas.getContext('2d')!
  const grid = { canvas, ctx, cw: 0, ch: 0, width: 0, height: 0, fit }
  /** Sizes the canvas and its character grid to the window; true when that changed. */
  function fit() {
    if (grid.width === innerWidth && grid.height === innerHeight) return false
    grid.width = innerWidth
    grid.height = innerHeight
    const dpr = Math.min(devicePixelRatio || 1, 2)
    canvas.width = innerWidth * dpr
    canvas.height = innerHeight * dpr
    ctx.scale(dpr, dpr)
    const size = Math.max(10, Math.round(innerWidth / 110))
    ctx.font = `700 ${size}px ui-monospace, "DejaVu Sans Mono", "Liberation Mono", monospace`
    ctx.textBaseline = 'top'
    grid.cw = ctx.measureText('M').width
    grid.ch = size * 1.12
    return true
  }
  fit()
  return grid
}

/** Layout box of a tile, ignoring the flip that may be turning it (the wall fills the viewport). */
const boxOf = (el: HTMLElement) => new DOMRect(el.offsetLeft, el.offsetTop, el.offsetWidth, el.offsetHeight)

const colorOf = (tile: HTMLElement) =>
  tile.classList.contains('tile--photo') ? token('paper') : getComputedStyle(tile).backgroundColor

/** Drives `frame(elapsed)` until it returns false; a hidden tab ends it. Returns the cleanup. */
function run(canvas: HTMLCanvasElement, frame: (elapsed: number) => boolean, onEnd?: () => void) {
  const start = performance.now()
  let raf = 0
  let over = false
  const finish = () => {
    if (over) return
    over = true
    cancelAnimationFrame(raf)
    document.removeEventListener('visibilitychange', finish)
    canvas.remove()
    onEnd?.()
  }
  const tick = (now: number) => {
    if (frame(Math.max(0, now - start))) raf = requestAnimationFrame(tick)
    else finish()
  }
  raf = requestAnimationFrame(tick)
  document.addEventListener('visibilitychange', finish)
  return finish
}

/** Opening a panel: characters fill each tile exactly while it is edge-on, with the same delays as the flip. */
export function ripple(tiles: HTMLElement[], rects: DOMRect[], s: number) {
  const grid = overlay()
  const { canvas, ctx } = grid
  const cells = rects.map((r, i) => ({ r, color: colorOf(tiles[i]), delay: rippleDelay(rects, s, i) }))
  const span = TURN_OUT + TURN_IN
  return run(canvas, (elapsed) => {
    if (grid.fit()) cells.forEach((cell, i) => (cell.r = boxOf(tiles[i])))
    const { cw, ch } = grid
    ctx.clearRect(0, 0, innerWidth, innerHeight)
    for (const { r, color, delay } of cells) {
      const p = (elapsed - delay) / span
      if (p <= 0 || p >= 1) continue
      const density = Math.sin(Math.PI * p)
      ctx.fillStyle = color
      for (let y = r.top; y + ch <= r.bottom; y += ch) {
        let line = ''
        for (let x = 0; x < Math.floor(r.width / cw); x++) line += Math.random() < density * 0.7 ? noise() : ' '
        ctx.fillText(line, r.left, y)
      }
    }
    return cells.some((c) => elapsed < c.delay + span)
  })
}

const PRINT = 650
const SCAN = 1700

/** First load: the wall printed as an ASCII blueprint that a scan line turns into the real one. */
export function entrance(tiles: HTMLElement[], onEnd: () => void) {
  const grid = overlay()
  const { canvas, ctx } = grid
  const [ink, paper, scanline] = ['ink', 'paper', 'accent-4'].map(token)
  const layout = () => {
    const { cw, ch } = grid
    return tiles.map((tile) => {
      const r = boxOf(tile)
      return {
        color: colorOf(tile),
        photo: tile.classList.contains('tile--photo'),
        label: (tile.getAttribute('aria-label') ?? tile.textContent ?? '')
          .trim()
          .split(/[,.\d]/)[0]
          .trim()
          .toUpperCase(),
        x0: Math.floor(r.left / cw),
        x1: Math.ceil(r.right / cw),
        y0: Math.floor(r.top / ch),
        y1: Math.ceil(r.bottom / ch) - 1,
      }
    })
  }
  let panels = layout()
  const events = ['keydown', 'pointerdown', 'hashchange']
  const finish = run(
    canvas,
    (elapsed) => {
      if (grid.fit()) panels = layout()
      const { cw, ch } = grid
      const rows = Math.ceil(innerHeight / ch)
      ctx.fillStyle = ink
      ctx.fillRect(0, 0, innerWidth, innerHeight)
      const scan = elapsed < PRINT ? -1 : ((elapsed - PRINT) / (SCAN - PRINT)) * (rows + 6)
      const density = Math.min(1, elapsed / PRINT)
      for (const p of panels) {
        for (let y = p.y0; y <= p.y1; y++) {
          let line = ''
          for (let x = p.x0; x < p.x1; x++) {
            const edgeY = y === p.y0 || y === p.y1
            const edgeX = x === p.x0 || x === p.x1 - 1
            if (edgeY || edgeX) line += edgeY && edgeX ? '+' : edgeY ? '-' : '|'
            else if (Math.abs(y - scan) < 3) line += noise()
            else if (Math.random() >= density * (p.photo ? 0.55 : 0.18)) line += ' '
            else line += p.photo ? RAMP[(Math.random() * RAMP.length) | 0] : '.'
          }
          ctx.fillStyle = p.color
          ctx.fillText(line, p.x0 * cw, y * ch)
        }
        const typed = p.label.slice(0, Math.max(0, ((elapsed - 120) / 18) | 0))
        if (!typed) continue
        const text = ` ${typed.slice(0, p.x1 - p.x0 - 4)} `
        ctx.fillStyle = ink
        ctx.fillRect((p.x0 + 1) * cw, (p.y0 + 2) * ch, text.length * cw, ch)
        ctx.fillStyle = paper
        ctx.fillText(text, (p.x0 + 1) * cw, (p.y0 + 2) * ch)
      }
      if (scan >= 0) {
        const edge = Math.max(0, scan - 3) * ch
        ctx.clearRect(0, 0, innerWidth, edge)
        ctx.fillStyle = scanline
        ctx.fillRect(0, edge, innerWidth, 3)
      }
      return elapsed < SCAN + 120
    },
    () => {
      events.forEach((e) => window.removeEventListener(e, finish, true))
      onEnd()
    },
  )
  events.forEach((e) => window.addEventListener(e, finish, true))
  return finish
}
