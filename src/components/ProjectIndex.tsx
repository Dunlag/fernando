import { AGENCY, PROJECT_COPY, PROJECTS_COMMON, type Project } from '../data/index'
import { href } from '../mural/route'
import { useLang, useT } from '../store'
import { External } from './External'

/** Every project (paged by the reading sheet) plus the agency sites. */
export default function ProjectIndex({ projects = PROJECTS_COMMON }: { projects?: readonly Project[] }) {
  const lang = useLang()
  const { ui } = useT()
  return (
    <>
      <ol className="index">
        {projects.map((p, i) => (
          <li key={p.id} className="entry-row">
            <a className="entry-title" href={href('trabajo', p.id)}>
              <span className="num">{String(i + 1).padStart(2, '0')}</span> {PROJECT_COPY[lang][p.id]?.title ?? p.id}
            </a>
            <span className="entry-meta">
              {p.year} · {p.tags.join(' · ')}
            </span>
            {PROJECT_COPY[lang][p.id]?.note && <span className="entry-note">{PROJECT_COPY[lang][p.id].note}</span>}
          </li>
        ))}
      </ol>
      <h3 className="entry-heading">{ui.agency}</h3>
      <p className="entry-meta">{ui.agencyNote}</p>
      <ul className="index">
        {AGENCY.map((a) => (
          <li key={a.name} className="entry-row">
            {a.url ? (
              <External className="entry-title" url={a.url}>
                {a.name}
              </External>
            ) : (
              <span className="entry-title">{a.name}</span>
            )}
            <span className="entry-meta">
              {[a.year, ...a.tags, a.url ? '' : ui.offline].filter(Boolean).join(' · ')}
            </span>
          </li>
        ))}
      </ul>
    </>
  )
}
