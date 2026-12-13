import { useCallback, useEffect, useRef, useState } from 'react'

type Props = {
  src: string
  poster: string
  title: string
  w?: number
  h?: number
  silent?: boolean
  preload?: 'none' | 'metadata'
  className?: string
  /** pause when scrolled/unmounted etc. */
  onPlayChange?: (playing: boolean) => void
  fit?: 'contain' | 'cover'
}

const fmt = (s: number) => {
  if (!isFinite(s)) return '0:00'
  const m = Math.floor(s / 60)
  return `${m}:${String(Math.floor(s % 60)).padStart(2, '0')}`
}

const I = {
  play: <path d="M8 5v14l11-7z" fill="currentColor" />,
  pause: <path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" />,
  vol: <path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4.5 4.5 0 00-2.5-4v8a4.5 4.5 0 002.5-4z" fill="currentColor" />,
  mute: <path d="M4 9v6h4l5 4V5L8 9H4zm12 .6L17.4 11 19 9.4 20.6 11 19 12.6 20.6 14.2 19 15.8 17.4 14.2 15.8 15.8 14.2 14.2 15.8 12.6 14.2 11z" fill="currentColor" />,
  full: <path d="M5 5h5v2H7v3H5V5zm9 0h5v5h-2V7h-3V5zM5 14h2v3h3v2H5v-5zm12 0h2v5h-5v-2h3v-3z" fill="currentColor" />,
}
const Icon = ({ d }: { d: keyof typeof I }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">{I[d]}</svg>
)

/** Accessible custom player: no autoplay, sound is user-initiated, scrub + fullscreen + keyboard. */
export function VideoPlayer({ src, poster, title, w = 16, h = 9, silent, preload = 'none', className = '', onPlayChange, fit = 'contain' }: Props) {
  const wrap = useRef<HTMLDivElement>(null)
  const vid = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [started, setStarted] = useState(false)
  const [muted, setMuted] = useState(false)
  const [time, setTime] = useState(0)
  const [dur, setDur] = useState(0)
  const [buffered, setBuffered] = useState(0)
  const [loading, setLoading] = useState(false)
  const [failed, setFailed] = useState(false)
  const [ui, setUi] = useState(true)
  const hideT = useRef<number>(0)

  const poke = useCallback(() => {
    setUi(true)
    window.clearTimeout(hideT.current)
    hideT.current = window.setTimeout(() => setUi(false), 2600)
  }, [])

  useEffect(() => () => window.clearTimeout(hideT.current), [])

  // new source → reset
  useEffect(() => {
    setPlaying(false); setStarted(false); setTime(0); setDur(0); setBuffered(0); setFailed(false); setLoading(false); setUi(true)
  }, [src])

  const toggle = useCallback(() => {
    const v = vid.current
    if (!v) return
    if (v.paused) {
      setLoading(true)
      v.play().then(() => setStarted(true)).catch(() => setLoading(false))
    } else v.pause()
  }, [])

  const toggleMute = () => {
    const v = vid.current
    if (!v || silent) return
    v.muted = !v.muted
    setMuted(v.muted)
  }

  const fullscreen = () => {
    const el = wrap.current as (HTMLDivElement & { webkitRequestFullscreen?: () => void }) | null
    const v = vid.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null
    if (!el || !v) return
    if (document.fullscreenElement) void document.exitFullscreen()
    else if (el.requestFullscreen) void el.requestFullscreen()
    else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen()
    else v.webkitEnterFullscreen?.()
  }

  const seek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = vid.current
    if (!v || !dur) return
    v.currentTime = (Number(e.target.value) / 1000) * dur
    setTime(v.currentTime)
  }

  const onKey = (e: React.KeyboardEvent) => {
    const v = vid.current
    if (!v) return
    if (e.target instanceof HTMLInputElement) return
    if (e.key === ' ' || e.key === 'k') { e.preventDefault(); toggle() }
    else if (e.key === 'm') toggleMute()
    else if (e.key === 'f') fullscreen()
    else if (e.key === 'ArrowRight') v.currentTime = Math.min(v.duration || 0, v.currentTime + 5)
    else if (e.key === 'ArrowLeft') v.currentTime = Math.max(0, v.currentTime - 5)
    poke()
  }

  const progress = dur ? (time / dur) * 100 : 0
  return (
    <div
      ref={wrap}
      tabIndex={0}
      role="group"
      aria-label={`${title} — video player`}
      onKeyDown={onKey}
      onPointerMove={poke}
      onPointerLeave={() => playing && setUi(false)}
      className={`group/player relative isolate overflow-hidden rounded-2xl bg-black ${className}`}
      style={{ aspectRatio: `${w} / ${h}` }}
    >
      <video
        ref={vid}
        src={src}
        poster={poster}
        playsInline
        preload={preload}
        className={`absolute inset-0 h-full w-full ${fit === 'cover' ? 'object-cover' : 'object-contain'}`}
        onClick={toggle}
        data-cursor={playing ? 'Pause' : 'Play'}
        onPlay={() => { setPlaying(true); onPlayChange?.(true); poke() }}
        onPause={() => { setPlaying(false); onPlayChange?.(false); setUi(true) }}
        onWaiting={() => setLoading(true)}
        onPlaying={() => setLoading(false)}
        onCanPlay={() => setLoading(false)}
        onLoadedMetadata={(e) => setDur(e.currentTarget.duration)}
        onTimeUpdate={(e) => {
          const v = e.currentTarget
          setTime(v.currentTime)
          if (v.buffered.length) setBuffered((v.buffered.end(v.buffered.length - 1) / (v.duration || 1)) * 100)
        }}
        onEnded={() => { setPlaying(false); setUi(true) }}
        onError={() => { setFailed(true); setLoading(false) }}
      />

      {!started && !failed && (
        <button type="button" onClick={toggle} data-cursor="Play" aria-label={`Play ${title}`} className="absolute inset-0 grid place-items-center bg-gradient-to-t from-black/55 via-transparent to-black/20">
          <span className="grid size-20 place-items-center rounded-full bg-fg text-ink transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/player:scale-110 md:size-24">
            <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
          </span>
        </button>
      )}

      {loading && started && <div className="pointer-events-none absolute inset-0 grid place-items-center"><span className="size-10 animate-spin rounded-full border-2 border-white/25 border-t-cyan" /></div>}
      {failed && <div role="alert" className="absolute inset-0 grid place-items-center bg-black/70 p-6 text-center text-sm text-mute">This video couldn't be loaded. Please try again later.</div>}

      <div
        className={`absolute inset-x-0 bottom-0 flex flex-col gap-2 bg-gradient-to-t from-black/80 to-transparent px-4 pb-3 pt-10 transition-opacity duration-300 md:px-5 ${started && ui ? 'opacity-100' : 'pointer-events-none opacity-0 focus-within:pointer-events-auto focus-within:opacity-100'}`}
      >
        <div className="relative h-5">
          <div className="absolute left-0 right-0 top-1/2 h-[3px] -translate-y-1/2 rounded bg-white/20">
            <div className="absolute inset-y-0 left-0 rounded bg-white/25" style={{ width: `${buffered}%` }} />
            <div className="absolute inset-y-0 left-0 rounded bg-gradient-to-r from-blue to-cyan" style={{ width: `${progress}%` }} />
            <div className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fg shadow" style={{ left: `${progress}%` }} />
          </div>
          <input
            type="range" min={0} max={1000} step={1}
            value={dur ? Math.round((time / dur) * 1000) : 0}
            onChange={seek}
            aria-label="Seek"
            aria-valuetext={`${fmt(time)} of ${fmt(dur)}`}
            data-cursor="Seek"
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </div>
        <div className="flex items-center gap-1 text-fg">
          <button type="button" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'} className="grid size-9 place-items-center rounded-full hover:bg-white/10"><Icon d={playing ? 'pause' : 'play'} /></button>
          <button type="button" onClick={toggleMute} disabled={silent} aria-label={silent ? 'This video has no sound' : muted ? 'Unmute' : 'Mute'} title={silent ? 'No audio track' : undefined} className="grid size-9 place-items-center rounded-full hover:bg-white/10 disabled:opacity-35"><Icon d={muted || silent ? 'mute' : 'vol'} /></button>
          <span className="ml-2 font-display text-xs tabular-nums tracking-wider text-mute">{fmt(time)} / {fmt(dur)}</span>
          <button type="button" onClick={fullscreen} aria-label="Toggle fullscreen" className="ml-auto grid size-9 place-items-center rounded-full hover:bg-white/10"><Icon d="full" /></button>
        </div>
      </div>
    </div>
  )
}
