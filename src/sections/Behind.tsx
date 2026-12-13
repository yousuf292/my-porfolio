import { useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { SplitHeading, Reveal } from '../components/Reveal'
import { behindScenes } from '../data/content'
import { Overlay } from '../components/Overlay'
import { VideoPlayer } from '../components/VideoPlayer'
import { useFinePointer } from '../lib/env'

type Item = (typeof behindScenes)[number]

export function Behind() {
  const strip = useRef<HTMLUListElement>(null)
  const fine = useFinePointer()
  const drag = useRef({ down: false, x: 0, left: 0, moved: false })
  const [open, setOpen] = useState<Item | null>(null)

  const down = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    const el = strip.current!
    drag.current = { down: true, x: e.clientX, left: el.scrollLeft, moved: false }
  }
  const move = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d.down) return
    const dx = e.clientX - d.x
    if (Math.abs(dx) > 5) d.moved = true
    strip.current!.scrollLeft = d.left - dx
  }
  const up = () => { drag.current.down = false }
  const by = (dir: number) => strip.current?.scrollBy({ left: dir * Math.min(window.innerWidth * 0.7, 700), behavior: 'smooth' })

  return (
    <section id="behind" data-section="behind" aria-labelledby="behind-h" className="relative overflow-hidden py-[16vh]">
      <div className="container-x">
        <p className="eyebrow mb-8 flex items-center gap-4"><span className="h-px w-10 bg-cyan" />07 — Behind the scenes</p>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SplitHeading id="behind-h" lines={['THE WORK', 'BEHIND THE WORK.']} className="display text-[clamp(2.6rem,7.4vw,7.6rem)]" />
          <div className="flex gap-3" aria-label="Gallery controls">
            <button type="button" data-cursor="hover" onClick={() => by(-1)} aria-label="Scroll gallery left" className="grid size-14 place-items-center rounded-full border border-white/20 transition-colors hover:bg-fg hover:text-ink">←</button>
            <button type="button" data-cursor="hover" onClick={() => by(1)} aria-label="Scroll gallery right" className="grid size-14 place-items-center rounded-full border border-white/20 transition-colors hover:bg-fg hover:text-ink">→</button>
          </div>
        </div>
        <Reveal className="mt-6 max-w-xl text-mute"><p>Design experiments, development screens and edits in progress — the things that usually stay off the final cut.</p></Reveal>
      </div>

      <ul
        ref={strip}
        data-cursor={fine ? 'Drag' : undefined}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerLeave={up}
        tabIndex={0}
        aria-label="Behind the scenes gallery"
        className="hide-scrollbar mt-14 flex cursor-grab snap-x gap-5 overflow-x-auto px-5 pb-4 md:gap-7 md:px-12 active:cursor-grabbing"
        style={{ scrollbarWidth: 'none' }}
      >
        {behindScenes.map((b, i) => {
          const h = 'h-[46svh] md:h-[54svh]'
          return (
            <li key={b.id} className={`${i % 2 ? 'mt-10 md:mt-16' : ''} shrink-0 snap-center`}>
              <button
                type="button"
                data-cursor="View"
                onClick={() => { if (!drag.current.moved) setOpen(b) }}
                className={`group relative block overflow-hidden rounded-2xl border border-line ${h}`}
                style={{ aspectRatio: `${b.w} / ${b.h}` }}
                aria-label={`Open: ${b.label}`}
              >
                {b.type === 'video' ? (
                  <video src={b.src} poster={b.poster} muted loop playsInline autoPlay preload="none" aria-hidden="true" className="size-full object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]" />
                ) : (
                  <img src={b.src} alt="" width={b.w} height={b.h} loading="lazy" decoding="async" draggable={false} className="size-full select-none object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]" />
                )}
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-4 pt-12 text-left font-display text-[0.68rem] uppercase tracking-[0.2em]">{b.label}</span>
              </button>
            </li>
          )
        })}
        <li className="grid shrink-0 snap-center place-items-center px-10">
          <div className="max-w-[16rem]">
            <p className="display text-3xl">I'll be documenting:</p>
            <ul className="mt-5 grid gap-2 text-mute">{['What I create.', 'What I learn.', 'What I build.', 'The challenges I face.', 'The lessons I discover.'].map((t) => <li key={t} className="border-b border-line pb-2">{t}</li>)}</ul>
          </div>
        </li>
      </ul>

      <AnimatePresence>
        {open && (
          <Overlay variant="lightbox" label={open.label} onClose={() => setOpen(null)}>
            <div className="relative w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
              <button type="button" data-autofocus onClick={() => setOpen(null)} className="eyebrow absolute -top-12 right-0 rounded-full border border-white/25 px-4 py-2 text-fg">Close ✕</button>
              {open.type === 'video' ? (
                <div className="mx-auto" style={{ maxWidth: open.h > open.w ? 'min(420px, 100%)' : '100%' }}>
                  <VideoPlayer src={open.src} poster={open.poster} title={open.label} w={open.w} h={open.h} silent />
                </div>
              ) : (
                <img src={open.src} alt={open.label} className="mx-auto max-h-[82svh] w-auto max-w-full rounded-xl" />
              )}
              <p className="eyebrow mt-4 text-center">{open.label}</p>
            </div>
          </Overlay>
        )}
      </AnimatePresence>
    </section>
  )
}
