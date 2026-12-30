import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { useT } from '../store'
import LangSwitch from './LangSwitch'

const GAP = 32

export const pageCount = (scrollWidth: number, width: number) =>
  width > 0 ? Math.max(1, Math.round((scrollWidth + GAP) / (width + GAP))) : 1

/** Reading area: CSS columns turned into pages, no scrolling. */
export default function Sheet({ label, children }: { label: string; children: ReactNode }) {
  const { ui } = useT()
  const prose = useRef<HTMLDivElement>(null)
  const [page, setPage] = useState(0)
  const [pages, setPages] = useState(1)
  const current = Math.min(page, pages - 1)

  const measure = useCallback(() => {
    const el = prose.current
    if (el) setPages(pageCount(el.scrollWidth, el.clientWidth))
  }, [])

  const show = useCallback(() => {
    const el = prose.current
    if (el) el.scrollLeft = current * (el.clientWidth + GAP)
  }, [current])

  useLayoutEffect(() => {
    measure()
    show()
  })

  useEffect(() => {
    const later = () => requestAnimationFrame(measure)
    window.addEventListener('resize', later)
    void document.fonts?.ready.then(measure)
    return () => window.removeEventListener('resize', later)
  }, [measure])

  useEffect(() => {
    const keys = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
      if (dir) setPage((p) => Math.max(0, Math.min(p + dir, pages - 1)))
    }
    window.addEventListener('keydown', keys)
    return () => window.removeEventListener('keydown', keys)
  }, [pages])

  return (
    <article className="sheet" aria-label={label}>
      <div className="sheet-inner">
        <div
          className="prose"
          ref={prose}
          onLoad={measure}
          onScroll={show}
          onFocus={(e) => {
            // keyboard focus on another page turns to it
            const el = prose.current!
            const x = e.target.getBoundingClientRect().left - el.getBoundingClientRect().left + el.scrollLeft
            setPage(Math.floor((x + 1) / (el.clientWidth + GAP)))
          }}
        >
          {children}
        </div>
        <div className="sheet-foot">
          {pages > 1 && (
            <div className="pager">
              <button type="button" className="pager-btn" disabled={current === 0} onClick={() => setPage(current - 1)}>
                {ui.prev}
              </button>
              <span className="pager-count" aria-live="polite">
                {current + 1} / {pages}
              </span>
              <button
                type="button"
                className="pager-btn"
                disabled={current >= pages - 1}
                onClick={() => setPage(current + 1)}
              >
                {ui.next}
              </button>
            </div>
          )}
          <LangSwitch />
        </div>
      </div>
    </article>
  )
}
