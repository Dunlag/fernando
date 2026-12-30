import {
  CONTACT,
  CV_URL,
  DATA,
  EXP_COMMON,
  GITHUB_PICKS,
  PROJECT_COPY,
  PROJECTS_COMMON,
  TOOL_COPY,
  TOOLS_COMMON,
  type Lang,
  type ProjectId,
  type ToolId,
  type TopicId,
} from '../data/index'
import { href, type Route } from './route'

export type Control =
  | 'pads'
  | 'play'
  | 'tempo'
  | 'signal'
  | 'cycles'
  | 'board'
  | 'jump'
  | 'landings'
  | 'email'
  | 'message'
  | 'submit'
  | 'status'

export type Block = { essential?: boolean } & (
  | { type: 'title'; text: string }
  | { type: 'fact'; text: string }
  | { type: 'code'; text: string }
  | { type: 'wave' }
  | { type: 'photo'; src: string; alt: string }
  | { type: 'topic'; label: string; to: string }
  | { type: 'link'; label: string; url: string }
  | { type: 'group'; title: string; items: string }
  | { type: Control }
)

const A = import.meta.env.BASE_URL + 'assets/about/'

/** Marks what no screen size may drop: contact, CV, links and demo controls. */
const must = (block: Block): Block => ({ ...block, essential: true })

const title = (text: string) => must({ type: 'title', text })
const link = (label: string, url: string) => must({ type: 'link', label, url })
const control = (type: Control) => must({ type })
const fact = (text: string): Block => ({ type: 'fact', text })
const code = (text: string): Block => ({ type: 'code', text })
const wave: Block = { type: 'wave' }

export const projectCount = () => String(PROJECTS_COMMON.length).padStart(2, '0')

export function nextProject(id: ProjectId): ProjectId {
  const i = PROJECTS_COMMON.findIndex((p) => p.id === id)
  return PROJECTS_COMMON[(i + 1) % PROJECTS_COMMON.length].id
}

export function nextTool(id: ToolId): ToolId {
  const i = TOOLS_COMMON.findIndex((t) => t.id === id)
  return TOOLS_COMMON[(i + 1) % TOOLS_COMMON.length].id
}

export function viewTitle({ topic, project, tool }: Route, lang: Lang): string {
  if (tool) return TOOL_COPY[lang][tool].title
  return project ? PROJECT_COPY[lang][project].title : DATA[lang].topics[topic].title
}

/** Supporting blocks around the reading sheet. The first one is always the title. */
export function blocksFor(route: Route, lang: Lang): Block[] {
  const t = DATA[lang]
  const { topic, project, tool } = route
  const c = t.topics[topic]

  const photo = (file: string, alt: string): Block => ({ type: 'photo', src: A + file + '.webp', alt })
  const portrait = photo('retrato', t.alt.portrait)
  const desk = photo('mesa-sonido', t.alt.desk)
  const stage = photo('escenario', t.alt.stage)
  const studio = photo('plato', t.alt.studio)
  const go = (i: number, to: TopicId): Block => must({ type: 'topic', label: c.links[i], to: href(to) })
  const cv = () => link(t.ui.cv, CV_URL[lang])

  if (project) {
    const p = PROJECTS_COMMON.find((x) => x.id === project)!
    const name = PROJECT_COPY[lang][project].title
    const shot = (src: string): Block => ({ type: 'photo', src, alt: `${t.alt.shot} ${name}` })
    return [
      title(name),
      must({ type: 'topic', label: t.ui.nextProject, to: href('trabajo', nextProject(project)) }),
      must({ type: 'topic', label: t.ui.allProjects, to: href('trabajo') }),
      link(t.ui.demo, p.url),
      ...(p.repo ? [link(t.ui.code, p.repo)] : []),
      fact(p.year),
      ...[...new Set(p.shots.slice(1))].map(shot),
    ]
  }

  if (tool) {
    const x = TOOLS_COMMON.find((item) => item.id === tool)!
    const copy = TOOL_COPY[lang][tool]
    return [
      title(copy.title),
      must({ type: 'topic', label: t.ui.nextTool, to: href('github', nextTool(tool)) }),
      must({ type: 'topic', label: t.ui.allTools, to: href('github') }),
      ...(x.url ? [link(copy.link!, x.url)] : []),
      ...(x.repoPublic && x.repo ? [link(t.ui.code, x.repo)] : []),
      fact(x.stack),
      ...(x.shot ? [{ type: 'photo', src: x.shot, alt: `${t.alt.shot} ${copy.title}` } as const] : []),
      wave,
    ]
  }

  const blocks: Record<TopicId, () => Block[]> = {
    presentacion: () => [
      portrait,
      go(0, 'trabajo'),
      fact(c.facts[0]),
      go(1, 'trayectoria'),
      go(2, 'contacto'),
      wave,
      fact(c.facts[1]),
      link('LinkedIn', CONTACT.linkedin),
      cv(),
    ],
    'sobre-mi': () => [
      desk,
      fact(c.facts[0]),
      go(0, 'pocket-tape'),
      fact(c.facts[1]),
      go(1, 'fuera'),
      portrait,
      fact(c.facts[2]),
      fact(c.facts[3]),
    ],
    oficio: () => [
      desk,
      go(0, 'pocket-tape'),
      fact(c.facts[0]),
      go(1, 'notas'),
      go(2, 'stack'),
      wave,
      fact(c.facts[1]),
      portrait,
    ],
    'pocket-tape': () => [
      control('pads'),
      control('play'),
      control('tempo'),
      desk,
      go(0, 'notas'),
      fact(c.facts[0]),
      go(1, 'trabajo'),
      wave,
    ],
    onda: () => [
      control('signal'),
      control('cycles'),
      fact(c.facts[0]),
      go(0, 'trabajo'),
      go(1, 'rebote'),
      code('sin(x × n)'),
      go(2, 'pocket-tape'),
      fact(c.facts[1]),
    ],
    trabajo: () => {
      const shots = PROJECTS_COMMON.slice(0, 3).map(({ id, shots }): Block => {
        return { type: 'photo', src: shots[0], alt: `${t.alt.shot} ${PROJECT_COPY[lang][id].title}` }
      })
      return [
        ...shots.slice(0, 1),
        fact(`${projectCount()} ${t.ui.projects}`),
        go(0, 'contacto'),
        link('GitHub', CONTACT.github),
        ...shots.slice(1),
        wave,
        desk,
      ]
    },
    rebote: () => [
      control('board'),
      control('jump'),
      control('landings'),
      stage,
      go(0, 'notas-rebote'),
      fact(c.facts[0]),
      go(1, 'trabajo'),
      code('exp(−d × t)'),
    ],
    stack: () => [
      ...t.stackGroups.map((g) => must({ type: 'group', ...g })),
      go(0, 'github'),
      { ...go(1, 'trabajo'), essential: false },
      wave,
      fact(c.facts[0]),
    ],
    notas: () => [
      desk,
      fact(c.facts[0]),
      go(0, 'pocket-tape'),
      wave,
      go(1, 'notas-rebote'),
      fact(c.facts[1]),
      fact(c.facts[2]),
      go(2, 'trabajo'),
    ],
    'notas-rebote': () => [
      stage,
      fact(c.facts[0]),
      go(0, 'rebote'),
      code('exp(−d × t)'),
      go(1, 'notas'),
      fact(c.facts[1]),
      go(2, 'trabajo'),
      wave,
    ],
    github: () => {
      const picks = GITHUB_PICKS.map((id) => TOOLS_COMMON.find((tool) => tool.id === id)!)
      const shot = (i: number): Block => ({
        type: 'photo',
        src: picks[i].shot!,
        alt: `${t.alt.shot} ${TOOL_COPY[lang][picks[i].id].title}`,
      })
      return [
        ...picks.map((tool) => link(TOOL_COPY[lang][tool.id].title, tool.repo!)),
        shot(0),
        go(0, 'stack'),
        { ...go(1, 'trabajo'), essential: false },
        link('@Dunlag', CONTACT.github),
        shot(1),
      ]
    },
    trayectoria: () => [
      portrait,
      fact(c.facts[0]),
      go(0, 'trabajo'),
      fact(c.facts[1]),
      go(1, 'contacto'),
      fact(c.facts[2]),
      { ...go(2, 'stack'), essential: false },
      cv(),
    ],
    fuera: () => [
      studio,
      ...EXP_COMMON.map((e) => link(PROJECT_COPY[lang][e.id].title, e.url)),
      link('AskPloc', 'https://www.youtube.com/@AskPloc'),
      stage,
      fact(c.facts[0]),
      desk,
    ],
    contacto: () => [
      control('email'),
      control('message'),
      control('submit'),
      { type: 'status' },
      link('LinkedIn', CONTACT.linkedin),
      fact(c.facts[0]),
      portrait,
      link('GitHub', CONTACT.github),
    ],
  }

  return [title(c.title), ...blocks[topic]()]
}
