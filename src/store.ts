import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { DATA, type Copy, type Lang } from './data/index'

interface State {
  lang: Lang
  setLang: (lang: Lang) => void
}

export const useStore = create<State>()(
  persist(
    (set) => ({
      lang: 'es',
      setLang: (lang) => set({ lang }),
    }),
    {
      name: 'fp_prefs',
      partialize: ({ lang }) => ({ lang }),
      // localStorage is user-editable: accept nothing but a known language
      merge: (saved, current) => ({ ...current, lang: (saved as Partial<State> | null)?.lang === 'en' ? 'en' : 'es' }),
    },
  ),
)

// Keep <html lang> in step with the store, including the value restored from storage
const syncHtmlLang = ({ lang }: State) => {
  document.documentElement.lang = lang
}
syncHtmlLang(useStore.getState())
useStore.subscribe(syncHtmlLang)

export const useLang = (): Lang => useStore((s) => s.lang)

/** Copy for the active language. */
export const useT = (): Copy => DATA[useLang()]
