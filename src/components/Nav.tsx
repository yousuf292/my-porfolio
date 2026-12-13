import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { site } from '../data/site'
import { Mark } from './Mark'
import { scrollToId, sceneState, lockScroll, unlockScroll } from '../lib/scroll'
import { setSound } from '../lib/audio'

export function Nav({ visible }: { visible: boolean }) {
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const [sound, setSoundOn] = useState(false)
  const bar = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let raf = 0
    let last = false
    const tick = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, sceneState.y / max) : 0})`
      const isSolid = sceneState.y > 40
      if (isSolid !== last) {
        last = isSolid
        setSolid(isSolid)
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-section]')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive((e.target as HTMLElement).dataset.section!)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [visible])

  useEffect(() => {
    if (open) lockScroll()
    else unlockScroll()
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    setTimeout(() => scrollToId(id), open ? 350 : 0)
  }

  return (
    <>
      <a href="#about" className="skip-link" onClick={(e) => { e.preventDefault(); go('about') }}>Skip to content</a>
      <header
        className={`fixed inset-x-0 top-0 z-[100] transition-[transform,background,backdrop-filter] duration-700 ease-[var(--ease-out-expo)] ${visible ? 'translate-y-0' : '-translate-y-full'} ${solid && !open ? 'bg-ink/55 backdrop-blur-xl' : ''}`}
      >
        <div ref={bar} className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-blue to-cyan" style={{ transform: 'scaleX(0)' }} />
        <div className="mx-auto flex w-[min(1500px,100%-2.5rem)] items-center justify-between py-4 md:w-[min(1500px,100%-6rem)]">
          <a href="#" onClick={(e) => { e.preventDefault(); go('hero') }} data-cursor="hover" className="flex items-center gap-3" aria-label="YOUSUF VISION — back to top">
            <Mark size={34} />
            <span className="display hidden text-[0.95rem] tracking-[0.14em] sm:block" style={{ lineHeight: 1 }}>YOUSUF VISION</span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {site.nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} data-cursor="hover" onClick={(e) => { e.preventDefault(); go(n.id) }} aria-current={active === n.id ? 'true' : undefined}
                className={`group relative rounded-full px-4 py-2 font-display text-[0.72rem] font-medium uppercase tracking-[0.2em] transition-colors ${active === n.id ? 'text-fg' : 'text-mute hover:text-fg'}`}>
                {n.label}
                <span className={`absolute inset-x-4 bottom-1 h-px origin-left bg-cyan transition-transform duration-500 ease-[var(--ease-out-expo)] ${active === n.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button type="button" data-cursor="hover" aria-pressed={sound} aria-label={`Ambient sound ${sound ? 'on' : 'off'}`} onClick={async () => setSoundOn(await setSound(!sound))}
              className="flex h-10 items-center gap-2 rounded-full border border-white/15 px-3 text-mute transition-colors hover:border-white/40 hover:text-fg">
              <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
                {[0, 1, 2, 3].map((b) => <i key={b} className="w-[2px] bg-current" style={{ height: sound ? undefined : 3, animation: sound ? `eq 1s ${b * 0.15}s ease-in-out infinite alternate` : undefined, minHeight: 3 }} />)}
              </span>
              <span className="hidden font-display text-[0.65rem] uppercase tracking-[0.2em] sm:block">{sound ? 'On' : 'Off'}</span>
            </button>
            <button type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}
              className="grid size-10 place-items-center rounded-full border border-white/15 lg:hidden">
              <span className="relative block h-3 w-5">
                <i className={`absolute left-0 top-0 h-px w-5 bg-fg transition-transform duration-300 ${open ? 'translate-y-[6px] rotate-45' : ''}`} />
                <i className={`absolute bottom-0 left-0 h-px w-5 bg-fg transition-transform duration-300 ${open ? '-translate-y-[5px] -rotate-45' : ''}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <m.div id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-[99] flex flex-col justify-center bg-ink px-8 lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}>
            <ul className="grid gap-1">
              {site.nav.map((n, i) => (
                <m.li key={n.id} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25 + i * 0.06, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
                  <a href={`#${n.id}`} onClick={(e) => { e.preventDefault(); go(n.id) }} className="display flex items-baseline gap-4 py-2 text-[clamp(2.4rem,11vw,4.5rem)]">
                    <span className="font-display text-xs tracking-widest text-cyan">0{i + 1}</span>{n.label}
                  </a>
                </m.li>
              ))}
            </ul>
            <p className="eyebrow mt-10">{site.tagline}</p>
          </m.div>
        )}
      </AnimatePresence>
    </>
  )
}
