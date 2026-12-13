import { useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { SplitHeading, Reveal } from '../components/Reveal'
import { disciplines } from '../data/content'
import { visuals } from './visuals'
import { useReducedMotion } from '../lib/env'

const bg: Record<string, string> = {
  web: 'linear-gradient(rgb(255 255 255 / .06) 1px, transparent 1px) 0 0 / 36px 36px, linear-gradient(90deg, rgb(255 255 255 / .06) 1px, transparent 1px) 0 0 / 36px 36px',
  video: 'repeating-linear-gradient(0deg, rgb(255 255 255 / .05) 0 1px, transparent 1px 4px)',
  graphic: 'radial-gradient(rgb(255 255 255 / .16) 1.2px, transparent 1.4px) 0 0 / 22px 22px',
  marketing: 'repeating-radial-gradient(circle at 50% 38%, rgb(255 255 255 / .07) 0 1px, transparent 1px 46px)',
  ai: 'radial-gradient(rgb(255 255 255 / .14) 1px, transparent 1.3px) 0 0 / 30px 30px',
  venture: 'repeating-linear-gradient(45deg, rgb(255 255 255 / .05) 0 1px, transparent 1px 14px), repeating-linear-gradient(-45deg, rgb(255 255 255 / .05) 0 1px, transparent 1px 14px)',
}

export function Universe() {
  const [active, setActive] = useState(0)
  const reduced = useReducedMotion()
  const stage = useRef<HTMLDivElement>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const cur = disciplines[active]
  const Vis = visuals[cur.id as keyof typeof visuals]

  const onKey = (e: KeyboardEvent) => {
    const n = disciplines.length
    let next = active
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (active + 1) % n
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (active - 1 + n) % n
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = n - 1
    else return
    e.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  const tilt = (e: React.PointerEvent) => {
    const el = stage.current
    if (!el || reduced) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--px', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3))
    el.style.setProperty('--py', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3))
  }

  return (
    <section id="universe" data-section="universe" aria-labelledby="universe-h" className="relative py-[16vh]">
      <div className="container-x">
        <p className="eyebrow mb-8 flex items-center gap-4"><span className="h-px w-10 bg-cyan" />02 — Skills</p>
        <SplitHeading id="universe-h" lines={['MY CREATIVE', 'UNIVERSE.']} className="display text-[clamp(3.2rem,9.5vw,10rem)]" />
        <Reveal className="mt-8 max-w-xl text-lg text-mute"><p>Six disciplines, one habit: turn an idea into something real. Pick one.</p></Reveal>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          {/* stage */}
          <div className="order-1 lg:order-2 lg:sticky lg:top-[14vh] lg:self-start">
            <div
              ref={stage}
              onPointerMove={tilt}
              onPointerLeave={() => { stage.current?.style.setProperty('--px', '0'); stage.current?.style.setProperty('--py', '0') }}
              role="tabpanel"
              id="universe-panel"
              aria-labelledby={`tab-${cur.id}`}
              className="relative aspect-[1/1.02] w-full overflow-hidden rounded-[28px] border border-line bg-ink-2"
              style={{ ['--px' as string]: 0, ['--py' as string]: 0, color: cur.accent, perspective: '1000px' }}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <m.div key={cur.id} className="absolute inset-0" initial={{ opacity: 0, scale: 1.06, filter: 'blur(10px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} exit={{ opacity: 0, scale: 0.96, filter: 'blur(8px)' }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
                  <div className="absolute inset-0" style={{ background: `radial-gradient(70% 60% at 50% 40%, color-mix(in srgb, ${cur.accent} 32%, transparent), transparent 75%)` }} />
                  <div className="absolute inset-0 opacity-80" style={{ background: bg[cur.id] }} />
                  <span aria-hidden="true" className="display outline-text absolute -left-2 bottom-2 whitespace-nowrap text-[clamp(5rem,15vw,12rem)] opacity-30" style={{ WebkitTextStrokeColor: cur.accent, transform: 'translate3d(calc(var(--px) * 18px), calc(var(--py) * 10px), 0)' }}>{cur.short}</span>
                  <div className="absolute inset-[9%]" style={{ transform: 'translate3d(calc(var(--px) * -14px), calc(var(--py) * -10px), 0) rotateY(calc(var(--px) * 6deg)) rotateX(calc(var(--py) * -5deg))' }}>
                    <Vis />
                  </div>
                  {cur.evidence && (
                    <figure className="absolute bottom-4 right-4 w-[40%] overflow-hidden rounded-xl border border-white/15 bg-ink shadow-2xl shadow-black/60 md:bottom-6 md:right-6" style={{ transform: 'translate3d(calc(var(--px) * -26px), calc(var(--py) * -18px), 60px) rotateY(calc(var(--px) * -10deg)) rotateX(calc(var(--py) * 8deg))' }}>
                      {cur.evidence.kind === 'video' ? (
                        <video src={cur.evidence.src} poster={cur.evidence.poster} muted loop playsInline autoPlay preload="none" className="aspect-[4/3] w-full object-cover" aria-label={cur.evidence.label} />
                      ) : (
                        <img src={cur.evidence.src} alt={cur.evidence.label} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover object-top" />
                      )}
                      <figcaption className="bg-ink px-3 py-2 text-[0.62rem] uppercase leading-tight tracking-[0.16em] text-mute">{cur.evidence.label}</figcaption>
                    </figure>
                  )}
                </m.div>
              </AnimatePresence>
              <span className="absolute left-5 top-5 z-10 font-display text-xs tracking-[0.3em] text-fg/80">{cur.index} / 06</span>
            </div>
          </div>

          {/* list */}
          <div role="tablist" aria-orientation="vertical" aria-label="Disciplines" className="order-2 lg:order-1" onKeyDown={onKey}>
            {disciplines.map((d, i) => {
              const on = i === active
              return (
                <button
                  key={d.id}
                  ref={(el) => { tabs.current[i] = el }}
                  role="tab"
                  id={`tab-${d.id}`}
                  aria-selected={on}
                  aria-controls="universe-panel"
                  tabIndex={on ? 0 : -1}
                  data-cursor="hover"
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className="group relative block w-full border-t border-line py-6 text-left last:border-b md:py-8"
                >
                  <span className="absolute inset-y-0 left-0 w-full origin-left scale-x-0 bg-gradient-to-r from-white/[0.05] to-transparent transition-transform duration-700 ease-[var(--ease-out-expo)] data-[on=true]:scale-x-100" data-on={on} />
                  <span className="relative flex items-baseline gap-5 md:gap-8">
                    <span className="font-display text-xs tracking-[0.3em] transition-colors" style={{ color: on ? d.accent : 'var(--color-mute)' }}>{d.index}</span>
                    <span className={`display text-[clamp(1.9rem,4.6vw,4rem)] transition-all duration-500 ease-[var(--ease-out-expo)] ${on ? 'translate-x-2 text-fg' : 'text-fg/45 group-hover:text-fg/80'}`}>{d.title}</span>
                  </span>
                  <span className={`relative grid transition-[grid-template-rows,opacity] duration-700 ease-[var(--ease-out-expo)] ${on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                    <span className="overflow-hidden">
                      <span className="block max-w-md pl-12 pt-4 text-base leading-relaxed text-mute md:pl-[4.6rem]">{d.blurb}</span>
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
