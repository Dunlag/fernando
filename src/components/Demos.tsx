import { useEffect, useRef } from 'react'
import { togglePlay, useDemo } from '../lib/demo'
import { media, REDUCED } from '../mural/geometry'
import { useT } from '../store'
import Waveform from './Waveform'

export function Pads() {
  const { ui } = useT()
  const { steps, step } = useDemo()
  return (
    <div className="pads">
      {steps.map((on, i) => (
        <button
          key={i}
          type="button"
          className={`pad${step === i ? ' is-step' : ''}`}
          aria-label={`${ui.step} ${i + 1}`}
          aria-pressed={on}
          onClick={() => useDemo.setState({ steps: steps.map((v, j) => (j === i ? !v : v)) })}
        >
          {i + 1}
        </button>
      ))}
    </div>
  )
}

export function Play() {
  const { ui } = useT()
  const playing = useDemo((s) => s.playing)
  return (
    <button type="button" className="pill" aria-pressed={playing} onClick={togglePlay}>
      {playing ? ui.stop : ui.play}
    </button>
  )
}

function Stepper(p: {
  value: string
  down: string
  up: string
  atMin: boolean
  atMax: boolean
  step: (dir: 1 | -1) => void
}) {
  return (
    <div className="stepper">
      <div className="stepper-val" aria-live="polite">
        {p.value}
      </div>
      <div className="stepper-row">
        <button type="button" className="step-btn" aria-label={p.down} disabled={p.atMin} onClick={() => p.step(-1)}>
          −
        </button>
        <button type="button" className="step-btn" aria-label={p.up} disabled={p.atMax} onClick={() => p.step(1)}>
          +
        </button>
      </div>
    </div>
  )
}

export function Tempo() {
  const { ui } = useT()
  const bpm = useDemo((s) => s.bpm)
  return (
    <Stepper
      value={`${bpm} bpm`}
      down={ui.tempoDown}
      up={ui.tempoUp}
      atMin={bpm <= 70}
      atMax={bpm >= 160}
      step={(dir) => useDemo.setState({ bpm: bpm + 5 * dir })}
    />
  )
}

export function Cycles() {
  const { ui } = useT()
  const cycles = useDemo((s) => s.cycles)
  return (
    <Stepper
      value={`${cycles} ${ui.cycles}`}
      down={ui.cyclesDown}
      up={ui.cyclesUp}
      atMin={cycles <= 1}
      atMax={cycles >= 12}
      step={(dir) => useDemo.setState({ cycles: cycles + 0.5 * dir })}
    />
  )
}

export function Signal() {
  const { ui } = useT()
  return <Waveform className="back-svg" cycles={useDemo((s) => s.cycles)} label={ui.wave} />
}

/** Skateboard: 480 ms in the air, then exponentially damped bounces. */
export function Board() {
  const { ui } = useT()
  const jumps = useDemo((s) => s.jumps)
  const board = useRef<SVGGElement>(null)
  const first = useRef(jumps)

  useEffect(() => {
    if (jumps === first.current) return
    const d = useDemo.getState().damping
    const reduced = media(REDUCED)
    const start = performance.now()
    let raf = requestAnimationFrame(function frame(now) {
      const t = (now - start) / 1000
      if (t >= 0.48 + 5 / d) {
        board.current?.setAttribute('transform', 'translate(160 76)')
        return
      }
      const u = t - 0.48
      const h = u < 0 ? 58 * Math.sin((Math.PI * t) / 0.48) : 53 * Math.exp(-d * u) * Math.abs(Math.sin(14 * u))
      const rot = reduced ? 0 : 360 * Math.max(0, 1 - t / 0.48)
      board.current?.setAttribute('transform', `translate(160 ${76 - h}) rotate(${rot})`)
      raf = requestAnimationFrame(frame)
    })
    return () => cancelAnimationFrame(raf)
  }, [jumps])

  return (
    <svg className="back-svg" viewBox="0 0 320 92" role="img" aria-label={ui.board}>
      <line x1="5" y1="90" x2="315" y2="90" stroke="currentColor" />
      <g ref={board} transform="translate(160 76)">
        <path d="M-40 -6 Q-37 0 -28 0 L28 0 Q37 0 40 -6" fill="none" stroke="currentColor" strokeWidth="6" />
        <circle cx="-21" cy="8" r="5" fill="currentColor" />
        <circle cx="21" cy="8" r="5" fill="currentColor" />
      </g>
    </svg>
  )
}

const jump = () => useDemo.setState((s) => ({ jumps: s.jumps + 1 }))

export function Jump() {
  return (
    <button type="button" className="pill" onClick={jump}>
      {useT().ui.jump}
    </button>
  )
}

export function Landings() {
  const { ui } = useT()
  const damping = useDemo((s) => s.damping)
  return (
    <div className="landings" role="group" aria-label={ui.landingLabel}>
      {[2, 5, 10].map((d, i) => (
        <button
          key={d}
          type="button"
          className="landing-btn"
          aria-pressed={damping === d}
          onClick={() => {
            useDemo.setState({ damping: d })
            jump()
          }}
        >
          {ui.landings[i]}
        </button>
      ))}
    </div>
  )
}
