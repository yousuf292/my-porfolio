import { useSyncExternalStore } from 'react'

/** Minimal hash router for project overlays: #/work/<id> (deep-linkable, back-button friendly). */
const parse = () => {
  const m = location.hash.match(/^#\/work\/([\w-]+)/)
  return m ? m[1] : null
}
let current: string | null = typeof window === 'undefined' ? null : parse()
const subs = new Set<() => void>()
const emit = () => subs.forEach((f) => f())

if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => { current = parse(); emit() })
  window.addEventListener('hashchange', () => { current = parse(); emit() })
}

export function openProject(id: string) {
  history.pushState({ overlay: true }, '', `#/work/${id}`)
  current = id
  emit()
}
export function switchProject(id: string) {
  history.replaceState({ overlay: true }, '', `#/work/${id}`)
  current = id
  emit()
}
export function closeProject() {
  if (history.state?.overlay) history.back()
  else {
    history.replaceState(null, '', '#work')
    current = null
    emit()
  }
}
export const useProjectRoute = () =>
  useSyncExternalStore(
    (cb) => { subs.add(cb); return () => subs.delete(cb) },
    () => current,
    () => null,
  )
