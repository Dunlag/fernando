import { useEffect, useLayoutEffect, useRef, type FormEvent } from 'react'
import { CONTACT, DATA } from '../data/index'
import { stop, useDemo } from '../lib/demo'
import { fitText } from '../lib/fit'
import { cascade, fade, flip, whenDone } from '../lib/flip'
import { ascii } from '../lib/intro'
import { useMedia } from '../lib/useMedia'
import { allocate, AREAS, COL_GROUPS, COLORS, freeCells, media, placement, PORTRAIT, REDUCED } from '../mural/geometry'
import { closePanel, type Route } from '../mural/route'
import { blocksFor, viewTitle } from '../mural/topics'
import { useLang } from '../store'
import BlockView from './Block'
import { External } from './External'
import { LabList, PathList, ToolList } from './Lists'
import ProjectIndex from './ProjectIndex'
import Ficha from './Ficha'
import Sheet from './Sheet'

function send(event: FormEvent<HTMLFormElement>, ui: (typeof DATA)['es']['ui']) {
  event.preventDefault()
  const { email, message } = useDemo.getState()
  // the browser already validated `required` and the address; only blank text gets through
  if (!message.trim()) {
    const field = event.currentTarget.elements.namedItem('message') as HTMLTextAreaElement
    field.setCustomValidity(ui.emptyMessage)
    field.reportValidity()
    return
  }
  const body = `${message}\n\n${ui.replyTo} ${email}`
  window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(ui.mailSubject)}&body=${encodeURIComponent(body)}`
}

interface Props {
  route: Route
  /** grid index of the panel that holds the close button */
  s: number
  closing: boolean
  /** opened by a click on the wall, not by the address the page loaded with */
  animate: boolean
  onClosed: () => void
}

export default function Spread({ route, s, closing, animate, onClosed }: Props) {
  const lang = useLang()
  const t = DATA[lang]
  const portrait = useMedia(PORTRAIT)
  const root = useRef<HTMLElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const opened = useRef(false)
  const item = route.project ?? route.tool
  const viewKey = `${route.topic}/${item ?? ''}`

  const { cols, sheet } = placement(s, portrait)
  const cells = freeCells(s, portrait)
  const blocks = allocate(blocksFor(route, lang), cells.length)
  const title = viewTitle(route, lang)
  const c = t.topics[route.topic]

  // Opening, switching topic and closing
  useLayoutEffect(() => {
    const wallEl = document.querySelector<HTMLElement>('.wall')!
    const sheetEl = root.current!.querySelector('.sheet')
    const byIndex = (from: HTMLElement, selector: string) =>
      [...from.querySelectorAll<HTMLElement>(selector)].sort((a, b) => Number(a.dataset.i) - Number(b.dataset.i))
    const tiles = byIndex(wallEl, '.tile')
    const backs = byIndex(root.current!, '.back')
    const still = media(REDUCED) || !root.current!.animate
    const first = !opened.current
    opened.current = true
    wallEl.inert = true

    const covered = () => wallEl.classList.add('wall--covered')
    let anims: Animation[] = []
    let done = covered
    let stopRipple: (() => void) | undefined
    if (item || !sheetEl) {
      // a full-screen card animates itself with CSS; only leaving for the wall needs a fade
      if (!closing) return covered()
      wallEl.classList.remove('wall--covered')
      if (still) return onClosed()
      anims = [fade(root.current!, 1, 0, { duration: 180, fill: 'forwards' })]
      done = onClosed
    } else if (closing) {
      wallEl.classList.remove('wall--covered')
      if (still) return onClosed()
      const rects = tiles.map((el) => el.getBoundingClientRect())
      anims = [fade(sheetEl, 1, 0, { duration: 115, fill: 'forwards' }), ...flip(backs, tiles, rects, s, true)]
      done = onClosed
    } else {
      closeBtn.current!.focus({ preventScroll: true })
      if (still || (first && !animate)) return covered()
      if (first) {
        const rects = tiles.map((el) => el.getBoundingClientRect())
        anims = [
          fade(sheetEl, 0, 1, { delay: 380, duration: 270, fill: 'backwards' }),
          ...flip(tiles, backs, rects, s, false),
        ]
        stopRipple = ascii?.ripple(tiles, rects, s)
      } else {
        anims = [fade(sheetEl, 0, 1, { duration: 320, fill: 'backwards' }), ...cascade(backs.filter((_, i) => i !== s))]
      }
    }
    whenDone(anims, () => {
      if (!closing) anims.forEach((a) => a.cancel())
      done()
    })
    return () => {
      anims.forEach((a) => a.cancel())
      stopRipple?.()
    }
  }, [viewKey, closing]) // eslint-disable-line react-hooks/exhaustive-deps

  // Hand the wall back and return focus to the panel that was open
  useLayoutEffect(() => {
    const wallEl = document.querySelector<HTMLElement>('.wall')!
    return () => {
      wallEl.inert = false
      wallEl.classList.remove('wall--covered')
      wallEl.querySelector<HTMLElement>(`.tile[data-i="${s}"]`)?.focus({ preventScroll: true })
    }
  }, [s])

  // Audio never outlives its panel
  useEffect(() => stop, [viewKey, closing])
  useEffect(() => {
    const hidden = () => document.hidden && stop()
    document.addEventListener('visibilitychange', hidden)
    return () => document.removeEventListener('visibilitychange', hidden)
  }, [])

  // a card handles its own keys
  useEffect(() => {
    if (item) return
    const escape = (e: KeyboardEvent) => e.key === 'Escape' && closePanel()
    window.addEventListener('keydown', escape)
    return () => window.removeEventListener('keydown', escape)
  }, [item])

  useLayoutEffect(() => {
    const el = root.current!
    const fit = () => fitText(el)
    fit()
    const later = () => requestAnimationFrame(fit)
    window.addEventListener('resize', later)
    void document.fonts?.ready.then(fit)
    return () => window.removeEventListener('resize', later)
  }, [viewKey, lang, portrait])

  if (item)
    return (
      <section className="spread" ref={root} aria-label={title}>
        <Ficha route={route} />
      </section>
    )

  return (
    <section className="spread grid-layer" ref={root} data-cols={cols} data-sheet={sheet} aria-label={title}>
      {route.topic === 'contacto' && <form id="contact-form" onSubmit={(e) => send(e, t.ui)} />}
      {COL_GROUPS.map((indices, col) => (
        <div key={col} className={`col col-${col + 1}`}>
          {indices.map((i) => {
            const slot = cells.indexOf(i)
            const block = slot < 0 ? undefined : blocks[slot]
            const look = i === s ? 'selected' : slot < 0 ? 'blank' : COLORS[(i + 2 * s) % 13]
            return (
              <div
                key={i}
                className={`back back--${look}`}
                data-i={i}
                data-area={AREAS[i]}
                aria-hidden={look === 'blank' || undefined}
              >
                {i === s && (
                  <button
                    type="button"
                    className="pill"
                    ref={closeBtn}
                    aria-label={t.ui.closeLabel}
                    onClick={closePanel}
                  >
                    <span className="close-x" aria-hidden="true">
                      ×
                    </span>
                    {t.ui.close}
                  </button>
                )}
                {block && <BlockView key={`${viewKey}-${slot}`} block={block} />}
              </div>
            )
          })}
        </div>
      ))}
      <Sheet key={`${viewKey}-${lang}`} label={title}>
        {c.article.map((paragraph) => {
          const [head, body] = paragraph.split('|')
          return (
            <p key={paragraph}>
              {body ? (
                <>
                  <strong className="subhead">{head}</strong>
                  {body}
                </>
              ) : (
                head
              )}
            </p>
          )
        })}
        {route.topic === 'trabajo' && <ProjectIndex />}
        {route.topic === 'trayectoria' && <PathList />}
        {route.topic === 'github' && <ToolList />}
        {route.topic === 'fuera' && <LabList />}
        {route.topic === 'contacto' && (
          <p>
            <External className="" url={`mailto:${CONTACT.email}`}>
              {CONTACT.email}
            </External>
          </p>
        )}
      </Sheet>
    </section>
  )
}
