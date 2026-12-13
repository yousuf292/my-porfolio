import type { CSSProperties } from 'react'

const d = (s: number) => ({ ['--d' as string]: `${s}s` }) as CSSProperties

/** Six bespoke, code-drawn "scenes" — one per discipline. Colour comes from the parent's `color`. */
export function WebVisual() {
  return (
    <svg viewBox="0 0 400 400" fill="none" className="size-full" aria-hidden="true">
      <rect x="48" y="70" width="304" height="260" rx="16" stroke="currentColor" strokeOpacity=".7" strokeWidth="1.5" fill="#08090d" fillOpacity=".55" />
      <path d="M48 106h304" stroke="currentColor" strokeOpacity=".4" />
      {[0, 1, 2].map((i) => <circle key={i} cx={68 + i * 16} cy="88" r="4" fill="currentColor" fillOpacity={0.9 - i * 0.25} />)}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} className="v-type" style={d(i * 0.45)} x={72 + (i % 2) * 18} y={128 + i * 18} width={[150, 190, 110, 170, 90, 140][i]} height="7" rx="3.5" fill="currentColor" fillOpacity={i % 3 === 0 ? 0.9 : 0.45} />
      ))}
      <rect className="v-block" style={d(0.2)} x="270" y="128" width="62" height="62" rx="10" fill="currentColor" fillOpacity=".25" stroke="currentColor" strokeOpacity=".7" />
      <rect className="v-block" style={d(0.9)} x="270" y="204" width="62" height="28" rx="8" fill="currentColor" fillOpacity=".5" />
      <rect className="v-block" style={d(1.4)} x="72" y="252" width="260" height="52" rx="10" stroke="currentColor" strokeOpacity=".5" strokeDasharray="5 6" />
      <rect className="v-caret" x="220" y="126" width="3" height="12" fill="#fff" />
      <path className="v-cursor" d="M300 250l-4 22 6-6 5 12 5-3-5-11 8-1z" fill="#fff" />
    </svg>
  )
}

export function VideoVisual() {
  return (
    <svg viewBox="0 0 400 400" fill="none" className="size-full" aria-hidden="true">
      <rect x="110" y="46" width="180" height="102" rx="10" stroke="currentColor" strokeOpacity=".7" strokeWidth="1.5" fill="currentColor" fillOpacity=".08" />
      <path d="M188 78l30 19-30 19z" fill="currentColor" />
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <rect x="40" y={178 + r * 44} width="320" height="34" rx="6" fill="#fff" fillOpacity=".04" />
          {[[0, 80], [92, 60], [164, 110], [284, 56]].map(([x, w], i) => (
            <rect key={i} className="v-clip" style={d((r * 4 + i) * 0.12)} x={44 + x + (r === 1 ? 24 : 0) * (i % 2)} y={182 + r * 44} width={Math.max(30, w - (r === 2 ? 20 : 0))} height="26" rx="5" fill="currentColor" fillOpacity={0.3 + ((i + r) % 3) * 0.2} />
          ))}
        </g>
      ))}
      <g className="v-playhead"><path d="M0 164v152" stroke="#fff" strokeWidth="2" /><path d="M-7 156h14l-7 12z" fill="#fff" /></g>
      {Array.from({ length: 28 }).map((_, i) => (
        <rect key={i} className="v-wave" style={d(i * 0.05)} x={48 + i * 11.4} y="338" width="5" height="26" rx="2.5" fill="currentColor" fillOpacity=".7" />
      ))}
    </svg>
  )
}

export function GraphicVisual() {
  return (
    <svg viewBox="0 0 400 400" fill="none" className="size-full" aria-hidden="true">
      <circle className="v-float" style={d(0)} cx="150" cy="170" r="82" fill="currentColor" fillOpacity=".35" />
      <rect className="v-spin" x="170" y="130" width="130" height="130" rx="18" fill="#fff" fillOpacity=".12" stroke="#fff" strokeOpacity=".6" />
      <path className="v-float" style={d(0.8)} d="M120 300l70-120 70 120z" fill="#06b6d4" fillOpacity=".4" />
      <path className="v-draw" d="M40 330C120 230 160 330 230 250S330 190 362 90" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" pathLength={1} />
      {[[40, 330], [230, 250], [362, 90]].map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 5} y={y - 5} width="10" height="10" fill="#08090d" stroke="#fff" />
        </g>
      ))}
      <path d="M230 250l34-28M230 250l-34 28" stroke="#fff" strokeOpacity=".5" />
      <circle cx="264" cy="222" r="4" fill="#fff" /><circle cx="196" cy="278" r="4" fill="#fff" />
      <g className="v-pulse" style={d(0.3)}><rect x="164" y="124" width="142" height="142" stroke="#06b6d4" strokeDasharray="4 5" /></g>
      {['#2563eb', '#06b6d4', '#7c6cff', '#f5f7fa'].map((c, i) => <circle key={c} cx={60 + i * 26} cy="62" r="10" fill={c} />)}
    </svg>
  )
}

export function MarketingVisual() {
  return (
    <svg viewBox="0 0 400 400" fill="none" className="size-full" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => <circle key={i} className="v-ring" style={d(i * 0.8)} cx="200" cy="150" r="30" stroke="currentColor" strokeWidth="1.5" />)}
      <circle cx="200" cy="150" r="9" fill="currentColor" />
      {[[90, 70], [310, 90], [70, 190], [330, 200], [250, 36]].map(([x, y], i) => <circle key={i} className="v-ping" style={d(i * 0.5)} cx={x} cy={y} r="5" fill="#fff" />)}
      {[48, 92, 136, 180, 224, 268].map((h, i) => (
        <rect key={i} className="v-bar" style={d(i * 0.14)} x={64 + i * 50} y={360 - h} width="30" height={h} rx="6" fill="currentColor" fillOpacity={0.25 + i * 0.12} />
      ))}
      <path className="v-draw" d="M70 330L120 298 170 306 220 262 270 238 330 190" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" pathLength={1} />
      <path d="M312 188l20 2-6 19" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function AIVisual() {
  const L = [[[70, 110], [70, 200], [70, 290]], [[170, 70], [170, 150], [170, 250], [170, 330]], [[270, 110], [270, 200], [270, 290]]]
  const lines: [number[], number[]][] = []
  L[0].forEach((a) => L[1].forEach((b) => lines.push([a, b])))
  L[1].forEach((a) => L[2].forEach((b) => lines.push([a, b])))
  return (
    <svg viewBox="0 0 400 400" fill="none" className="size-full" aria-hidden="true">
      {lines.map(([a, b], i) => <line key={i} className="v-dash" style={d((i % 7) * 0.2)} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="currentColor" strokeOpacity=".55" strokeDasharray="3 7" />)}
      {L.flat().map(([x, y], i) => <circle key={i} className="v-node" style={d((i % 5) * 0.25)} cx={x} cy={y} r="9" fill="#08090d" stroke="currentColor" strokeWidth="2" />)}
      <path className="v-spark" d="M350 200c-4 26-14 36-40 40 26 4 36 14 40 40 4-26 14-36 40-40-26-4-36-14-40-40z" transform="translate(-34 -40)" fill="#fff" />
      <path className="v-spark" style={d(0.7)} d="M338 70c-2 12-6 16-18 18 12 2 16 6 18 18 2-12 6-16 18-18-12-2-16-6-18-18z" fill="currentColor" />
    </svg>
  )
}

export function VentureVisual() {
  return (
    <svg viewBox="0 0 400 400" fill="none" className="size-full" aria-hidden="true">
      <g className="v-pulse" transform="translate(200 78)">
        <circle r="26" stroke="#fff" strokeWidth="2" fill="currentColor" fillOpacity=".12" />
        <path d="M-8 30h16M-5 38h10" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
        {Array.from({ length: 8 }).map((_, i) => <path key={i} d="M0 -38v-10" stroke="#fff" strokeOpacity=".7" strokeWidth="2.5" strokeLinecap="round" transform={`rotate(${i * 45})`} />)}
      </g>
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} className="v-drop" style={d(i * 0.55)} x={70 + i * 62} y={330 - (i + 1) * 40} width="62" height={(i + 1) * 40} rx="8" fill="currentColor" fillOpacity={0.15 + i * 0.16} stroke="currentColor" strokeOpacity=".7" />
      ))}
      <path className="v-flag" d="M318 168V132l36 12-36 12" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="currentColor" fillOpacity=".5" />
      <path d="M40 332h320" stroke="#fff" strokeOpacity=".5" />
    </svg>
  )
}

export const visuals = { web: WebVisual, video: VideoVisual, graphic: GraphicVisual, marketing: MarketingVisual, ai: AIVisual, venture: VentureVisual } as const
