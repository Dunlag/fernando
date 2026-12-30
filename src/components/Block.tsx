import type { ReactNode } from 'react'
import { useDemo } from '../lib/demo'
import type { Block, Control } from '../mural/topics'
import { useT } from '../store'
import { Board, Cycles, Jump, Landings, Pads, Play, Signal, Tempo } from './Demos'
import Waveform from './Waveform'

export function External({
  url,
  className = 'ext',
  children,
}: {
  url: string
  className?: string
  children: ReactNode
}) {
  return (
    <a className={className} href={url} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

function Field({ kind }: { kind: 'email' | 'message' }) {
  const { ui } = useT()
  const value = useDemo((s) => s[kind])
  const props = {
    name: kind,
    form: 'contact-form',
    required: true,
    value,
  }
  return (
    <label className="field">
      <span className="field-label">{ui[kind]}</span>
      {kind === 'email' ? (
        <input
          {...props}
          type="email"
          autoComplete="email"
          maxLength={150}
          onChange={(e) => useDemo.setState({ email: e.target.value })}
        />
      ) : (
        <textarea
          {...props}
          maxLength={1500}
          onChange={(e) => {
            e.target.setCustomValidity('')
            useDemo.setState({ message: e.target.value })
          }}
        />
      )}
    </label>
  )
}

function Submit() {
  return (
    <button type="submit" form="contact-form" className="pill">
      {useT().ui.send}
    </button>
  )
}

function Status() {
  return <div className="status-text">{useT().ui.status}</div>
}

const CONTROLS: Record<Control, () => ReactNode> = {
  pads: Pads,
  play: Play,
  tempo: Tempo,
  signal: Signal,
  cycles: Cycles,
  board: Board,
  jump: Jump,
  landings: Landings,
  email: () => <Field kind="email" />,
  message: () => <Field kind="message" />,
  submit: Submit,
  status: Status,
}

export default function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'title':
      return <h2 className="back-title fit-text">{block.text}</h2>
    case 'fact':
      return <div className="back-fact fit-text">{block.text}</div>
    case 'code':
      return <div className="back-code">{block.text}</div>
    case 'wave':
      return <Waveform className="back-svg" cycles={5} />
    case 'photo':
      return <img src={block.src} alt={block.alt} />
    case 'topic':
      return (
        <a className="pill" href={block.to}>
          {block.label}
        </a>
      )
    case 'link':
      return <External url={block.url}>{block.label}</External>
    case 'group':
      return (
        <div className="stack-group">
          <div className="stack-group-title">{block.title}</div>
          <div className="stack-group-items">{block.items}</div>
        </div>
      )
    default: {
      const ControlView = CONTROLS[block.type]
      return <ControlView />
    }
  }
}
