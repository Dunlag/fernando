import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import ProjectIndex from './components/ProjectIndex'
import { pageCount } from './components/Sheet'
import {
  AGENCY,
  DATA,
  newestFirst,
  PATH_YEARS,
  PROJECT_COPY,
  TOOL_COPY,
  PROJECTS_COMMON,
  type Project,
} from './data/index'
import { stop, togglePlay, useDemo } from './lib/demo'
import { blocksFor } from './mural/topics'
import { useStore } from './store'

const spread = () => document.querySelector('.spread')
const go = (hash: string) => act(async () => void (location.hash = hash))

afterEach(async () => {
  await go('')
  cleanup()
  useStore.setState({ lang: 'es' })
})

describe('addresses', () => {
  it('open the panel of the hash and close it again', async () => {
    render(<App />)
    expect(spread()).toBeNull()

    await go('#/trabajo')
    expect(spread()?.getAttribute('aria-label')).toBe('Trabajo selecto')
    await go(`#/trabajo/${PROJECTS_COMMON[1].id}`)
    expect(spread()?.getAttribute('aria-label')).toBe(PROJECT_COPY.es[PROJECTS_COMMON[1].id].title)
    await go('#/no-existe')
    expect(spread()).toBeNull()
  })

  it('open from a click, and Escape and Back close and return focus to the panel', async () => {
    render(<App />)
    const tile = screen.getByRole('button', { name: /Stack/ })

    await act(async () => void fireEvent.click(tile))
    await waitFor(() => expect(spread()).not.toBeNull())
    expect(location.hash).toBe('#/stack')
    fireEvent.keyDown(window, { key: 'Escape' })
    await waitFor(() => expect(spread()).toBeNull())
    expect(document.activeElement).toBe(tile)

    await act(async () => void fireEvent.click(tile))
    await waitFor(() => expect(spread()).not.toBeNull())
    act(() => history.back())
    await waitFor(() => expect(spread()).toBeNull())
  })

  it('open directly when the page loads with one', async () => {
    await go('#/contacto')
    render(<App />)
    expect(spread()?.getAttribute('aria-label')).toBe('Di hola')
  })
})

it('puts the open view in the tab title, in the active language, on the wall too', async () => {
  render(<App />)
  expect(document.title).toBe(DATA.es.wall.pageTitle)
  act(() => useStore.getState().setLang('en'))
  expect(document.title).toBe(DATA.en.wall.pageTitle)
  await go('#/trabajo')
  expect(document.title).toBe('Selected work · Fernando Pinilla')
  act(() => useStore.getState().setLang('es'))
  expect(document.title).toBe('Trabajo selecto · Fernando Pinilla')
  await go('#/github/spotify-cli')
  expect(document.title).toBe('spotify-cli · Fernando Pinilla')
  await go('')
  expect(document.title).toBe(DATA.es.wall.pageTitle)
})

it('lists projects newest first, and the work panel shows their shots in that order', () => {
  const years = ['2026', '2026.02', '2027.01', '2026.12', '2026.02'].map((year, i) => ({ year, i }))
  expect(newestFirst(years).map((p) => p.i)).toEqual([2, 3, 1, 4, 0])
  expect(PROJECTS_COMMON).toEqual(newestFirst(PROJECTS_COMMON))
  const shots = blocksFor({ topic: 'trabajo' }, 'es').flatMap((b) => (b.type === 'photo' ? [b.src] : []))
  expect(shots.slice(0, 3)).toEqual(PROJECTS_COMMON.slice(0, 3).map((p) => p.shots[0]))
})

it('names panels with visible text by that text', () => {
  render(<App />)
  for (const tile of document.querySelectorAll('.tile'))
    expect(tile.hasAttribute('aria-label')).toBe(tile.querySelector('img') !== null)
})

it('switches the whole wall to English', () => {
  render(<App />)
  fireEvent.click(screen.getByRole('button', { name: DATA.es.wall.switchLabel }))
  expect(screen.getByText(DATA.en.wall.hint)).toBeTruthy()
  expect(document.documentElement.lang).toBe('en')
})

it('stops the sequencer when its panel is left', async () => {
  const close = vi.fn()
  const node = { connect: () => node, start() {}, stop() {}, frequency: { setValueAtTime() {} } }
  const gain = {
    ...node,
    gain: { setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {} },
  }
  vi.stubGlobal(
    'AudioContext',
    class {
      currentTime = 0
      destination = {}
      resume = async () => {}
      close = close
      createOscillator = () => node
      createGain = () => gain
    },
  )
  render(<App />)
  await go('#/pocket-tape')
  act(togglePlay)
  expect(useDemo.getState().playing).toBe(true)
  await go('#/onda')
  expect(useDemo.getState().playing).toBe(false)
  expect(close).toHaveBeenCalled()
  stop()
  vi.unstubAllGlobals()
})

describe('project index with 30 projects', () => {
  const many = Array.from({ length: 30 }, (_, i) => ({ ...PROJECTS_COMMON[0], id: `demo-${i}` }) as unknown as Project)

  it('lists every one with its own address, plus every agency link', () => {
    render(<ProjectIndex projects={many} />)
    const links = screen.getAllByRole('link').map((a) => a.getAttribute('href'))
    expect(links.filter((h) => h?.startsWith('#/trabajo/demo-'))).toHaveLength(30)
    expect(links).toEqual(expect.arrayContaining(AGENCY.flatMap((a) => (a.url ? [a.url] : []))))
    expect(screen.getByText('30')).toBeTruthy()
  })

  it('turns overflowing columns into pages', () => {
    expect(pageCount(400, 400)).toBe(1)
    expect(pageCount(400 * 5 + 32 * 4, 400)).toBe(5)
    expect(pageCount(0, 0)).toBe(1)
  })
})

describe('cards', () => {
  const [first, second] = PROJECTS_COMMON
  const last = PROJECTS_COMMON[PROJECTS_COMMON.length - 1]
  const at = (id: string) => `#/trabajo/${id}`
  const key = (name: string, target: Element | Window = window) =>
    act(async () => void fireEvent.keyDown(target, { key: name }))
  const click = (name: RegExp) => act(async () => void fireEvent.click(screen.getByRole('button', { name })))

  it.each(['es', 'en'] as const)('move with arrows and buttons, close with Escape and say so (%s)', async (lang) => {
    useStore.setState({ lang })
    const { ui } = DATA[lang]
    render(<App />)
    await go(at(first.id))
    expect(screen.getByText(ui.keysHint)).toBeTruthy()

    await key('ArrowRight')
    expect(location.hash).toBe(at(second.id))
    await key('ArrowLeft')
    await key('ArrowLeft')
    expect(location.hash).toBe(at(last.id))
    await click(new RegExp(`^${ui.next} →`))
    expect(location.hash).toBe(at(first.id))
    await click(new RegExp(`← ${ui.prevItem}`))
    expect(location.hash).toBe(at(last.id))
    await key('Escape')
    await waitFor(() => expect(location.hash).toBe('#/trabajo'))
    expect(document.querySelector('.ficha')).toBeNull()

    await go(at(first.id))
    await click(new RegExp(`${ui.close} ✕`))
    await waitFor(() => expect(location.hash).toBe('#/trabajo'))
  })

  it('leave the keys alone in a text field or with a dialog open', async () => {
    render(<App />)
    await go(at(first.id))
    const field = document.querySelector('.ficha')!.appendChild(document.createElement('input'))
    await key('ArrowRight', field)
    await key('Escape', field)
    expect(location.hash).toBe(at(first.id))
    field.remove()
    document.querySelector('.ficha dialog')!.setAttribute('open', '')
    await key('ArrowRight')
    await key('Escape')
    expect(location.hash).toBe(at(first.id))
  })

  it('offer only buttons on touch screens', async () => {
    vi.stubGlobal('matchMedia', (query: string) => ({
      matches: query === '(pointer: coarse)',
      addEventListener() {},
      removeEventListener() {},
    }))
    render(<App />)
    await go(at(first.id))
    expect(screen.queryByText(DATA.es.ui.keysHint)).toBeNull()
    expect(screen.getByRole('button', { name: new RegExp(DATA.es.ui.prevItem) })).toBeTruthy()
    vi.unstubAllGlobals()
  })

  it('names the path panel and its tile with the same years in both languages', async () => {
    render(<App />)
    for (const lang of ['es', 'en'] as const) {
      act(() => useStore.getState().setLang(lang))
      const range = `${PATH_YEARS.from}—${PATH_YEARS.to}`
      const tile = screen.getByRole('button', { name: new RegExp(DATA[lang].wall.years) })
      expect(tile.textContent).toContain(`—${PATH_YEARS.to}`)
      expect(tile.textContent).toContain(String(PATH_YEARS.from))
      expect(DATA[lang].topics.trayectoria.title).toBe(range)
    }
    act(() => useStore.getState().setLang('es'))
  })

  it('show the credit note of a screenshot and the placeholder when there is none', async () => {
    render(<App />)
    await go('#/trabajo/sol-y-sombra')
    expect(screen.getByText(PROJECT_COPY.es['sol-y-sombra'].note!)).toBeTruthy()
    await go('#/github/poplienzo')
    expect(screen.getByRole('img', { name: `${DATA.es.alt.shot} Poplienzo` })).toBeTruthy()
    expect(screen.getByText(TOOL_COPY.es.poplienzo.note!)).toBeTruthy()
    await go('#/github/plugins-opencode')
    expect(screen.getByText(DATA.es.noShot)).toBeTruthy()
  })
})
