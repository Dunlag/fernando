import { useStore, useT } from '../store'

export default function LangSwitch() {
  const { wall } = useT()
  const setLang = useStore((s) => s.setLang)
  return (
    <button
      type="button"
      className="lang-switch"
      data-area="name"
      aria-label={wall.switchLabel}
      onClick={() => setLang(wall.switchTo === 'EN' ? 'en' : 'es')}
    >
      {wall.switchTo}
    </button>
  )
}
