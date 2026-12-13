/**
 * Tiny synthesized soundscape (no audio files): a soft evolving pad plus a rising swell.
 * Off by default; only starts from a user gesture (browser autoplay policy).
 */
let ctx: AudioContext | null = null
let master: GainNode | null = null
let on = false
let nodes: OscillatorNode[] = []

function ensure() {
  if (ctx) return ctx
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
  if (!AC) return null
  ctx = new AC()
  master = ctx.createGain()
  master.gain.value = 0
  const lp = ctx.createBiquadFilter()
  lp.type = 'lowpass'
  lp.frequency.value = 900
  lp.Q.value = 0.6
  master.connect(lp).connect(ctx.destination)
  const lfo = ctx.createOscillator()
  const lfoGain = ctx.createGain()
  lfo.frequency.value = 0.07
  lfoGain.gain.value = 320
  lfo.connect(lfoGain).connect(lp.frequency)
  lfo.start()
  nodes.push(lfo)
  // A minor-ish open voicing
  ;[55, 82.41, 110, 164.81, 220.5].forEach((f, i) => {
    const o = ctx!.createOscillator()
    const g = ctx!.createGain()
    o.type = i % 2 ? 'sine' : 'triangle'
    o.frequency.value = f
    o.detune.value = (i - 2) * 4
    g.gain.value = 0.16 / (1 + i * 0.5)
    o.connect(g).connect(master!)
    o.start()
    nodes.push(o)
  })
  return ctx
}

export function isSoundOn() {
  return on
}

export async function setSound(enable: boolean) {
  const c = ensure()
  if (!c || !master) return false
  if (enable && c.state === 'suspended') await c.resume()
  const t = c.currentTime
  master.gain.cancelScheduledValues(t)
  master.gain.setValueAtTime(master.gain.value, t)
  master.gain.linearRampToValueAtTime(enable ? 0.22 : 0, t + (enable ? 2.5 : 0.8))
  on = enable
  return on
}

/** Short rising whoosh used when the intro opens. */
export function swell() {
  if (!on || !ctx || !master) return
  const t = ctx.currentTime
  const o = ctx.createOscillator()
  const g = ctx.createGain()
  const f = ctx.createBiquadFilter()
  o.type = 'sawtooth'
  o.frequency.setValueAtTime(70, t)
  o.frequency.exponentialRampToValueAtTime(520, t + 1.1)
  f.type = 'lowpass'
  f.frequency.setValueAtTime(200, t)
  f.frequency.exponentialRampToValueAtTime(3200, t + 1.1)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(0.18, t + 0.7)
  g.gain.exponentialRampToValueAtTime(0.0001, t + 1.5)
  o.connect(f).connect(g).connect(ctx.destination)
  o.start(t)
  o.stop(t + 1.6)
}
