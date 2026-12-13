import { useRef, useState } from 'react'
import { SplitHeading, Reveal } from '../components/Reveal'
import { projects } from '../data/content'
import type { Project } from '../data/types'
import { openProject } from '../lib/route'
import { useFinePointer, useReducedMotion } from '../lib/env'

function Cover({ p, hover }: { p: Project; hover: boolean }) {
  const c = p.cover
  if (c.type === 'wordmark') {
    return (
      <div className="absolute inset-0 grid place-items-center overflow-hidden" style={{ background: `radial-gradient(80% 80% at 30% 20%, ${p.accent}55, #0b1018 65%)` }}>
        <span className="display text-[clamp(3rem,9vw,8rem)] tracking-[-0.06em] normal-case">{c.text}</span>
        <span className="absolute bottom-5 left-6 eyebrow">More soon</span>
      </div>
    )
  }
  if (c.type === 'image') {
    return <img src={c.src} alt="" width={c.w} height={c.h} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.07]" />
  }
  return (
    <>
      <img src={c.poster} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.07]" />
      {hover && <video src={c.src} poster={c.poster} muted loop playsInline autoPlay preload="auto" aria-hidden="true" className="absolute inset-0 size-full object-cover transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.07]" />}
    </>
  )
}

function Card({ p, i }: { p: Project; i: number }) {
  const ref = useRef<HTMLButtonElement>(null)
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const [hover, setHover] = useState(false)
  const wide = i === 0

  const move = (e: React.PointerEvent) => {
    if (!fine || reduced) return
    const el = ref.current!
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(1100px) rotateY(${x * 7}deg) rotateX(${-y * 6}deg) translateZ(0)`
    el.style.setProperty('--gx', `${(x + 0.5) * 100}%`)
    el.style.setProperty('--gy', `${(y + 0.5) * 100}%`)
  }
  const leave = () => {
    setHover(false)
    if (ref.current) ref.current.style.transform = ''
  }

  return (
    <Reveal className={`${wide ? 'md:col-span-2' : ''} ${i % 2 === 0 || wide ? '' : 'md:mt-24'}`} delay={0.05}>
      <button
        ref={ref}
        type="button"
        onClick={() => openProject(p.id)}
        onPointerEnter={() => setHover(true)}
        onPointerMove={move}
        onPointerLeave={leave}
        onFocus={() => setHover(true)}
        onBlur={leave}
        data-cursor="View"
        aria-label={`View project: ${p.title} — ${p.category}`}
        className="group block w-full text-left transition-transform duration-500 ease-out will-change-transform"
        style={{ ['--gx' as string]: '50%', ['--gy' as string]: '50%' }}
      >
        <div className={`relative overflow-hidden rounded-[26px] border border-line bg-ink-2 ${wide ? 'aspect-[16/8.2]' : 'aspect-[4/3.3]'}`}>
          <Cover p={p} hover={hover} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />
          <div className="pointer-events-none absolute inset-0 opacity-0 mix-blend-soft-light transition-opacity duration-500 group-hover:opacity-100" style={{ background: 'radial-gradient(circle at var(--gx) var(--gy), rgba(255,255,255,.55), transparent 45%)' }} />
          <span className="absolute left-5 top-5 rounded-full bg-ink/70 px-4 py-2 font-display text-[0.65rem] uppercase tracking-[0.22em] backdrop-blur-md">{p.kind}</span>
          <span className="absolute right-5 top-5 font-display text-xs tracking-[0.3em] text-white/80">{String(i + 1).padStart(2, '0')}</span>
          <span aria-hidden="true" className="absolute bottom-5 right-5 grid size-12 place-items-center rounded-full bg-fg text-ink transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45 group-hover:scale-110">↗</span>
        </div>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-2" style={{ transform: 'translateZ(30px)' }}>
          <div>
            <h3 className="display text-[clamp(1.8rem,3.6vw,3.2rem)]">{p.title}</h3>
            <p className="mt-2 text-sm text-mute">{p.category}</p>
          </div>
          <p className="max-w-sm text-[0.95rem] leading-relaxed text-fg/75">{p.summary}</p>
        </div>
      </button>
    </Reveal>
  )
}

export function Work() {
  return (
    <section id="work" data-section="work" aria-labelledby="work-h" className="relative py-[16vh]">
      <div className="pointer-events-none absolute inset-0 -z-0 bg-gradient-to-b from-transparent via-ink/70 to-transparent" />
      <div className="container-x relative">
        <p className="eyebrow mb-8 flex items-center gap-4"><span className="h-px w-10 bg-cyan" />03 — Selected work</p>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SplitHeading id="work-h" lines={['NOT JUST IDEAS.', 'REAL PROJECTS.']} className="display text-[clamp(2.8rem,8vw,8.4rem)]" />
          <Reveal className="max-w-sm text-mute"><p>I enjoy taking an idea, exploring how it works and turning it into something people can actually use. Open any project for the full story.</p></Reveal>
        </div>
        <div className="mt-16 grid gap-x-10 gap-y-16 md:grid-cols-2 md:mt-24 md:gap-y-12">
          {projects.map((p, i) => <Card key={p.id} p={p} i={i} />)}
        </div>
        <Reveal className="mt-20 grid gap-4 border-t border-line pt-8 md:grid-cols-[14rem_1fr]">
          <p className="eyebrow">Also in progress</p>
          <p className="max-w-2xl text-xl text-fg/80">Creative experiments, web apps, digital products and content.</p>
        </Reveal>
      </div>
    </section>
  )
}
