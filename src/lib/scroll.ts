import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from './env'

gsap.registerPlugin(ScrollTrigger)

export let lenis: Lenis | null = null

/** Shared, mutable scroll/pointer state read every frame by the WebGL scene (no React re-renders). */
export const sceneState = {
  y: 0,
  vh: 1,
  velocity: 0,
  pointer: { x: 0, y: 0 },
  sections: [] as { id: string; top: number; height: number }[],
  progress: {} as Record<string, number>,
  ready: false,
}

export function measureSections() {
  const nodes = document.querySelectorAll<HTMLElement>('[data-section]')
  sceneState.vh = window.innerHeight
  sceneState.sections = Array.from(nodes).map((el) => {
    const r = el.getBoundingClientRect()
    return { id: el.dataset.section!, top: r.top + window.scrollY, height: r.height }
  })
}

export function initScroll() {
  const reduce = prefersReducedMotion()
  if (!reduce) {
    lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, smoothWheel: true, anchors: false })
    lenis.on('scroll', (l: Lenis) => {
      ScrollTrigger.update()
      sceneState.y = l.scroll
      sceneState.velocity = l.velocity
    })
    gsap.ticker.add((t) => lenis?.raf(t * 1000))
    gsap.ticker.lagSmoothing(0)
  } else {
    window.addEventListener('scroll', () => (sceneState.y = window.scrollY), { passive: true })
  }
  sceneState.y = window.scrollY
  const onPointer = (e: PointerEvent) => {
    sceneState.pointer.x = (e.clientX / window.innerWidth) * 2 - 1
    sceneState.pointer.y = (e.clientY / window.innerHeight) * 2 - 1
  }
  window.addEventListener('pointermove', onPointer, { passive: true })
  const remeasure = () => measureSections()
  window.addEventListener('resize', remeasure)
  ScrollTrigger.addEventListener('refresh', remeasure)
  requestAnimationFrame(() => {
    measureSections()
    ScrollTrigger.refresh()
  })
  return () => {
    window.removeEventListener('pointermove', onPointer)
    window.removeEventListener('resize', remeasure)
    ScrollTrigger.removeEventListener('refresh', remeasure)
    lenis?.destroy()
    lenis = null
  }
}

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: id === 'hero' ? 0 : -10, duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) })
  else el.scrollIntoView({ behavior: 'auto' })
  history.replaceState(null, '', id === 'hero' ? location.pathname : `#${id}`)
}

export const lockScroll = () => lenis?.stop()
export const unlockScroll = () => lenis?.start()
export { gsap, ScrollTrigger }
