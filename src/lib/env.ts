import { useEffect, useState, useSyncExternalStore } from 'react'

const mq = (q: string) => (typeof window !== 'undefined' ? window.matchMedia(q) : null)

/** Dev-only: append ?motion to the URL to test the full animated experience even when the OS asks for reduced motion. */
export const forceMotion = import.meta.env.DEV && typeof location !== 'undefined' && new URLSearchParams(location.search).has('motion')

export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const m = mq(query)
      m?.addEventListener('change', cb)
      return () => m?.removeEventListener('change', cb)
    },
    () => mq(query)?.matches ?? false,
    () => false,
  )
}

export const useReducedMotion = () => {
  const r = useMediaQuery('(prefers-reduced-motion: reduce)')
  return forceMotion ? false : r
}
export const useFinePointer = () => useMediaQuery('(hover: hover) and (pointer: fine)')
export const useIsMobile = () => useMediaQuery('(max-width: 767px)')

export const prefersReducedMotion = () => (forceMotion ? false : !!mq('(prefers-reduced-motion: reduce)')?.matches)

let webglCache: boolean | null = null
export function hasWebGL() {
  if (webglCache !== null) return webglCache
  try {
    const c = document.createElement('canvas')
    webglCache = !!(window.WebGL2RenderingContext && c.getContext('webgl2')) || !!c.getContext('webgl')
  } catch {
    webglCache = false
  }
  return webglCache
}

/** Rough device tier so we can scale 3D cost on mid-range hardware. */
export function useQuality(): 'low' | 'mid' | 'high' {
  const [q] = useState(() => {
    if (typeof navigator === 'undefined') return 'mid' as const
    const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8
    const cores = navigator.hardwareConcurrency ?? 8
    const small = window.innerWidth < 768
    if (small || mem <= 4 || cores <= 4) return 'low' as const
    if (mem <= 8 || cores <= 8) return 'mid' as const
    return 'high' as const
  })
  return q
}

export function useDocumentVisible() {
  const [v, setV] = useState(true)
  useEffect(() => {
    const f = () => setV(!document.hidden)
    document.addEventListener('visibilitychange', f)
    return () => document.removeEventListener('visibilitychange', f)
  }, [])
  return v
}
