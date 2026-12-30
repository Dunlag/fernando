import type { ReactNode } from 'react'
import { PROJECT_COPY, PROJECTS_COMMON, TOOL_COPY, TOOLS_COMMON, type ProjectId, type ToolId } from '../data/index'
import { href } from '../mural/route'
import { nextProject, nextTool } from '../mural/topics'
import { useLang, useT } from '../store'
import { External } from './Block'

/** Project and tool card built from data. Phase 4 restyles it: keep it self-contained. */
function Card(p: { title: string; shot?: string; problem: string; tech: string; note?: string; children: ReactNode }) {
  const { alt, noShot } = useT()
  return (
    <div className="card">
      <h3 className="entry-heading">{p.title}</h3>
      {p.shot ? (
        <img className="card-shot" src={p.shot} alt={`${alt.shot} ${p.title}`} />
      ) : (
        <div className="card-shot card-shot--empty">{noShot}</div>
      )}
      <p>{p.problem}</p>
      <p className="entry-meta">{p.tech}</p>
      <div className="card-links">{p.children}</div>
      {p.note && <p className="entry-note">{p.note}</p>}
    </div>
  )
}

export function ProjectSheet({ id }: { id: ProjectId }) {
  const lang = useLang()
  const { ui } = useT()
  const project = PROJECTS_COMMON.find((p) => p.id === id)!
  const copy = PROJECT_COPY[lang][id]
  const next = nextProject(id)
  return (
    <Card
      title={copy.title}
      shot={project.shots[0]}
      problem={copy.desc}
      tech={`${project.year} · ${project.tags.join(' · ')}`}
      note={copy.note}
    >
      <External url={project.url}>{ui.demo}</External>
      {project.repo && <External url={project.repo}>{ui.code}</External>}
      <a className="ext" href={href('trabajo', next)}>
        {ui.nextProject}: {PROJECT_COPY[lang][next].title}
      </a>
    </Card>
  )
}

export function ToolSheet({ id }: { id: ToolId }) {
  const lang = useLang()
  const { ui } = useT()
  const tool = TOOLS_COMMON.find((t) => t.id === id)!
  const copy = TOOL_COPY[lang][id]
  const next = nextTool(id)
  return (
    <Card title={copy.title} shot={tool.shot} problem={copy.problem} tech={tool.stack} note={copy.note}>
      {tool.soon && <span className="entry-meta">{ui.soon}</span>}
      {tool.url && <External url={tool.url}>{copy.link}</External>}
      {tool.repoPublic && tool.repo && <External url={tool.repo}>{ui.code}</External>}
      <a className="ext" href={href('github', next)}>
        {ui.nextTool}: {TOOL_COPY[lang][next].title}
      </a>
    </Card>
  )
}
