import { EXP_COMMON, PROJECT_COPY, TOOL_COPY, TOOLS_COMMON } from '../data/index'
import { href } from '../mural/route'
import { useLang, useT } from '../store'
import { External } from './External'

export function ToolList() {
  const lang = useLang()
  const { ui, alt } = useT()
  return (
    <ul className="index">
      {TOOLS_COMMON.map((tool) => {
        const copy = TOOL_COPY[lang][tool.id]
        return (
          <li key={tool.id} className="entry-row">
            {tool.shot && <img className="entry-thumb" src={tool.shot} alt={`${alt.shot} ${copy.title}`} />}
            <a className="entry-title" href={href('github', tool.id)}>
              {copy.title}
            </a>
            <span>{copy.problem}</span>
            <span className="entry-meta">{tool.stack}</span>
            {tool.soon && <span className="entry-meta">{ui.soon}</span>}
            {tool.url && <External url={tool.url}>{copy.link}</External>}
            {tool.repoPublic && tool.repo && (
              <External url={tool.repo}>
                {ui.code}
                <span className="sr-only"> {copy.title}</span>
              </External>
            )}
            {copy.note && <span className="entry-note">{copy.note}</span>}
          </li>
        )
      })}
    </ul>
  )
}

export function LabList() {
  const lang = useLang()
  const { alt } = useT()
  return (
    <ul className="index">
      {EXP_COMMON.map((e) => {
        const copy = PROJECT_COPY[lang][e.id]
        return (
          <li key={e.id} className="entry-row">
            <img className="entry-thumb" src={e.thumb} alt={`${alt.shot} ${copy.title}`} />
            <External className="entry-title" url={e.url}>
              {copy.title}
            </External>
            <span>{copy.desc}</span>
            <span className="entry-meta">{e.stack}</span>
          </li>
        )
      })}
    </ul>
  )
}

export function PathList() {
  const { path } = useT()
  const rows = [
    ...path.work.map((w) => ({ head: w.role, lines: [w.place, w.desc], when: w.when })),
    ...path.learning.map((l) => ({ head: l.title, lines: [l.place], when: l.when })),
  ]
  return (
    <>
      <h3 className="entry-heading">{path.heading}</h3>
      <ul className="index">
        {rows.map((row) => (
          <li key={row.head} className="entry-row">
            <span className="entry-meta">{row.when}</span>
            <span className="entry-title">{row.head}</span>
            {row.lines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </li>
        ))}
      </ul>
    </>
  )
}
