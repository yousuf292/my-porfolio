import { useEffect, useRef, type ReactNode } from 'react'
import { m } from 'framer-motion'
import { lockScroll, unlockScroll } from '../lib/scroll'

type Props = { children: ReactNode; onClose: () => void; label: string; variant?: 'sheet' | 'lightbox' }

/** Accessible modal: focus trap, Esc to close, scroll lock, returns focus. */
export function Overlay({ children, onClose, label, variant = 'sheet' }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    lockScroll()
    document.documentElement.style.overflow = 'hidden'
    if (ref.current) ref.current.scrollTop = 0
    const first = ref.current?.querySelector<HTMLElement>('[data-autofocus]') ?? ref.current
    first?.focus({ preventScroll: true })
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.stopPropagation(); onClose() }
      if (e.key !== 'Tab' || !ref.current) return
      const f = Array.from(ref.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])')).filter((el) => el.offsetParent !== null)
      if (!f.length) return
      const a = f[0], b = f[f.length - 1]
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); b.focus() }
      else if (!e.shiftKey && document.activeElement === b) { e.preventDefault(); a.focus() }
    }
    window.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('keydown', key)
      document.documentElement.style.overflow = ''
      unlockScroll()
      prev?.focus?.({ preventScroll: true })
    }
  }, [onClose])

  const sheet = variant === 'sheet'
  return (
    <m.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      tabIndex={-1}
      data-lenis-prevent
      className={`fixed inset-0 z-[120] outline-none ${sheet ? 'overflow-y-auto overscroll-contain bg-ink' : 'grid place-items-center bg-black/90 p-4 backdrop-blur-md'}`}
      initial={sheet ? { clipPath: 'inset(100% 0% 0% 0%)' } : { opacity: 0 }}
      animate={sheet ? { clipPath: 'inset(0% 0% 0% 0%)' } : { opacity: 1 }}
      exit={sheet ? { clipPath: 'inset(100% 0% 0% 0%)' } : { opacity: 0 }}
      transition={{ duration: sheet ? 0.85 : 0.35, ease: [0.76, 0, 0.24, 1] }}
      onClick={sheet ? undefined : onClose}
    >
      {children}
    </m.div>
  )
}
