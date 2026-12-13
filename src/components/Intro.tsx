import { useEffect, useRef, useState } from 'react'
import { gsap, lockScroll, unlockScroll } from '../lib/scroll'
import { prefersReducedMotion } from '../lib/env'
import { Mark } from './Mark'
import { setSound, swell } from '../lib/audio'
import { site } from '../data/site'

const SEEN = 'yv-intro-seen'

/** Cinematic opener: mark draw → wordmark → real asset preload → curtain split. Skippable. */
export function Intro({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const count = useRef<HTMLSpanElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const tl = useRef<gsap.core.Timeline | null>(null)
  const [sound, setSoundState] = useState(false)
  const finished = useRef(false)

  useEffect(() => {
    const reduce = prefersReducedMotion()
    const seen = sessionStorage.getItem(SEEN) === '1'
    lockScroll()
    document.body.style.overflow = 'hidden'

    const finish = () => {
      if (finished.current) return
      finished.current = true
      sessionStorage.setItem(SEEN, '1')
      document.body.style.overflow = ''
      unlockScroll()
      onDone()
    }

    // real work being waited on: fonts + hero portrait
    const img = new Image()
    img.src = '/media/images/portrait-hero.webp'
    const assets = Promise.race([
      Promise.all([document.fonts.ready, img.decode().catch(() => undefined)]),
      new Promise((r) => setTimeout(r, 4500)),
    ])

    if (reduce) {
      assets.then(() => {
        gsap.to(root.current, { autoAlpha: 0, duration: 0.4, onComplete: finish })
      })
      return
    }

    const chars = root.current!.querySelectorAll('.intro-char')
    const counter = { v: 0 }

    // curtain split, then hand control to the page
    const startExit = () => {
      if (finished.current) return
      gsap
        .timeline({ onComplete: finish })
        .add(() => swell(), 0)
        .to('.intro-center', { scale: 1.12, autoAlpha: 0, duration: 0.7, ease: 'power3.in' }, 0)
        .to('.intro-foot', { autoAlpha: 0, duration: 0.4 }, 0)
        .to('.curtain-top', { yPercent: -101, duration: 1.15, ease: 'expo.inOut' }, 0.45)
        .to('.curtain-bot', { yPercent: 101, duration: 1.15, ease: 'expo.inOut' }, 0.45)
        .set(root.current, { autoAlpha: 0 })
    }

    const t = gsap.timeline({ defaults: { ease: 'expo.out' }, onComplete: () => void assets.then(startExit) })
    tl.current = t
    t.set(chars, { yPercent: 120 })
      .to(chars, { yPercent: 0, duration: 1.1, stagger: 0.035 }, 0.5)
      .to(
        counter,
        {
          v: 100,
          duration: seen ? 0.8 : 2.2,
          ease: 'power2.inOut',
          onUpdate: () => {
            if (count.current) count.current.textContent = String(Math.round(counter.v)).padStart(3, '0')
            if (bar.current) bar.current.style.transform = `scaleX(${counter.v / 100})`
          },
        },
        0.3,
      )
      .to('.intro-sub', { autoAlpha: 1, y: 0, duration: 1 }, 1.0)
    if (seen) t.timeScale(1.8)
    return () => {
      t.kill()
      document.body.style.overflow = ''
    }
  }, [onDone])

  const skip = () => {
    if (finished.current) return
    const r = root.current
    if (!r) return
    tl.current?.kill()
    gsap.killTweensOf([r, '.intro-center', '.intro-foot', '.curtain-top', '.curtain-bot'])
    gsap.to(r, { autoAlpha: 0, duration: 0.5, onComplete: () => {
      finished.current = true
      sessionStorage.setItem(SEEN, '1')
      document.body.style.overflow = ''
      unlockScroll()
      onDone()
    } })
  }

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') skip()
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  })

  const word = site.name.split('')
  return (
    <div ref={root} className="fixed inset-0 z-[150] flex items-center justify-center overflow-hidden" role="dialog" aria-label="Loading YOUSUF VISION" aria-live="polite">
      <div className="curtain-top absolute inset-x-0 top-0 h-1/2 bg-ink" />
      <div className="curtain-bot absolute inset-x-0 bottom-0 h-1/2 bg-ink" />
      <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(60% 50% at 50% 50%, rgba(37,99,235,.16), transparent 70%)' }} />

      <div className="intro-center relative z-10 flex flex-col items-center gap-9 px-6 text-center">
        <Mark size={84} draw />
        <p className="display flex flex-wrap justify-center overflow-hidden text-[clamp(1.6rem,5.5vw,3.4rem)] tracking-[0.12em]">
          <span className="sr-only">{site.name}</span>
          {word.map((c, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.1em]" aria-hidden="true">
              <span className="intro-char inline-block">{c === ' ' ? '\u00A0' : c}</span>
            </span>
          ))}
        </p>
        <p className="intro-sub eyebrow translate-y-3 opacity-0">{site.tagline}</p>
      </div>

      <div className="intro-foot absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 px-6 pb-8 md:px-12">
        <button
          type="button"
          data-cursor="hover"
          aria-pressed={sound}
          onClick={async () => setSoundState(await setSound(!sound))}
          className="eyebrow rounded-full border border-white/15 px-4 py-2 transition-colors hover:border-white/50 hover:text-fg"
        >
          Sound {sound ? 'on' : 'off'}
        </button>
        <div className="flex flex-1 flex-col items-center gap-3">
          <div className="h-px w-full max-w-xs origin-left bg-white/10">
            <div ref={bar} className="h-px origin-left bg-cyan" style={{ transform: 'scaleX(0)' }} />
          </div>
          <span ref={count} className="font-display text-xs tabular-nums tracking-[0.3em] text-mute">000</span>
        </div>
        <button type="button" data-cursor="hover" onClick={skip} className="eyebrow rounded-full border border-white/15 px-4 py-2 transition-colors hover:border-white/50 hover:text-fg">
          Skip intro
        </button>
      </div>
    </div>
  )
}
