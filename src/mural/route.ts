import { useSyncExternalStore } from 'react'
import { PROJECTS_COMMON, TOOLS_COMMON, type ProjectId, type ToolId, type TopicId } from '../data/index'

/** Home panel of each topic: its index in the grid. */
export const HOME: Record<TopicId, number> = {
  presentacion: 0,
  'sobre-mi': 1,
  oficio: 2,
  'pocket-tape': 3,
  onda: 4,
  trabajo: 5,
  rebote: 6,
  stack: 7,
  notas: 8,
  'notas-rebote': 8,
  github: 9,
  trayectoria: 10,
  fuera: 11,
  contacto: 12,
}

export interface Route {
  topic: TopicId
  project?: ProjectId
  tool?: ToolId
}

export const href = (topic: TopicId, item?: ProjectId | ToolId) => `#/${topic}${item ? `/${item}` : ''}`

export function parseHash(hash: string): Route | null {
  const [, topic, id] = hash.split('/')
  if (!Object.hasOwn(HOME, topic ?? '')) return null
  const project = topic === 'trabajo' ? PROJECTS_COMMON.find((p) => p.id === id)?.id : undefined
  const tool = topic === 'github' ? TOOLS_COMMON.find((t) => t.id === id)?.id : undefined
  return { topic: topic as TopicId, project, tool }
}

// Each history entry remembers how far it is from the first one, so closing can rewind to the wall
interface Entry {
  depth: number
  fromWall: boolean
  /** hash of the entry below, to know whether Back already leads to the list */
  prev?: string
}
let current: Entry = (history.state as Entry | null) ?? { depth: 0, fromWall: !parseHash(location.hash) }
history.replaceState(current, '')

window.addEventListener('hashchange', (e) => {
  const known = history.state as Entry | null
  current = known ?? { ...current, depth: current.depth + 1, prev: e.oldURL ? new URL(e.oldURL).hash : undefined }
  if (!known) history.replaceState(current, '')
})

export function openPanel(topic: TopicId) {
  location.hash = href(topic)
}

export function closePanel() {
  if (current.fromWall && current.depth > 0) {
    history.go(-current.depth)
    return
  }
  current = { depth: 0, fromWall: true }
  history.replaceState(current, '', location.pathname + location.search)
  window.dispatchEvent(new HashChangeEvent('hashchange'))
}

/** Moves between cards without piling up history entries. */
export function replacePanel(hash: string) {
  history.replaceState(current, '', hash)
  window.dispatchEvent(new HashChangeEvent('hashchange'))
}

/** Closing a card goes back to its list. */
export function closeItem(topic: TopicId) {
  if (current.prev === href(topic)) history.back()
  else replacePanel(href(topic))
}

const subscribe = (onChange: () => void) => {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

export function useHash(): string {
  return useSyncExternalStore(subscribe, () => location.hash)
}
