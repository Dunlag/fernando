// Colour palettes of the site. One is drawn at random on every load, never the same twice in a row.
// Apart from index.ts because vite.config.ts also reads it, to run applyPalette before the first paint.

export const TOKENS = ['ink', 'paper', 'accent-1', 'accent-2', 'accent-3', 'accent-4'] as const

export interface Palette {
  id: string
  colors: Record<(typeof TOKENS)[number], string>
}

/** `ink` is the text on `paper` and on every accent; `paper` is the text on `ink`. */
export const PALETTES: readonly Palette[] = [
  {
    id: 'mural',
    colors: {
      ink: '#151210',
      paper: '#F7F3E7',
      'accent-1': '#FF90CB',
      'accent-2': '#759FFA',
      'accent-3': '#46D986',
      'accent-4': '#FF5739',
    },
  },
  {
    // provisional, until the six definitive palettes arrive
    id: 'verbena',
    colors: {
      ink: '#101820',
      paper: '#FFF8E1',
      'accent-1': '#FFC93C',
      'accent-2': '#36C9E0',
      'accent-3': '#B8E04A',
      'accent-4': '#FF7A66',
    },
  },
]

/** Runs inlined in <head>, so it must not use anything outside its own body. */
export function applyPalette(palettes: readonly Palette[]) {
  let last: string | null = null
  try {
    last = localStorage.getItem('fp_palette')
  } catch {}
  const pool = palettes.filter((p) => p.id !== last)
  const { id, colors } = pool[Math.floor(Math.random() * pool.length)]
  try {
    localStorage.setItem('fp_palette', id)
  } catch {}
  for (const [name, value] of Object.entries(colors)) document.documentElement.style.setProperty('--' + name, value)
  const meta = document.head.appendChild(document.createElement('meta'))
  meta.name = 'theme-color'
  meta.content = colors['accent-1']
}
