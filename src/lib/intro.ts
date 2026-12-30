import { media, REDUCED } from '../mural/geometry'

type Ascii = typeof import('./ascii')

/** The animations chunk, once loaded. Stays undefined with reduced motion or without canvas. */
export let ascii: Ascii | undefined

export async function loadAscii(): Promise<Ascii | undefined> {
  if (media(REDUCED) || !window.CanvasRenderingContext2D) return
  ascii ??= await import('./ascii')
  return ascii
}

/** First visit of the session: ASCII entrance. Any key or touch skips it. */
export function runIntro(tiles: HTMLElement[]): () => void {
  let cancel = () => {}
  if (media(REDUCED) || !window.CanvasRenderingContext2D) return cancel
  try {
    if (sessionStorage.getItem('fp_printed')) {
      void loadAscii()
      return cancel
    }
    sessionStorage.setItem('fp_printed', '1')
  } catch {}
  // hides the wall while the chunk arrives, so it does not flash before the blueprint
  const cover = document.body.appendChild(document.createElement('div'))
  cover.className = 'intro-cover'
  let skipped = false
  const skip = () => {
    skipped = true
    cover.remove()
  }
  const events = ['keydown', 'pointerdown']
  events.forEach((e) => window.addEventListener(e, skip, { capture: true, once: true }))
  cancel = skip
  void loadAscii().then((module) => {
    events.forEach((e) => window.removeEventListener(e, skip, true))
    if (module && !skipped) cancel = module.entrance(tiles, () => {})
    cover.remove()
  }, skip)
  return () => cancel()
}
