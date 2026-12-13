import { useRef, type ReactNode, type MouseEvent } from 'react'
import { gsap } from '../lib/scroll'

type Props = {
  children: ReactNode
  href?: string
  onClick?: (e: MouseEvent) => void
  variant?: 'solid' | 'ghost'
  cursor?: string
  className?: string
  type?: 'button' | 'submit'
  disabled?: boolean
  ariaLabel?: string
  external?: boolean
  strength?: number
}

/** Magnetic pill button with a rolling label. Falls back to a normal button on touch. */
export function Button({ children, href, onClick, variant = 'solid', cursor, className = '', type = 'button', disabled, ariaLabel, external, strength = 0.35 }: Props) {
  const ref = useRef<HTMLElement>(null)
  const fine = typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

  const move = (e: React.PointerEvent) => {
    if (!fine || disabled) return
    const el = ref.current!
    const r = el.getBoundingClientRect()
    const x = (e.clientX - (r.left + r.width / 2)) * strength
    const y = (e.clientY - (r.top + r.height / 2)) * strength
    gsap.to(el, { x, y, duration: 0.5, ease: 'power3.out' })
  }
  const leave = () => gsap.to(ref.current, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1,0.4)' })

  const base =
    'group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full px-7 py-4 font-display text-[0.8rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 will-change-transform disabled:opacity-60 disabled:pointer-events-none'
  const look =
    variant === 'solid'
      ? 'bg-fg text-ink hover:bg-blue hover:text-white'
      : 'border border-white/25 text-fg hover:border-white/70 hover:bg-white/5'
  const label = (
    <span className="relative block h-[1.2em] overflow-hidden leading-[1.2em]">
      <span className="block transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-full group-focus-visible:-translate-y-full">{children}</span>
      <span aria-hidden="true" className="absolute left-0 top-full block transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-full group-focus-visible:-translate-y-full">{children}</span>
    </span>
  )
  const common = {
    ref: ref as never,
    className: `${base} ${look} ${className}`,
    onPointerMove: move,
    onPointerLeave: leave,
    'data-cursor': cursor ?? 'hover',
    'aria-label': ariaLabel,
  }
  if (href) {
    return (
      <a {...common} href={href} onClick={onClick} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {label}
      </a>
    )
  }
  return (
    <button {...common} type={type} onClick={onClick} disabled={disabled}>
      {label}
    </button>
  )
}
