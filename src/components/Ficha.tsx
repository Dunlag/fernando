import { useEffect, useRef, type ReactNode } from 'react'
import {
  PROJECT_COPY,
  PROJECTS_COMMON,
  TOOL_COPY,
  TOOLS_COMMON,
  type Copy,
  type Lang,
  type ProjectId,
  type ToolId,
} from '../data/index'
import { useMedia } from '../lib/useMedia'
import { closeItem, href, replacePanel, type Route } from '../mural/route'
import { useLang, useT } from '../store'
import { External } from './External'
import LangSwitch from './LangSwitch'

interface Entry {
  id: string
  hash: string
  name: string
  meta: string
  problem: string
  tags: readonly string[]
  shot?: string
  note?: string
  demo?: { url: string; label: string }
  code?: string
  soon?: boolean
}

/** Every card of a list (projects or tools), built only from data. */
function entries(topic: 'trabajo' | 'github', lang: Lang, t: Copy): Entry[] {
  if (topic === 'trabajo')
    return PROJECTS_COMMON.map((p) => {
      const copy = PROJECT_COPY[lang][p.id as ProjectId]
      return {
        id: p.id,
        hash: href('trabajo', p.id),
        name: copy.title,
        meta: `${t.wall.workKicker} · ${p.year}`,
        problem: copy.desc,
        tags: p.tags,
        shot: p.shots[0],
        note: copy.note,
        demo: { url: p.url, label: t.ui.demo },
        code: p.repo,
      }
    })
  return TOOLS_COMMON.map((tool) => {
    const copy = TOOL_COPY[lang][tool.id as ToolId]
    return {
      id: tool.id,
      hash: href('github', tool.id),
      name: copy.title,
      meta: t.ui.tools,
      problem: copy.problem,
      tags: tool.stack.split(' · '),
      shot: tool.shot,
      note: copy.note,
      demo: tool.url ? { url: tool.url, label: copy.link! } : undefined,
      code: tool.repoPublic ? tool.repo : undefined,
      soon: tool.soon,
    }
  })
}

const pad = (n: number) => String(n).padStart(2, '0')
const COLORS = ['accent-2', 'accent-1', 'accent-3', 'accent-4']

function Action({ look, url, label, hint }: { look: string; url: string; label: string; hint: string }) {
  return (
    <External url={url} className={`act act--${look}`}>
      <span>{hint} ↗</span>
      <b>{label}</b>
    </External>
  )
}

/** Full-screen card of a project or tool. */
export default function Ficha({ route }: { route: Route }) {
  const lang = useLang()
  const t = useT()
  const { ui } = t
  const touch = useMedia('(pointer: coarse)')
  const topic = route.project ? 'trabajo' : 'github'
  const list = entries(topic, lang, t)
  const i = list.findIndex((e) => e.id === (route.project ?? route.tool))
  const p = list[i]
  const prev = list[(i - 1 + list.length) % list.length]
  const next = list[(i + 1) % list.length]
  const close = useRef<HTMLButtonElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => close.current?.focus({ preventScroll: true }), [])

  useEffect(() => {
    const keys = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return
      const target = e.target as HTMLElement
      if (target.closest?.('input, textarea, select, [contenteditable]') || document.querySelector('dialog[open]'))
        return
      if (e.key === 'ArrowLeft') replacePanel(prev.hash)
      else if (e.key === 'ArrowRight') replacePanel(next.hash)
      else if (e.key === 'Escape') closeItem(topic)
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', keys)
    return () => window.removeEventListener('keydown', keys)
  }, [prev.hash, next.hash, topic])

  const missing = [p.soon && ui.soon, !p.demo && ui.noDemo, !p.code && ui.privateCode].filter(Boolean)
  const tags: ReactNode[] = [
    ...p.tags.map((tag) => (
      <span key={tag} className="tag">
        {tag}
      </span>
    )),
    ...missing.map((text) => (
      <span key={String(text)} className="tag tag--missing">
        {text}
      </span>
    )),
  ]

  return (
    <div className="ficha">
      <figure key={`shot-${p.id}`} className="ficha-shot flip">
        {p.shot ? (
          <img src={p.shot} alt={`${t.alt.shot} ${p.name}`} />
        ) : (
          <div className="ficha-noshot">
            <span>{p.name}</span>
            <small>{t.noShot}</small>
          </div>
        )}
        {p.note && <figcaption>{p.note}</figcaption>}
      </figure>
      <header key={`title-${p.id}`} className={`ficha-title flip back--${COLORS[i % COLORS.length]}`}>
        <div className="ficha-meta">
          <span>{p.meta}</span>
          <button type="button" className="chip" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
            {ui.index} · {pad(i + 1)} / {pad(list.length)}
          </button>
        </div>
        <h2 aria-live="polite">{p.name}</h2>
      </header>
      <section key={`problem-${p.id}`} className="ficha-problem flip">
        <h3>{ui.problem}</h3>
        <p>{p.problem}</p>
      </section>
      <section key={`tech-${p.id}`} className="ficha-tech flip">
        <h3>{ui.tech}</h3>
        {tags}
      </section>
      <div key={`links-${p.id}`} className="ficha-links flip">
        {p.demo && <Action look="demo" url={p.demo.url} label={p.demo.label} hint={ui.newTab} />}
        {p.code && <Action look="code" url={p.code} label={ui.code} hint="GitHub" />}
      </div>
      <nav className="ficha-nav" aria-label={ui.navLabel}>
        <button type="button" className="chip" onClick={() => replacePanel(prev.hash)}>
          ← {ui.prevItem}
        </button>
        <button type="button" className="chip chip--next" onClick={() => replacePanel(next.hash)}>
          {ui.next} →
        </button>
        <button type="button" className="chip" ref={close} onClick={() => closeItem(topic)}>
          {ui.close} ✕
        </button>
        <LangSwitch />
        {!touch && <p className="ficha-hint">{ui.keysHint}</p>}
      </nav>
      <dialog ref={dialog} aria-label={ui.index}>
        <header>
          <h2>{ui.index}</h2>
          <button type="button" className="chip" onClick={() => dialog.current?.close()}>
            {ui.close} ✕
          </button>
        </header>
        <ol>
          {list.map((entry, k) => (
            <li key={entry.id}>
              <button
                type="button"
                aria-current={k === i ? 'page' : undefined}
                onClick={() => {
                  dialog.current?.close()
                  replacePanel(entry.hash)
                }}
              >
                <small>{pad(k + 1)}</small> {entry.name}
              </button>
            </li>
          ))}
        </ol>
      </dialog>
    </div>
  )
}
