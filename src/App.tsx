import { useCallback, useEffect, useRef, useState } from 'react'
import Spread from './components/Spread'
import Wall from './components/Wall'
import { runIntro } from './lib/intro'
import { viewTitle } from './mural/topics'
import { useLang } from './store'
import { HOME, parseHash, useHash, type Route } from './mural/route'

interface View {
  hash: string
  route: Route
  s: number
  animate: boolean
}

export default function App() {
  const hash = useHash()
  const route = parseHash(hash)
  const wall = useRef<HTMLElement>(null)
  // the view outlives its address while the closing flip runs
  const [view, setView] = useState<View | null>(() =>
    route ? { hash, route, s: HOME[route.topic], animate: false } : null,
  )
  if (route && view?.hash !== hash) {
    setView({ hash, route, s: view?.s ?? HOME[route.topic], animate: true })
  }
  const onClosed = useCallback(() => setView(null), [])

  // the tab names the open panel in the active language, and goes back to the page title on the wall
  const lang = useLang()
  const pageTitle = useRef(document.title)
  const panelTitle = route && viewTitle(route, lang)
  useEffect(() => {
    document.title = panelTitle ? `${panelTitle} · Fernando Pinilla` : pageTitle.current
  }, [panelTitle])

  const deepLink = useRef(view !== null)
  useEffect(() => {
    if (!deepLink.current) return runIntro([...wall.current!.querySelectorAll<HTMLElement>('.tile')])
  }, [])

  return (
    <>
      <Wall ref={wall} />
      {view && <Spread route={view.route} s={view.s} closing={!route} animate={view.animate} onClosed={onClosed} />}
      <div className="grain" aria-hidden="true" />
    </>
  )
}
