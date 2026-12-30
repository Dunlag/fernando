import { AREAS, COL_GROUPS, COLORS, media, REDUCED } from '../mural/geometry'

const MARKS = ['F', '✳', 'P', 'V', '/', '01', '+', '02', '≋', '03', '•', '×', '!']

/** First visit of the session: a cover of printed masks flips away. Any input or resize skips it. */
export function runIntro(tiles: HTMLElement[]): (() => void) | undefined {
  if (media(REDUCED) || !tiles[0]?.animate) return
  try {
    if (sessionStorage.getItem('fp_printed')) return
    sessionStorage.setItem('fp_printed', '1')
  } catch {}

  const cover = document.createElement('div')
  cover.className = 'intro-cover grid-layer'
  cover.setAttribute('aria-hidden', 'true')
  const masks: HTMLElement[] = []
  COL_GROUPS.forEach((indices, c) => {
    const col = cover.appendChild(document.createElement('div'))
    col.className = `col col-${c + 1}`
    for (const i of indices) {
      const mask = col.appendChild(document.createElement('div'))
      mask.className = `mask tile--${COLORS[(3 * i + 4) % 13]}`
      mask.dataset.area = AREAS[i]
      const mark = mask.appendChild(document.createElement('span'))
      mark.className = 'mask-mark'
      mark.textContent = MARKS[i]
      masks[i] = mask
    }
  })
  document.body.appendChild(cover)

  const score = tiles.map((el) => {
    const r = el.getBoundingClientRect()
    return r.left / innerWidth + 0.65 * (r.top / innerHeight)
  })
  const order = tiles.map((_, i) => i).sort((a, b) => score[a] - score[b] || a - b)
  const anims = order.flatMap((i, j) => {
    const delay = 135 + 68 * j
    const axis = i % 2 === 0 ? 'Y' : 'X'
    const at = (deg: number) => ({ transform: `perspective(1100px) rotate${axis}(${deg}deg)` })
    return [
      masks[i].animate([at(0), at(90)], { delay, duration: 200, easing: 'ease-in', fill: 'both' }),
      tiles[i].animate([at(-90), at(0)], {
        delay: delay + 200,
        duration: 360,
        easing: 'cubic-bezier(0.14, 0.82, 0.25, 1)',
        fill: 'backwards',
      }),
    ]
  })

  const events = ['keydown', 'pointerdown', 'resize', 'hashchange']
  const finish = () => {
    events.forEach((e) => window.removeEventListener(e, finish, true))
    anims.forEach((a) => a.cancel())
    cover.remove()
  }
  events.forEach((e) => window.addEventListener(e, finish, true))
  Promise.all(anims.map((a) => a.finished)).then(finish, () => {})
  return finish
}
