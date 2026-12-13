import { site } from '../data/site'
import { scrollToId } from '../lib/scroll'
import { Mark } from './Mark'

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink/80 pt-24 backdrop-blur-sm" data-section="footer">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-10">
          <div>
            <Mark size={52} />
            <p className="display mt-6 text-[clamp(1.6rem,3vw,2.4rem)]">{site.name}</p>
            <p className="eyebrow mt-3 text-cyan">{site.tagline}</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-14 gap-y-3 font-display text-sm uppercase tracking-[0.18em] text-mute">
            {[...site.nav, { id: 'behind', label: 'Behind the scenes' }].map((n) => (
              <a key={n.id} href={`#${n.id}`} data-cursor="hover" onClick={(e) => { e.preventDefault(); scrollToId(n.id) }} className="transition-colors hover:text-fg">{n.label}</a>
            ))}
          </nav>
          <div className="flex flex-col items-start gap-4 md:items-end">
            {site.socials.map((s) => <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" data-cursor="hover" className="font-display text-sm uppercase tracking-[0.18em] text-mute hover:text-fg">{s.label} ↗</a>)}
            <button type="button" data-cursor="Top" onClick={() => scrollToId('hero')} className="eyebrow group flex items-center gap-3 rounded-full border border-white/20 px-5 py-3 text-fg transition-colors hover:bg-fg hover:text-ink">
              Back to top <span aria-hidden="true" className="transition-transform duration-500 group-hover:-translate-y-1">↑</span>
            </button>
          </div>
        </div>
        <p aria-hidden="true" className="display outline-text mt-20 select-none whitespace-nowrap text-center text-[clamp(3rem,14.6vw,15rem)] leading-[0.8]">YOUSUF VISION</p>
        <div className="flex flex-wrap items-center justify-between gap-3 py-8 text-xs text-mute">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>{site.handle} · Student · Creator · Developer</p>
        </div>
      </div>
    </footer>
  )
}
