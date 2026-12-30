import { forwardRef, Fragment, useEffect, useState, type ReactNode } from 'react'
import { DATA, PATH_YEARS, type TopicId } from '../data/index'
import { useLang } from '../store'
import { AREAS, COL_GROUPS } from '../mural/geometry'
import { HOME, openPanel } from '../mural/route'
import { projectCount } from '../mural/topics'
import LangSwitch from './LangSwitch'
import QrSticker from './QrSticker'
import Symbol from './Symbol'
import Waveform from './Waveform'

const A = import.meta.env.BASE_URL + 'assets/about/'
const clock = new Intl.DateTimeFormat('es-ES', { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit' })

function Clock() {
  const [time, setTime] = useState(() => clock.format(new Date()))
  useEffect(() => {
    const id = window.setInterval(() => setTime(clock.format(new Date())), 10000)
    return () => window.clearInterval(id)
  }, [])
  return (
    <time className="clock" dateTime={time}>
      {time}
    </time>
  )
}

const lines = (text: string[]) =>
  text.map((line, i) => (
    <span key={line} className="line">
      {i > 0 && <br />}
      {line}
    </span>
  ))

const Wall = forwardRef<HTMLElement>(function Wall(_, ref) {
  const { wall: t, alt } = DATA[useLang()]

  // Panels with visible text are named by that text; photo-only panels need a label
  const panel = (topic: TopicId, look: string, children: ReactNode, label?: string) => {
    const i = HOME[topic]
    return (
      <button
        type="button"
        className={`tile ${look}`}
        data-i={i}
        data-area={AREAS[i]}
        aria-label={label}
        onClick={() => openPanel(topic)}
      >
        {children}
      </button>
    )
  }
  const photo = (topic: TopicId, look: string, file: string, imgAlt: string, label: string) =>
    panel(topic, `tile--photo ${look}`, <img src={`${A}${file}.webp`} alt={imgAlt} />, label)

  const tiles: ReactNode[] = [
    <h1 className="h1-wrap">
      {panel(
        'presentacion',
        'tile--accent-1 tile--intro',
        <>
          <span className="meta">
            <span>Málaga, ES</span> <Clock />
          </span>{' '}
          <span className="big intro-big">
            FERNANDO
            <br />
            PINILLA
            <Symbol />
          </span>{' '}
          <span className="hint">{t.hint}</span>
        </>,
      )}
    </h1>,
    photo('sobre-mi', 'tile--about', 'retrato', alt.portrait, t.about),
    panel('oficio', 'tile--paper tile--craft', <span>{lines(t.craft)}</span>),
    photo('pocket-tape', 'tile--tape', 'mesa-sonido', alt.desk, t.tape),
    panel(
      'onda',
      'tile--accent-4 tile--wave',
      <>
        <Waveform className="waveform" cycles={3} />
        <span>{t.demos}</span>
      </>,
    ),
    panel(
      'trabajo',
      'tile--accent-2 tile--work',
      <>
        <span className="cut" aria-hidden="true" />
        <span className="meta work-meta">
          <span>{t.workKicker}</span> <span className="circle">{projectCount()}</span>
        </span>{' '}
        <span className="big work-big">{lines(t.workBig)}</span>
      </>,
    ),
    photo('rebote', 'tile--skate', 'escenario', alt.stage, t.skate),
    panel(
      'stack',
      'tile--accent-3 tile--stack',
      <>
        <span className="symbol" aria-hidden="true">
          <svg viewBox="0 0 220 104" fill="none" stroke="currentColor" strokeWidth="15">
            <path d="M68 11L14 52L68 93" />
            <path d="M152 11L206 52L152 93" />
            <path d="M130 4L90 100" />
          </svg>
        </span>
        <span>Stack</span>
      </>,
    ),
    panel(
      'notas',
      'tile--paper tile--notes',
      <>
        <span className="notes-head">{t.notes}</span>
        {t.noteEntries.map((entry, i) => (
          <span key={i} className="entry">
            <span className="num">0{i + 1}</span> <span>{lines(entry)}</span>
          </span>
        ))}
      </>,
    ),
    panel(
      'github',
      'tile--accent-1 tile--github',
      <>
        <span>GitHub</span>
        <QrSticker />
      </>,
    ),
    panel(
      'trayectoria',
      'tile--accent-4 tile--years',
      <>
        <span className="big years-big">
          <span>{PATH_YEARS.from}</span> <span className="rule" aria-hidden="true" />
          <span className="sr-only">—</span>
          <span>{PATH_YEARS.to}</span>
        </span>{' '}
        <span>{t.years}</span>
      </>,
    ),
    photo('fuera', 'tile--off', 'plato', alt.studio, t.off),
    panel(
      'contacto',
      'tile--accent-2 tile--hello',
      <>
        <span className="big hello-big">{lines(t.helloBig)}</span> <span className="meta">{t.open}</span>
      </>,
    ),
  ]

  return (
    <main className="wall grid-layer" ref={ref} aria-label={t.label}>
      {COL_GROUPS.map((indices, c) => (
        <div key={c} className={`col col-${c + 1}`}>
          {indices.map((i) => (
            <Fragment key={i}>{tiles[i]}</Fragment>
          ))}
          {c === 0 && <LangSwitch />}
        </div>
      ))}
    </main>
  )
})

export default Wall
