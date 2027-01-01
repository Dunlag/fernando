import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { CV_URL, DATA, EXP_COMMON, GITHUB_PICKS, PROJECT_COPY, PROJECTS_COMMON, TOOL_COPY, TOOLS_COMMON } from './index'

const file = (src: string) => 'public/' + src.slice(import.meta.env.BASE_URL.length)

describe('PROJECTS_COMMON', () => {
  it.each(PROJECTS_COMMON)('$id has copy in both languages and existing screenshots', ({ id, shots }) => {
    for (const lang of ['es', 'en'] as const) {
      expect(PROJECT_COPY[lang][id].title).not.toBe('')
      expect(PROJECT_COPY[lang][id].desc).not.toBe('')
    }
    expect(shots.length).toBeGreaterThan(0)
    expect(shots.filter((src) => !existsSync(file(src)))).toEqual([])
  })
})

describe('TOOLS_COMMON', () => {
  it.each(TOOLS_COMMON)('$id has copy, a label for its page and no missing files', ({ id, url, shot, repo, ...t }) => {
    for (const lang of ['es', 'en'] as const) {
      expect(TOOL_COPY[lang][id].problem).not.toBe('')
      if (url) expect(TOOL_COPY[lang][id].link).toBeTruthy()
    }
    if (t.repoPublic) expect(repo).toBeDefined()
    if (shot) expect(existsSync(file(shot))).toBe(true)
  })

  it('only features public repos on the GitHub panel', () => {
    for (const id of GITHUB_PICKS) expect(TOOLS_COMMON.find((t) => t.id === id)?.repoPublic).toBe(true)
  })
})

it('points to files that exist: CVs and experiment thumbnails', () => {
  for (const src of [...Object.values(CV_URL), ...EXP_COMMON.map((e) => e.thumb)])
    expect(existsSync(file(src))).toBe(true)
})

it('gives every panel the same number of links and facts in both languages', () => {
  for (const [id, es] of Object.entries(DATA.es.topics)) {
    const en = DATA.en.topics[id as keyof typeof DATA.en.topics]
    expect([en.links.length, en.facts.length]).toEqual([es.links.length, es.facts.length])
  }
})
