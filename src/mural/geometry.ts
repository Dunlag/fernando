/** The 13-panel grid: colours, areas, columns and where the reading sheet goes. */
export const COLORS = [
  'accent-1',
  'accent-2',
  'paper',
  'accent-3',
  'accent-4',
  'paper',
  'accent-1',
  'accent-3',
  'accent-2',
  'accent-4',
  'accent-1',
  'paper',
  'accent-2',
] as const

export const AREAS = [
  'name',
  'face',
  'craft',
  'tape',
  'wave',
  'work',
  'skate',
  'stack',
  'notes',
  'git',
  'years',
  'off',
  'hello',
] as const

export const COL_GROUPS = [
  [0, 1],
  [2, 3, 4],
  [5, 6],
  [7, 8, 9],
  [10, 11, 12],
]

export const PORTRAIT = '(max-aspect-ratio: 11/10)'
export const REDUCED = '(prefers-reduced-motion: reduce)'

export const media = (query: string): boolean => window.matchMedia?.(query).matches ?? false

/** Sheet position and hidden cells when panel `s` is the one holding the close button. */
export function placement(s: number, portrait: boolean) {
  const cols = s <= 1 ? '2-3' : s <= 4 ? '4-5' : '1-2'
  const sheet = s === 7 ? 'top3' : [3, 4, 6, 8, 11, 12].includes(s) ? 'top4' : 'bot3'
  const reserved = portrait
    ? { top3: [0, 1, 9, 10], top4: [0, 1, 2, 5, 9, 10], bot3: [3, 4, 6, 8, 11, 12] }[sheet]
    : s <= 1
      ? [2, 3, 4, 5, 6]
      : s <= 4
        ? [7, 8, 9, 10, 11, 12]
        : [0, 1, 2, 3, 4]
  return { cols, sheet, reserved: new Set(reserved) }
}

/** Cells left for content blocks, in the order they are filled. */
export function freeCells(s: number, portrait: boolean): number[] {
  const { reserved } = placement(s, portrait)
  return COL_GROUPS.flat().filter((i) => i !== s && !reserved.has(i))
}

/** Essential blocks are never dropped; the rest fill whatever room is left, keeping their order. */
export function allocate<T extends { essential?: boolean }>(blocks: T[], slots: number): T[] {
  let spare = slots - blocks.filter((b) => b.essential).length
  return blocks.filter((b) => b.essential || spare-- > 0)
}
