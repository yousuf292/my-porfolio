import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { initScroll, ScrollTrigger, scrollToId } from './lib/scroll'
import { useProjectRoute } from './lib/route'
import { Intro } from './components/Intro'
import { Nav } from './components/Nav'
import { Cursor } from './components/Cursor'
import { Footer } from './components/Footer'
import { ErrorBoundary } from './components/ErrorBoundary'
import { SceneLayer } from './three/SceneLayer'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Universe } from './sections/Universe'
import { Work } from './sections/Work'
import { Showreel } from './sections/Showreel'
import { Process } from './sections/Process'
import { Journey } from './sections/Journey'
import { Behind } from './sections/Behind'
import { Contact } from './sections/Contact'

const ProjectOverlay = lazy(() => import('./components/ProjectOverlay').then((m) => ({ default: m.ProjectOverlay })))

export default function App() {
  const [ready, setReady] = useState(false)
  const projectId = useProjectRoute()

  useEffect(() => {
    const off = initScroll()
    return off
  }, [])

  const onIntroDone = useCallback(() => {
    setReady(true)
    // deep link (#about etc.) after the intro
    const h = location.hash.replace('#', '')
    if (h && !h.startsWith('/') && document.getElementById(h)) setTimeout(() => scrollToId(h), 60)
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [])

  // images/fonts shifting layout should re-measure triggers
  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 1500)
    window.addEventListener('load', () => ScrollTrigger.refresh())
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <SceneLayer show={ready} paused={!!projectId} />
      <div className="grain" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />
      <Cursor />
      {!ready && <Intro onDone={onIntroDone} />}
      <Nav visible={ready} />

      <main id="main" className="relative z-10" aria-hidden={!!projectId || undefined}>
        <ErrorBoundary label="Hero"><Hero play={ready} /></ErrorBoundary>
        <About />
        <Universe />
        <Work />
        <Showreel />
        <Process />
        <Journey />
        <Behind />
        <Contact />
      </main>
      <div className="relative z-10"><Footer /></div>

      <AnimatePresence>
        {projectId && (
          <Suspense fallback={null}>
            <ProjectOverlay key="overlay" id={projectId} />
          </Suspense>
        )}
      </AnimatePresence>
    </>
  )
}
