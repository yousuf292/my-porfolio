import { useEffect, useLayoutEffect, useRef } from 'react'
import { gsap, scrollToId } from '../lib/scroll'
import { prefersReducedMotion, useFinePointer } from '../lib/env'
import { Button } from '../components/Button'
import { site } from '../data/site'

export function Hero({ play }: { play: boolean }) {
  const root = useRef<HTMLElement>(null)
  const fine = useFinePointer()

  // pointer parallax → CSS variables (cheap: no React re-render)
  useEffect(() => {
    if (!fine || prefersReducedMotion()) return
    const el = root.current!
    const t = { x: 0, y: 0 }
    const c = { x: 0, y: 0 }
    const on = (e: PointerEvent) => {
      t.x = (e.clientX / window.innerWidth) * 2 - 1
      t.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    let raf = 0
    let inView = true
    const io = new IntersectionObserver(([e]) => (inView = e.isIntersecting))
    io.observe(el)
    const tick = () => {
      if (inView) {
        c.x += (t.x - c.x) * 0.06
        c.y += (t.y - c.y) * 0.06
        el.style.setProperty('--mx', c.x.toFixed(4))
        el.style.setProperty('--my', c.y.toFixed(4))
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    window.addEventListener('pointermove', on, { passive: true })
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', on)
    }
  }, [fine])

  // initial state + entrance
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.set('.h-line > span', { yPercent: 118 })
      gsap.set('.h-portrait', { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.12 })
      gsap.set('.h-fade', { autoAlpha: 0, y: 24 })
      gsap.set('.h-ring', { scale: 0.6, autoAlpha: 0 })
    }, root)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!play || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.to('.h-portrait', { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.9 }, 0)
        .to('.h-ring', { scale: 1, autoAlpha: 1, duration: 2.2 }, 0.1)
        .to('.h-line > span', { yPercent: 0, duration: 1.5, stagger: 0.14 }, 0.25)
        .to('.h-fade', { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.1 }, 0.9)

      // scroll "camera": layers drift at different speeds
      const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
      gsap.to('.h-portrait-wrap', { yPercent: -9, ease: 'none', scrollTrigger: st })
      gsap.to('.h-back', { yPercent: -22, ease: 'none', scrollTrigger: st })
      gsap.to('.h-front', { yPercent: -48, ease: 'none', scrollTrigger: st })
      gsap.to('.h-copy', { yPercent: -30, autoAlpha: 0, ease: 'none', scrollTrigger: { ...st, end: '70% top' } })
    }, root)
    return () => ctx.revert()
  }, [play])

  return (
    <section ref={root} id="hero" data-section="hero" aria-label="Introduction" className="hero relative h-[100svh] min-h-[640px] overflow-hidden" style={{ ['--mx' as string]: 0, ['--my' as string]: 0 }}>
      <h1 className="sr-only">YOUSUF VISION — Create. Learn. Build.</h1>

      {/* glow & rings behind the portrait */}
      <div aria-hidden="true" className="h-ring pointer-events-none absolute left-1/2 top-[56%] z-[5] aspect-square w-[min(120vw,80svh)] -translate-x-1/2 -translate-y-1/2 rounded-full md:left-[66%]" style={{ background: 'radial-gradient(closest-side, rgba(37,99,235,.38), rgba(37,99,235,.08) 55%, transparent 72%)' }} />

      {/* BACK type: sits behind the portrait */}
      <div aria-hidden="true" className="h-back absolute inset-x-0 top-[11svh] z-10 px-5 md:top-[13svh] md:px-12" style={{ perspective: '1200px' }}>
        <div className="hero-3d" style={{ transform: 'rotateY(calc(var(--mx) * 5deg)) rotateX(calc(var(--my) * -4deg))' }}>
          <span className="h-line mask-line display block text-[min(21vw,13svh)] md:text-[min(15.4vw,28svh)]">
            <span className="hero-word relative inline-block">
              <span className="hero-word-ghost" aria-hidden="true">YOUSUF</span>
              YOUSUF
            </span>
          </span>
        </div>
      </div>

      {/* portrait */}
      <div className="h-portrait-wrap pointer-events-none absolute aspect-[650/750] left-1/2 top-[16svh] z-20 h-[47svh] -ml-[16.7svh] md:ml-0 md:bottom-0 md:left-auto md:right-[-1vw] md:top-auto md:h-[90svh]">
        <div className="h-full" style={{ transform: 'translate3d(calc(var(--mx) * -22px), calc(var(--my) * -12px), 0)' }}>
          <img
            src="/media/images/portrait-hero.webp"
            alt="Portrait of Yousuf"
            width={650}
            height={750}
            fetchPriority="high"
            decoding="async"
            className="h-portrait size-full max-w-none select-none object-contain object-bottom"
            style={{ WebkitMaskImage: 'linear-gradient(to bottom, #000 72%, transparent 99%)', maskImage: 'linear-gradient(to bottom, #000 72%, transparent 99%)', filter: 'contrast(1.04) saturate(1.05)' }}
            draggable={false}
          />
        </div>
      </div>

      {/* FRONT type: overlaps the portrait for depth */}
      <div aria-hidden="true" className="h-front absolute inset-x-0 top-[55svh] z-30 px-5 md:bottom-[9svh] md:top-auto md:px-12" style={{ perspective: '1200px' }}>
        <div className="hero-3d" style={{ transform: 'rotateY(calc(var(--mx) * 7deg)) rotateX(calc(var(--my) * -5deg)) translateZ(40px)' }}>
          <span className="h-line mask-line display block text-[min(22vw,17svh)] md:text-[min(15vw,23svh)]">
            <span className="hero-word-front inline-block">VISION<span className="text-cyan">.</span></span>
          </span>
        </div>
      </div>

      {/* identity chips (from the carousel) */}
      <div className="h-copy pointer-events-none absolute right-5 top-[24svh] z-30 hidden text-right md:right-12 md:block">
        <p className="h-fade eyebrow text-fg">I'm Yousuf.</p>
        <p className="h-fade eyebrow mt-2">Student · Creator · Developer</p>
      </div>

      {/* copy + actions */}
      <div className="h-copy absolute inset-x-0 bottom-0 z-40 px-5 pb-6 md:bottom-auto md:top-[47svh] md:max-w-[34rem] md:px-12 md:pb-0">
        <p className="h-fade font-display text-[0.8rem] font-semibold tracking-[0.34em] text-cyan">{site.tagline}</p>
        <p className="h-fade mt-3 max-w-[30rem] text-[0.98rem] leading-relaxed text-fg/80 md:mt-4 md:text-[1.05rem]">{site.heroLine}</p>
        <div className="h-fade mt-5 flex gap-2 md:mt-6 md:gap-3">
          <Button className="px-5! py-3.5! text-[0.7rem]! md:px-7! md:py-4! md:text-[0.8rem]!" href="#work" onClick={(e) => { e.preventDefault(); scrollToId('work') }}>Explore my work</Button>
          <Button className="px-5! py-3.5! text-[0.7rem]! md:px-7! md:py-4! md:text-[0.8rem]!" href="#contact" variant="ghost" onClick={(e) => { e.preventDefault(); scrollToId('contact') }}>Let's connect</Button>
        </div>
      </div>

      {/* scroll cue */}
      <button type="button" aria-label="Scroll to About" data-cursor="Scroll" onClick={() => scrollToId('about')} className="h-fade absolute bottom-7 right-5 z-40 hidden items-center gap-3 md:right-12 md:flex">
        <span className="eyebrow [writing-mode:vertical-rl]">Scroll</span>
        <span className="relative block h-16 w-px overflow-hidden bg-white/15"><i className="absolute inset-x-0 top-0 h-6 bg-cyan" style={{ animation: 'cue 2s var(--ease-out-expo) infinite' }} /></span>
      </button>
    </section>
  )
}
