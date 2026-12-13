import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/scroll'
import { prefersReducedMotion } from '../lib/env'
import { SplitHeading, Reveal } from '../components/Reveal'
import { aboutCopy } from '../data/content'

export function About() {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      // paragraph words light up as you scroll through
      gsap.utils.toArray<HTMLElement>('.fill-p').forEach((p) => {
        gsap.fromTo(p.querySelectorAll('.w'), { opacity: 0.16 }, {
          opacity: 1, stagger: 0.06, ease: 'none',
          scrollTrigger: { trigger: p, start: 'top 82%', end: 'bottom 52%', scrub: 0.6 },
        })
      })
      // layered editorial image: each layer moves at its own speed
      const st = { trigger: '.about-stage', start: 'top bottom', end: 'bottom top', scrub: true }
      gsap.fromTo('.ab-panel', { yPercent: 6 }, { yPercent: -6, ease: 'none', scrollTrigger: st })
      gsap.fromTo('.ab-ghost', { xPercent: 12 }, { xPercent: -22, ease: 'none', scrollTrigger: st })
      gsap.fromTo('.ab-portrait', { yPercent: 8 }, { yPercent: -4, ease: 'none', scrollTrigger: st })
      gsap.fromTo('.ab-chip', { yPercent: 40 }, { yPercent: -40, ease: 'none', stagger: 0.12, scrollTrigger: st })
      gsap.fromTo('.about-stage', { clipPath: 'inset(14% 8% 14% 8% round 28px)' }, {
        clipPath: 'inset(0% 0% 0% 0% round 28px)', ease: 'none',
        scrollTrigger: { trigger: '.about-stage', start: 'top 92%', end: 'top 35%', scrub: true },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} id="about" data-section="about" aria-labelledby="about-h" className="relative py-[18vh]">
      <div className="container-x grid items-start gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-24">
        <div className="lg:sticky lg:top-[16vh]">
          <p className="eyebrow mb-8 flex items-center gap-4"><span className="h-px w-10 bg-cyan" />01 — About</p>
          <SplitHeading id="about-h" as="h2" lines={aboutCopy.headline} className="display text-[clamp(3.2rem,9.2vw,9.5rem)]" lineClass="" />
          <div className="mt-12 grid max-w-xl gap-6 text-[1.15rem] leading-[1.6] md:text-[1.3rem]">
            {aboutCopy.paragraphs.map((t) => (
              <p key={t} className="fill-p">
                {t.split(' ').map((w, i) => (
                  <span key={i} className="w inline-block" style={{ marginRight: '0.28em' }}>{w}</span>
                ))}
              </p>
            ))}
          </div>
          <Reveal className="mt-14 grid max-w-xl grid-cols-3 gap-px overflow-hidden rounded-2xl border border-line bg-line">
            {aboutCopy.facts.map((f) => (
              <div key={f.k} className="bg-ink/80 p-5 backdrop-blur-sm">
                <p className="display text-xl">{f.k}</p>
                <p className="mt-2 text-xs leading-snug text-mute">{f.v}</p>
              </div>
            ))}
          </Reveal>
        </div>

        {/* layered editorial composition */}
        <div className="relative">
          <div className="about-stage relative aspect-[4/5] w-full overflow-hidden rounded-[28px] bg-[#0a3be0]" data-cursor="hover">
            <div className="ab-panel absolute -inset-[8%]" style={{ background: 'radial-gradient(80% 70% at 30% 20%, #2f63ff, #0a3be0 55%, #061c78)' }} />
            <div aria-hidden="true" className="ab-ghost display absolute left-0 top-[8%] whitespace-nowrap text-[clamp(7rem,19vw,17rem)] text-white/[0.13]">LEARNING</div>
            <img src="/media/images/portrait-bw.webp" alt="Black-and-white portrait of Yousuf" width={380} height={430} loading="lazy" decoding="async" className="ab-portrait absolute bottom-0 left-1/2 w-[88%] max-w-none -translate-x-1/2 select-none" style={{ filter: 'contrast(1.05)', WebkitMaskImage: 'linear-gradient(to bottom,#000 80%,transparent)', maskImage: 'linear-gradient(to bottom,#000 80%,transparent)' }} draggable={false} />
            <div className="absolute inset-0 bg-gradient-to-t from-[#04124a]/80 via-transparent to-transparent" />
            <span className="ab-chip glass absolute left-[6%] top-[18%] rounded-full px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.2em]">Student</span>
            <span className="ab-chip glass absolute right-[6%] top-[42%] rounded-full px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.2em]">Creator</span>
            <span className="ab-chip glass absolute bottom-[14%] left-[8%] rounded-full px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.2em]">Developer</span>
            <p className="absolute bottom-5 right-6 font-display text-[0.65rem] uppercase tracking-[0.28em] text-white/80">Still learning. Still building.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
