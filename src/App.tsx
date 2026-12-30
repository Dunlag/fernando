import { useCallback, useEffect, useRef, useState } from 'react'
import Spread from './components/Spread'
import Wall from './components/Wall'
import { runIntro } from './lib/intro'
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
