import { forwardRef } from 'react'
import { useStore, useT } from '../store'
import { useScrollHide } from '../hooks/useScrollHide'

const CvTab = forwardRef<HTMLButtonElement>(function CvTab(_props, ref) {
  const t = useT()
  const openCv = useStore((s) => s.openCv)
  // on phones the tab sits over the content, so it steps aside while scrolling down (CSS applies it ≤768px only)
  const away = useScrollHide()
  return (
    <button
      ref={ref}
      type="button"
      className={away ? 'cv-tab cv-tab--away' : 'cv-tab'}
      onClick={openCv}
      aria-label={t.cv.expanded}
    >
      <span className="cv-tab__expanded">{t.cv.expanded} ↓</span>
      <span className="cv-tab__collapsed">{t.cv.tab}</span>
    </button>
  )
})

export default CvTab
