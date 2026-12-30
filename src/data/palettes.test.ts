import { readFileSync } from 'node:fs'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { applyPalette, PALETTES, TOKENS } from './palettes'

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}
/** text on background, as wall.css uses them */
const PAIRS = [
  ['ink', 'paper'],
  ['paper', 'ink'],
  ...TOKENS.filter((t) => t.startsWith('accent')).map((accent) => ['ink', accent] as const),
] as const
const applied = () => document.documentElement.style.getPropertyValue('--accent-1')

afterEach(() => {
  vi.restoreAllMocks()
  localStorage.clear()
  document.head.innerHTML = ''
})

describe('palettes', () => {
  it('are the six of the design, each with every token', () => {
    expect(PALETTES.map((p) => p.id)).toEqual(['cartel', 'citrico', 'verbena', 'barro', 'herbario', 'glaciar'])
    for (const { colors } of PALETTES) for (const token of TOKENS) expect(colors[token]).toMatch(/^#[0-9A-F]{6}$/)
  })

  it.each(PALETTES)('$id keeps 4.5:1 between every text and its background', ({ colors }) => {
    for (const [text, background] of PAIRS)
      expect(contrast(colors[text], colors[background]), `${text} on ${background}`).toBeGreaterThanOrEqual(4.5)
  })

  it('never repeats the previous one across loads', () => {
    let previous = ''
    for (let load = 0; load < 50; load++) {
      applyPalette(PALETTES)
      expect(applied()).not.toBe(previous)
      previous = applied()
    }
  })

  it('still applies one when storage is blocked', () => {
    for (const method of ['getItem', 'setItem'] as const)
      vi.spyOn(Storage.prototype, method).mockImplementation(() => {
        throw new Error('blocked')
      })
    applyPalette(PALETTES)
    expect(applied()).toMatch(/^#/)
    expect(document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!.content).toBe(applied())
  })
})

describe('signal colours', () => {
  it('are declared once, in the :root block of wall.css, and nowhere else is a colour written', () => {
    const css = readFileSync('src/styles/wall.css', 'utf8')
    const root = /:root \{[^}]*\}/.exec(css)![0]
    expect(root.match(/--signal-[a-z]+(?=:)/g)).toHaveLength(6)
    // outside that block: no new declaration and no hand-written colour (the grain's SVG filter has none)
    const rest = css.replace(root, '')
    expect(rest).not.toMatch(/--signal-[a-z]+\s*:/)
    expect(rest).not.toMatch(/#[0-9a-f]{3,8}\b|\b(rgb|hsl)a?\(/i)
  })
})
