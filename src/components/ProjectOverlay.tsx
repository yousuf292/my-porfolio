import { projects } from '../data/content'
import { Overlay } from './Overlay'
import { VideoPlayer } from './VideoPlayer'
import { closeProject, switchProject } from '../lib/route'

export function ProjectOverlay({ id }: { id: string }) {
  const i = projects.findIndex((p) => p.id === id)
  const p = projects[i]
  if (!p) return null
  const next = projects[(i + 1) % projects.length]
  const prev = projects[(i - 1 + projects.length) % projects.length]

  return (
    <Overlay onClose={closeProject} label={`${p.title} — project details`}>
      <article className="relative min-h-full pb-24" style={{ ['--accent' as string]: p.accent }}>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[70vh]" style={{ background: `radial-gradient(70% 60% at 70% 0%, color-mix(in srgb, ${p.accent} 30%, transparent), transparent 70%)` }} />
        <header className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-gradient-to-b from-ink via-ink/80 to-transparent px-5 py-5 md:px-12">
          <span className="eyebrow">{String(i + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')} — {p.kind}</span>
          <button type="button" data-autofocus data-cursor="Close" onClick={closeProject} className="eyebrow flex items-center gap-3 rounded-full border border-white/20 px-5 py-3 text-fg transition-colors hover:bg-fg hover:text-ink">
            Close <span aria-hidden="true">✕</span>
          </button>
        </header>

        <div className="container-x relative pt-8 md:pt-16">
          <p className="eyebrow mb-5 text-cyan">{p.category}</p>
          <h2 className="display max-w-[16ch] text-[clamp(3rem,10vw,9rem)]">{p.title}</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-[1.4fr_1fr] md:gap-20">
            <p className="max-w-[60ch] text-lg leading-relaxed text-fg/85 md:text-xl">{p.description}</p>
            <div>
              <p className="eyebrow mb-4">Highlights</p>
              <ul className="flex flex-wrap gap-2">
                {p.highlights.map((h) => (
                  <li key={h} className="rounded-full border border-white/15 px-4 py-2 text-sm text-fg/90">{h}</li>
                ))}
              </ul>
              {(p.year || p.tech?.length) && (
                <dl className="mt-8 grid gap-3 text-sm">
                  {p.year && <div className="flex justify-between border-t border-line pt-3"><dt className="text-mute">Year</dt><dd>{p.year}</dd></div>}
                  {p.tech?.length ? <div className="flex justify-between gap-6 border-t border-line pt-3"><dt className="text-mute">Built with</dt><dd className="text-right">{p.tech.join(' · ')}</dd></div> : null}
                </dl>
              )}
            </div>
          </div>

          <div className="mt-16 grid gap-8 md:mt-24">
            {p.media.length === 0 && (
              <div className="grid min-h-[40vh] place-items-center rounded-3xl border border-dashed border-white/15 p-10 text-center">
                <div>
                  <p className="display text-[clamp(2.5rem,8vw,6rem)] outline-text">{p.title}</p>
                  <p className="mt-6 text-mute">Project media will appear here as it ships.</p>
                </div>
              </div>
            )}
            {p.media.map((m) =>
              m.type === 'video' ? (
                <figure key={m.src} className={m.h && m.w && m.h > m.w ? 'mx-auto w-full max-w-[min(420px,100%)]' : ''}>
                  <VideoPlayer src={m.src} poster={m.poster} title={m.caption} w={m.w ?? 16} h={m.h ?? 9} silent={m.silent} />
                  <figcaption className="eyebrow mt-3">{m.caption}</figcaption>
                </figure>
              ) : (
                <figure key={m.src} className="overflow-hidden rounded-2xl border border-line">
                  <img src={m.src} alt={m.caption} width={m.w} height={m.h} loading="lazy" decoding="async" className="w-full" />
                  <figcaption className="eyebrow bg-ink-2 px-5 py-3">{m.caption}</figcaption>
                </figure>
              ),
            )}
          </div>

          <nav aria-label="More projects" className="mt-24 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
            {[{ p: prev, d: 'Previous' }, { p: next, d: 'Next' }].map(({ p: q, d }) => (
              <button key={d} type="button" data-cursor={d} onClick={() => switchProject(q.id)} className={`bg-ink p-8 text-left transition-colors hover:bg-ink-2 md:p-12 ${d === 'Next' ? 'md:text-right' : ''}`}>
                <span className="eyebrow">{d} project</span>
                <span className="display mt-4 block text-[clamp(1.6rem,4vw,3rem)]">{q.title}</span>
              </button>
            ))}
          </nav>
        </div>
      </article>
    </Overlay>
  )
}
