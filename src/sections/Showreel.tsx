import { useState } from 'react'
import { SplitHeading, Reveal } from '../components/Reveal'
import { VideoPlayer } from '../components/VideoPlayer'
import { reel } from '../data/content'
import { useFinePointer } from '../lib/env'

export function Showreel() {
  const [i, setI] = useState(0)
  const [hover, setHover] = useState<string | null>(null)
  const fine = useFinePointer()
  const cur = reel[i]
  const portrait = cur.h > cur.w
  const square = cur.h === cur.w
  const stageH = portrait ? 'h-[min(80svh,calc((100vw-2.5rem)*16/9))]' : square ? 'h-[min(74svh,calc(100vw-2.5rem))]' : 'aspect-video'

  return (
    <section id="showreel" data-section="showreel" aria-labelledby="reel-h" className="relative py-[16vh]">
      <div className="container-x">
        <p className="eyebrow mb-8 flex items-center gap-4"><span className="h-px w-10 bg-cyan" />04 — Showreel</p>
        <SplitHeading id="reel-h" lines={['A DIFFERENT WAY', 'TO SEE THINGS.']} className="display text-[clamp(2.8rem,8.4vw,8.8rem)]" />

        <Reveal className="mt-14">
          <div className="relative overflow-hidden rounded-[28px] border border-line bg-black">
            {/* blurred poster fills the letterbox */}
            <img key={cur.id} src={cur.poster} alt="" aria-hidden="true" className="absolute inset-0 size-full scale-125 object-cover opacity-50 blur-3xl" />
            <div className={`relative z-10 flex w-full items-center justify-center ${stageH}`}>
              <VideoPlayer key={cur.id} src={cur.src} poster={cur.poster} title={cur.title} w={cur.w} h={cur.h} silent={cur.silent} preload="metadata" className="h-full max-w-full rounded-none" />
            </div>
          </div>
          <div className="mt-5 flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="display text-[clamp(1.4rem,3vw,2.4rem)]" aria-live="polite">{cur.title}</h3>
            <p className="eyebrow">{cur.tag}{cur.silent ? ' · silent' : ''}</p>
          </div>
        </Reveal>

        <div className="mt-14">
          <p className="eyebrow mb-5">Editing gallery — {reel.length} films</p>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {reel.map((r, k) => (
              <li key={r.id}>
                <button
                  type="button"
                  onClick={() => { setI(k); document.getElementById('reel-h')?.scrollIntoView({ block: 'start', behavior: 'smooth' }) }}
                  onPointerEnter={() => fine && setHover(r.id)}
                  onPointerLeave={() => setHover(null)}
                  data-cursor="Play"
                  aria-current={k === i}
                  aria-label={`Play ${r.title}`}
                  className={`group relative block w-full overflow-hidden rounded-2xl border text-left transition-colors ${k === i ? 'border-cyan' : 'border-line hover:border-white/40'}`}
                >
                  <div className="relative aspect-[4/5] bg-ink-2">
                    <img src={r.poster} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.08]" />
                    {hover === r.id && <video src={r.preview} muted loop playsInline autoPlay aria-hidden="true" className="absolute inset-0 size-full object-cover" />}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent" />
                    <span className="absolute left-3 top-3 font-display text-[0.65rem] tracking-[0.25em]">{String(k + 1).padStart(2, '0')}</span>
                    {k === i && <span className="absolute right-3 top-3 rounded-full bg-cyan px-2 py-1 font-display text-[0.55rem] font-bold uppercase tracking-widest text-ink">Now</span>}
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <p className="font-display text-sm font-semibold leading-tight">{r.title}</p>
                      <p className="mt-1 text-[0.7rem] uppercase tracking-[0.16em] text-mute">{r.tag}</p>
                    </div>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
