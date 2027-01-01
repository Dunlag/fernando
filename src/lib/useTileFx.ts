import { useCallback, useEffect, useRef, useState } from 'react'
import { media, REDUCED } from '../mural/geometry'

/** The animation of each panel (the last class of its tile) and its length in ms; touch screens play them in this order. */
export const FX = {
  intro: 800,
  about: 900,
  years: 1000,
  github: 1100,
  craft: 1400,
  work: 900,
  stack: 700,
  tape: 1700,
  notes: 900,
  wave: 1700,
  off: 1400,
  skate: 1500,
  hello: 1600,
}
export type TileFx = keyof typeof FX

const busy = () => document.hidden || !!document.querySelector('.intro-cover, .ascii-overlay, .spread, .wall--covered')

/** The rings of "say hi" start at the full stop, wherever the text has put it. */
function aimRings() {
  const tile = document.querySelector<HTMLElement>('.tile--hello')!
  const box = tile.getBoundingClientRect()
  const text = tile.querySelector('.hello-big')!.getBoundingClientRect()
  tile.style.setProperty('--rx', `${((text.right - box.left) / box.width) * 100 - 4}%`)
  tile.style.setProperty('--ry', `${((text.bottom - box.top) / box.height) * 100 - 8}%`)
}

/** Which panels are animating. `play` ignores the request during the entrance, under an open panel or with reduced motion. */
export function useTileFx() {
  const [playing, setPlaying] = useState<TileFx[]>([])
  const timers = useRef(new Map<TileFx, number>())

  const play = useCallback((fx: TileFx) => {
    if (media(REDUCED) || busy() || timers.current.has(fx)) return
    if (fx === 'hello') aimRings()
    setPlaying((now) => [...now, fx])
    const end = () => {
      timers.current.delete(fx)
      setPlaying((now) => now.filter((other) => other !== fx))
    }
    timers.current.set(fx, window.setTimeout(end, FX[fx] + 60))
  }, [])

  useEffect(() => {
    const running = timers.current
    return () => {
      running.forEach(window.clearTimeout)
      running.clear()
    }
  }, [])

  // Without a mouse they take turns, one at a time, for two rounds; the first touch ends the turns for good
  useEffect(() => {
    if (media('(hover: hover) and (pointer: fine)') || media(REDUCED)) return
    const order = Object.keys(FX) as TileFx[]
    let turn = 0
    let timer = 0
    const next = () => {
      if (!busy()) play(order[turn++ % order.length])
      if (turn < 2 * order.length) timer = window.setTimeout(next, 3200)
    }
    const stop = () => window.clearTimeout(timer)
    timer = window.setTimeout(next, 2500)
    window.addEventListener('pointerdown', stop, { once: true, capture: true })
    return () => {
      stop()
      window.removeEventListener('pointerdown', stop, true)
    }
  }, [play])

  return { playing, play }
}
