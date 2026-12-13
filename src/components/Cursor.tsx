import { useEffect, useRef } from 'react'
import { useFinePointer } from '../lib/env'

/**
 * Desktop-only cursor: lagging ring + instant dot. Labels come from `data-cursor="Label"`.
 * Special values: "hover" (grow), "drag", "play", "view".
 */
export function Cursor() {
  const fine = useFinePointer()
  const ring = useRef<HTMLDivElement>(null)
  const dot = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!fine) return
    document.documentElement.classList.add('has-cursor')
    const pos = { x: -100, y: -100, rx: -100, ry: -100 }
    let raf = 0
    let visible = false
    const r = ring.current!
    const d = dot.current!
    const l = label.current!

    const move = (e: PointerEvent) => {
      pos.x = e.clientX
      pos.y = e.clientY
      if (!visible) {
        visible = true
        pos.rx = e.clientX
        pos.ry = e.clientY
        r.style.opacity = d.style.opacity = '1'
      }
    }
    const setState = (target: EventTarget | null) => {
      const el = (target as HTMLElement | null)?.closest?.('[data-cursor], a, button, input, textarea, select, [role="button"]') as HTMLElement | null
      let state = ''
      let text = ''
      if (el) {
        const v = el.dataset.cursor
        if (v && v !== 'hover') {
          state = 'label'
          text = v
        } else state = 'hover'
        if (el.matches('input, textarea, select')) {
          state = 'text'
        }
      }
      r.dataset.state = state
      l.textContent = text
    }
    const over = (e: PointerEvent) => setState(e.target)
    const down = () => (r.dataset.down = '1')
    const up = () => delete r.dataset.down
    const leave = () => {
      visible = false
      r.style.opacity = d.style.opacity = '0'
    }
    const tick = () => {
      pos.rx += (pos.x - pos.rx) * 0.16
      pos.ry += (pos.y - pos.ry) * 0.16
      r.style.transform = `translate3d(${pos.rx}px,${pos.ry}px,0)`
      d.style.transform = `translate3d(${pos.x}px,${pos.y}px,0)`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerover', over, { passive: true })
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [fine])

  if (!fine) return null
  return (
    <div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[300]">
      <div ref={ring} className="cursor-ring" style={{ opacity: 0 }}>
        <div className="cursor-ring-inner">
          <span ref={label} className="cursor-label" />
        </div>
      </div>
      <div ref={dot} className="cursor-dot" style={{ opacity: 0 }} />
    </div>
  )
}
