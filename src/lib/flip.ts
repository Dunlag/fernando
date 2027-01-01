/** Web Animations of the wall: panels turning to open, switch and close a topic. */
const SETTLE = 'cubic-bezier(0.16, 0.72, 0.32, 1)'
const turn = (axis: 'X' | 'Y', from: number, to: number, perspective = 1100) =>
  [from, to].map((deg) => ({ transform: `perspective(${perspective}px) rotate${axis}(${deg}deg)` }))

export const TURN_OUT = 185
export const TURN_IN = 270
export const rippleDelay = (rects: DOMRect[], s: number, i: number) =>
  290 * Math.hypot((rects[i].left - rects[s].left) / innerWidth, (rects[i].top - rects[s].top) / innerHeight || 0)

/** Ripple from panel `s`: `front` cells turn away while `back` cells turn in. */
export function flip(front: HTMLElement[], back: HTMLElement[], rects: DOMRect[], s: number, closing: boolean) {
  const anims: Animation[] = []
  for (let i = 0; i < rects.length; i++) {
    const delay = rippleDelay(rects, s, i)
    const dir = (i < s ? -1 : 1) * (closing ? -1 : 1)
    anims.push(
      front[i].animate(turn('Y', 0, dir * 90), { delay, duration: TURN_OUT, easing: 'ease-in', fill: 'both' }),
      back[i].animate(turn('Y', -dir * 90, 0), {
        delay: delay + TURN_OUT,
        duration: TURN_IN,
        easing: SETTLE,
        fill: 'backwards',
      }),
    )
  }
  return anims
}

export const cascade = (cells: HTMLElement[]) =>
  cells.map((cell, i) =>
    cell.animate(turn('X', 85, 0, 1000), { delay: i * 12, duration: 360, easing: 'ease-out', fill: 'backwards' }),
  )

export const fade = (el: Element, from: number, to: number, options: KeyframeAnimationOptions) =>
  el.animate([{ opacity: from }, { opacity: to }], { easing: 'ease-out', ...options })

/** Runs `done` once every animation finishes; cancelled runs are ignored. */
export function whenDone(anims: Animation[], done: () => void) {
  Promise.all(anims.map((a) => a.finished)).then(done, () => {})
}
