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
    id: 'cartel',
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
    id: 'citrico',
    colors: {
      ink: '#1C1704',
      paper: '#FFF6DA',
      'accent-1': '#FFD23F',
      'accent-2': '#3EC5F0',
      'accent-3': '#B5E655',
      'accent-4': '#FF8A3D',
    },
  },
  {
    id: 'verbena',
    colors: {
      ink: '#0D0B1E',
      paper: '#F1F0FF',
      'accent-1': '#FF5FD2',
      'accent-2': '#00D8F0',
      'accent-3': '#86F25A',
      'accent-4': '#FFE14D',
    },
  },
  {
    id: 'barro',
    colors: {
      ink: '#24160D',
      paper: '#F3E8DA',
      'accent-1': '#E9876B',
      'accent-2': '#E3BC5C',
      'accent-3': '#A3C48F',
      'accent-4': '#D9A0B4',
    },
  },
  {
    id: 'herbario',
    colors: {
      ink: '#1A1430',
      paper: '#F6F1FB',
      'accent-1': '#C3A6FF',
      'accent-2': '#7FD6C4',
      'accent-3': '#F2B47E',
      'accent-4': '#EE8FAE',
    },
  },
  {
    id: 'glaciar',
    colors: {
      ink: '#0C1A2A',
      paper: '#EAF3FA',
      'accent-1': '#8DC2FF',
      'accent-2': '#9FE8E2',
      'accent-3': '#FFE08A',
      'accent-4': '#FFB29C',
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
