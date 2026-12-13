import { lazy, Suspense, useEffect, useState } from 'react'
import { hasWebGL, useQuality, useReducedMotion } from '../lib/env'
import { ErrorBoundary } from '../components/ErrorBoundary'

const Scene = lazy(() => import('./Scene'))

/** Fixed full-screen WebGL layer. Falls back to a static CSS atmosphere when WebGL is missing or fails. */
export function SceneLayer({ show, paused }: { show: boolean; paused: boolean }) {
  const quality = useQuality()
  const reduced = useReducedMotion()
  const [gl] = useState(() => hasWebGL())
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    // start fetching the 3D chunk right after first paint so it doesn't compete with LCP
    const id = (window.requestIdleCallback ?? ((f: () => void) => setTimeout(f, 200)))(() => setMounted(true))
    return () => (window.cancelIdleCallback ?? clearTimeout)(id as number)
  }, [])

  return (
    <div aria-hidden="true" className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-[1600ms] ${show ? 'opacity-100' : 'opacity-0'}`}>
      <Fallback />
      {gl && mounted && (
        <ErrorBoundary label="WebGL scene" fallback={null}>
          <Suspense fallback={null}>
            <Scene quality={quality} reduced={reduced} paused={paused} />
          </Suspense>
        </ErrorBoundary>
      )}
    </div>
  )
}

function Fallback() {
  return (
    <div className="absolute inset-0" style={{ background: 'radial-gradient(40% 40% at 72% 38%, rgba(37,99,235,.22), transparent 70%), radial-gradient(35% 35% at 18% 78%, rgba(6,182,212,.12), transparent 70%)' }} />
  )
}
