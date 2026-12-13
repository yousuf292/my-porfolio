import { createElement, useLayoutEffect, useRef, type ElementType, type ReactNode, type CSSProperties } from 'react'
import { gsap, ScrollTrigger } from '../lib/scroll'
import { prefersReducedMotion } from '../lib/env'

type HeadingProps = {
  lines: string[]
  as?: ElementType
  className?: string
  style?: CSSProperties
  delay?: number
  /** when set, animation waits for this to be true (e.g. after the intro) instead of scroll-in */
  play?: boolean
  stagger?: number
  id?: string
  lineClass?: string
}

/** Masked line-by-line headline reveal. Accessible: full text lives in aria-label, pieces are aria-hidden. */
export function SplitHeading({ lines, as = 'h2', className, style, delay = 0, play, stagger = 0.09, id, lineClass }: HeadingProps) {
  const ref = useRef<HTMLElement>(null)
  const controlled = play !== undefined
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const inner = el.querySelectorAll<HTMLElement>('.mask-line > span')
    gsap.set(inner, { yPercent: 115, rotate: 4 })
    if (controlled) {
      if (!play) return
      const t = gsap.to(inner, { yPercent: 0, rotate: 0, duration: 1.25, ease: 'expo.out', stagger, delay })
      return () => void t.kill()
    }
    const ctx = gsap.context(() => {
      gsap.to(inner, {
        yPercent: 0, rotate: 0, duration: 1.2, ease: 'expo.out', stagger, delay,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      })
    }, el)
    return () => ctx.revert()
  }, [play, controlled, delay, stagger])

  return createElement(
    as,
    { ref, className, style, id, 'aria-label': lines.join(' ') },
    lines.map((l, i) => (
      <span key={i} className={`mask-line ${lineClass ?? ''}`} aria-hidden="true">
        <span>{l}</span>
      </span>
    )),
  )
}

type RevealProps = { children: ReactNode; className?: string; delay?: number; y?: number; as?: ElementType; style?: CSSProperties; id?: string }
/** Generic fade/translate-in on scroll. */
export function Reveal({ children, className, delay = 0, y = 36, as = 'div', style, id }: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(el, { autoAlpha: 0, y }, {
        autoAlpha: 1, y: 0, duration: 1.1, ease: 'expo.out', delay,
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      })
    }, el)
    return () => ctx.revert()
  }, [delay, y])
  return createElement(as, { ref, className, style, id }, children)
}

export function refreshTriggers() {
  ScrollTrigger.refresh()
}
