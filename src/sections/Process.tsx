import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { ScrollTrigger, lenis } from '../lib/scroll'
import { processSteps } from '../data/content'
import { SplitHeading } from '../components/Reveal'

const forms = [
  'A cloud of loose points — the idea, in motion.',
  'Lines connect: the wireframe takes shape.',
  'Surfaces and light arrive — the look is chosen.',
  'Facets lock in: a solid, working structure.',
  'Smoothed, tested and polished.',
]

export function Process() {
  const root = useRef<HTMLElement>(null)
  const fill = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(0)

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: root.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        const p = self.progress
        if (fill.current) fill.current.style.transform = `scaleX(${p})`
        setStep(Math.min(processSteps.length - 1, Math.floor(p * processSteps.length)))
      },
    })
    return () => st.kill()
  }, [])

  const jump = (k: number) => {
    const el = root.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const y = top + ((k + 0.5) / processSteps.length) * (el.offsetHeight - window.innerHeight)
    if (lenis) lenis.scrollTo(y, { duration: 1.4 })
    else window.scrollTo(0, y)
  }

  const s = processSteps[step]
  return (
    <section ref={root} id="process" data-section="process" aria-labelledby="process-h" className="relative h-[480vh] md:h-[520vh]">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-between overflow-hidden py-24 md:py-28">
        <div className="container-x">
          <p className="eyebrow mb-5 flex items-center gap-4"><span className="h-px w-10 bg-cyan" />05 — Creative process</p>
          <SplitHeading id="process-h" lines={['FROM IDEA', 'TO REALITY.']} className="display text-[clamp(2.4rem,6.5vw,6.4rem)]" />
        </div>

        <div className="container-x">
          <div className="max-w-[34rem]" aria-live="polite">
            <AnimatePresence mode="wait">
              <m.div key={s.n} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}>
                <p className="font-display text-[clamp(5rem,16vw,12rem)] font-bold leading-[0.8] tracking-[-0.06em] outline-text">{s.n}</p>
                <h3 className="display mt-3 text-[clamp(2.6rem,6.5vw,5.6rem)]">{s.title}</h3>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-fg/85">{s.text}</p>
                <p className="mt-6 flex items-center gap-3 text-sm text-cyan"><span className="size-1.5 rounded-full bg-cyan" />{forms[step]}</p>
              </m.div>
            </AnimatePresence>
          </div>

          <div className="mt-10">
            <div className="relative h-px w-full bg-white/15">
              <div ref={fill} className="absolute inset-0 origin-left bg-gradient-to-r from-blue to-cyan" style={{ transform: 'scaleX(0)' }} />
            </div>
            <ol className="mt-3 grid grid-cols-5">
              {processSteps.map((p, k) => (
                <li key={p.n}>
                  <button type="button" data-cursor="hover" onClick={() => jump(k)} aria-current={k === step ? 'step' : undefined} className={`block w-full text-left font-display text-[0.62rem] uppercase tracking-[0.18em] transition-colors md:text-xs ${k <= step ? 'text-fg' : 'text-mute'}`}>
                    <span className="mr-2 hidden md:inline">{p.n}</span>{p.title}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

