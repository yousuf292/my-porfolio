export type Pose = { x: number; y: number; z: number; s: number; stage: number; spin: number; op: number; rx: number }

/** Where the sculpture lives at the *centre* of each section; poses are blended between neighbours as you scroll. */
export const POSES: Record<string, Pose> = {
  hero:     { x: 1.6,  y: 0.15, z: -1.6, s: 1.6,  stage: 2.6, spin: 0.10, op: 0.8,  rx: 0.2 },
  about:    { x: -3.7, y: -0.1, z: -2.0, s: 1.0,  stage: 1.3, spin: 0.14, op: 0.5, rx: 0.4 },
  universe: { x: 3.9,  y: 0.2,  z: -3.0, s: 0.95, stage: 3.0, spin: 0.12, op: 0.7,  rx: 0.1 },
  work:     { x: 0.0,  y: 0.0,  z: -9.0, s: 0.9,  stage: 3.6, spin: 0.06, op: 0.28, rx: 0.3 },
  showreel: { x: -4.4, y: 0.4,  z: -8.0, s: 0.8,  stage: 1.8, spin: 0.08, op: 0.22, rx: 0.2 },
  process:  { x: 3.1,  y: 0.0,  z: 0.0,  s: 1.55, stage: 2.0, spin: 0.16, op: 1.0,  rx: 0.3 },
  journey:  { x: 4.4,  y: 0.0,  z: -4.0, s: 0.9,  stage: 3.4, spin: 0.08, op: 0.5,  rx: 0.5 },
  behind:   { x: -4.5, y: 0.6,  z: -5.0, s: 0.85, stage: 2.2, spin: 0.08, op: 0.4,  rx: 0.2 },
  contact:  { x: 0.0,  y: 0.1,  z: -3.2, s: 1.9,  stage: 4.0, spin: 0.05, op: 0.8,  rx: 0.0 },
}
