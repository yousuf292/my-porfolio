import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/scroll'
import { prefersReducedMotion } from '../lib/env'
import { SplitHeading } from '../components/Reveal'
import { journey } from '../data/content'

export function Journey() {
  const root = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) {
        gsap.set('.j-fill', { scaleY: 1 })
        gsap.set('.j-item', { opacity: 1 })
        return
      }
      gsap.fromTo('.j-fill', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.j-track', start: 'top 60%', end: 'bottom 60%', scrub: 0.4 } })
      gsap.utils.toArray<HTMLElement>('.j-item').forEach((el) => {
        gsap.fromTo(el, { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } })
        gsap.to(el.querySelector('.j-dot'), { scrollTrigger: { trigger: el, start: 'top 60%', toggleClass: { targets: el.querySelector('.j-dot'), className: 'is-on' } } })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} id="journey" data-section="journey" aria-labelledby="journey-h" className="relative py-[16vh]">
      <div className="container-x">
        <p className="eyebrow mb-8 flex items-center gap-4"><span className="h-px w-10 bg-cyan" />06 — Journey</p>
        <SplitHeading id="journey-h" lines={['STILL LEARNING.', 'STILL BUILDING.']} className="display text-[clamp(2.8rem,8vw,8.4rem)]" />
        <p className="mt-8 max-w-xl text-lg text-mute">I'm not here to pretend I've figured everything out. I'm here to learn new skills, experiment with ideas, make mistakes, build projects and improve through experience.</p>

        <ol className="j-track relative mx-auto mt-24 max-w-5xl">
          <div aria-hidden="true" className="absolute bottom-0 left-[11px] top-0 w-px bg-white/10 md:left-1/2">
            <div className="j-fill absolute inset-0 origin-top bg-gradient-to-b from-blue to-cyan" />
          </div>
          {journey.map((j, i) => (
            <li key={j.title} className={`j-item relative grid gap-3 pb-16 pl-12 md:grid-cols-2 md:gap-24 md:pl-0 ${i % 2 ? '' : ''}`}>
              <span className="j-dot absolute left-0 top-2 z-10 size-6 rounded-full border border-white/30 bg-ink md:left-1/2 md:-translate-x-1/2" />
              <div className={i % 2 ? 'md:col-start-2' : 'md:text-right'}>
                <p className="font-display text-xs tracking-[0.3em] text-cyan">{j.date ?? `CHAPTER ${String(i + 1).padStart(2, '0')}`}</p>
                <h3 className="display mt-3 text-[clamp(1.8rem,3.4vw,3rem)]">{j.title}</h3>
                <p className={`mt-4 text-[1.02rem] leading-relaxed text-fg/75 ${i % 2 ? '' : 'md:ml-auto'} max-w-md`}>{j.text}</p>
              </div>
            </li>
          ))}
          <li className="j-item relative pl-12 md:pl-0 md:text-center">
            <span className="j-dot absolute left-0 top-2 z-10 size-6 rounded-full border border-white/30 bg-ink md:left-1/2 md:-translate-x-1/2" />
            <p className="font-display text-xs tracking-[0.3em] text-cyan">NEXT</p>
            <h3 className="display mt-3 text-[clamp(1.8rem,3.4vw,3rem)]">The journey ahead</h3>
          </li>
        </ol>
      </div>
    </section>
  )
}
