import { describe, expect, it } from 'vitest'
import { CONTACT, CV_URL, PROJECTS_COMMON, TOOLS_COMMON, type TopicId } from '../data/index'
import { allocate, freeCells } from './geometry'
import { HOME, type Route } from './route'
import { blocksFor, type Block } from './topics'

const routes: Route[] = [
  ...(Object.keys(HOME) as TopicId[]).map((topic) => ({ topic })),
  ...PROJECTS_COMMON.map((p) => ({ topic: 'trabajo' as const, project: p.id })),
  ...TOOLS_COMMON.map((t) => ({ topic: 'github' as const, tool: t.id })),
]
const panels = Array.from({ length: 13 }, (_, s) => s)
const interactive: Block['type'][] = [
  'link',
  'pads',
  'play',
  'tempo',
  'signal',
  'cycles',
  'board',
  'jump',
  'landings',
  'email',
  'message',
  'submit',
]

describe.each(['es', 'en'] as const)('blocks (%s)', (lang) => {
  it.each(routes)('$topic $project $tool keeps every essential block on any panel and format', (route) => {
    const blocks = blocksFor(route, lang)
    expect(blocks.filter((b) => interactive.includes(b.type) && !b.essential)).toEqual([])
    const essential = blocks.filter((b) => b.essential)
    for (const s of panels)
      for (const portrait of [true, false]) {
        const slots = freeCells(s, portrait).length
        const shown = allocate(blocks, slots)
        expect(shown.length).toBeLessThanOrEqual(slots)
        expect(shown.filter((b) => b.essential)).toEqual(essential)
      }
  })

  it('always offers CV and contact', () => {
    const urls = (topic: TopicId) => blocksFor({ topic }, lang).flatMap((b) => (b.type === 'link' ? [b.url] : []))
    expect(urls('presentacion')).toEqual(expect.arrayContaining([CV_URL[lang], CONTACT.linkedin]))
    expect(urls('trayectoria')).toContain(CV_URL[lang])
    expect(urls('contacto')).toEqual(expect.arrayContaining([CONTACT.github, CONTACT.linkedin]))
  })
})
