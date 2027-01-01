import { act, cleanup, fireEvent, render } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import App from '../App'
import { PATH_YEARS } from '../data/index'
import { FX, type TileFx } from './useTileFx'

const keys = Object.keys(FX) as TileFx[]
const tile = (fx: TileFx) => document.querySelector<HTMLElement>(`.wall .tile--${fx}`)!
const enter = (fx: TileFx) => act(() => void fireEvent.pointerOver(tile(fx), { pointerType: 'mouse' }))
const playing = () => keys.filter((fx) => tile(fx).classList.contains('play'))
const wait = (ms: number) => act(() => void vi.advanceTimersByTime(ms))
/** a screen with a mouse, plus the media queries given */
const media = (...on: string[]) =>
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: on.includes(query),
    addEventListener() {},
    removeEventListener() {},
  }))
const MOUSE = '(hover: hover) and (pointer: fine)'

beforeEach(() => {
  vi.useFakeTimers()
  media(MOUSE)
})
afterEach(() => {
  cleanup()
  document.querySelector('.ascii-overlay')?.remove()
  location.hash = ''
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

it('gives each of the 13 panels its animation, which ends by itself', () => {
  render(<App />)
  expect(document.querySelectorAll('.wall .tile')).toHaveLength(13)
  expect(keys).toHaveLength(13)
  for (const fx of keys) {
    enter(fx)
    expect(playing()).toEqual([fx])
    wait(FX[fx] + 60)
    expect(playing()).toEqual([])
  }
})

it('counts the path up to its last year and leaves it there', () => {
  render(<App />)
  const last = () => tile('years').querySelector('.years-big > span:last-child')!.textContent
  enter('years')
  wait(1)
  expect(last()).toBe(String(PATH_YEARS.from))
  wait(FX.years + 60)
  expect(last()).toBe(String(PATH_YEARS.to))
})

it.each(['.ascii-overlay', '.intro-cover'])('starts nothing while %s is on screen', (cover) => {
  render(<App />)
  const layer = document.body.appendChild(document.createElement('div'))
  layer.className = cover.slice(1)
  keys.forEach(enter)
  expect(playing()).toEqual([])
  layer.remove()
})

it('starts nothing under an open panel', async () => {
  render(<App />)
  location.hash = '#/stack'
  await act(() => vi.advanceTimersByTimeAsync(50))
  expect(document.querySelector('.spread')).not.toBeNull()
  keys.forEach(enter)
  expect(playing()).toEqual([])
})

it('starts nothing with reduced motion, not even the turns', () => {
  media('(prefers-reduced-motion: reduce)')
  render(<App />)
  keys.forEach(enter)
  wait(10000)
  expect(playing()).toEqual([])
})

it('takes turns without a mouse until the first touch', () => {
  media()
  render(<App />)
  wait(2500)
  expect(playing()).toEqual([keys[0]])
  wait(3200)
  expect(playing()).toEqual([keys[1]])
  fireEvent.pointerDown(document.body)
  for (let i = 0; i < 10; i++) {
    wait(3200)
    expect(playing()).toEqual([])
  }
})
