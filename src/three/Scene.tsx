import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { sceneState } from '../lib/scroll'
import { POSES, type Pose } from './poses'
import { dustFrag, dustVert, pointsFrag, pointsVert, solidFrag, solidVert, wireFrag, wireVert } from './shaders'

const sstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
const lerp = THREE.MathUtils.lerp
const damp = THREE.MathUtils.damp

type Q = 'low' | 'mid' | 'high'
const CFG = {
  low: { detail: 12, pts: 1400, dust: 500, dpr: 1.25, rings: false },
  mid: { detail: 20, pts: 2600, dust: 1100, dpr: 1.5, rings: true },
  high: { detail: 28, pts: 3800, dust: 1800, dpr: 1.75, rings: true },
}

function fibonacci(n: number) {
  const pos = new Float32Array(n * 3)
  const rnd = new Float32Array(n)
  const g = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const t = g * i
    pos.set([Math.cos(t) * r, y, Math.sin(t) * r], i * 3)
    rnd[i] = Math.random()
  }
  return { pos, rnd }
}

function Content({ quality, reduced }: { quality: Q; reduced: boolean }) {
  const cfg = CFG[quality]
  const group = useRef<THREE.Group>(null)
  const ringA = useRef<THREE.Mesh>(null)
  const ringB = useRef<THREE.Mesh>(null)
  const cur = useRef<Pose>({ ...POSES.hero })
  const mouse = useRef(new THREE.Vector3(0, 0, 1))

  const U = useMemo(
    () => ({
      uTime: { value: 0 },
      uAmp: { value: 0.3 },
      uMouse: { value: new THREE.Vector3(0, 0, 1) },
      uLight: { value: new THREE.Vector3(1.5, 1.5, 2) },
      uFlat: { value: 0 },
      uOp: { value: 1 },
      uSolidW: { value: 0 },
      uWireW: { value: 0 },
      uPointsW: { value: 1 },
      uScatter: { value: 0 },
      uPR: { value: Math.min(window.devicePixelRatio, cfg.dpr) },
      uVel: { value: 0 },
      uScroll: { value: 0 },
    }),
    [cfg.dpr],
  )

  const solid = useMemo(() => new THREE.ShaderMaterial({ uniforms: U, vertexShader: solidVert, fragmentShader: solidFrag, transparent: true, depthWrite: false, toneMapped: false }), [U])
  const wire = useMemo(() => new THREE.ShaderMaterial({ uniforms: U, vertexShader: wireVert, fragmentShader: wireFrag, transparent: true, depthWrite: false, wireframe: true, toneMapped: false }), [U])
  const pts = useMemo(() => new THREE.ShaderMaterial({ uniforms: U, vertexShader: pointsVert, fragmentShader: pointsFrag, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }), [U])
  const dustMat = useMemo(() => {
    const m = new THREE.ShaderMaterial({ uniforms: U, vertexShader: dustVert.replace('p.y = mod(p.y + uTime', 'p.y = mod(p.y + uScroll + uTime').replace('uniform float uTime;', 'uniform float uTime; uniform float uScroll;'), fragmentShader: dustFrag, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })
    return m
  }, [U])

  const geo = useMemo(() => {
    const solidG = new THREE.IcosahedronGeometry(1, cfg.detail)
    const wireG = new THREE.IcosahedronGeometry(1, 3)
    const f = fibonacci(cfg.pts)
    const pointsG = new THREE.BufferGeometry()
    pointsG.setAttribute('position', new THREE.BufferAttribute(f.pos, 3))
    pointsG.setAttribute('aRand', new THREE.BufferAttribute(f.rnd, 1))
    const d = new Float32Array(cfg.dust * 3)
    const dr = new Float32Array(cfg.dust)
    for (let i = 0; i < cfg.dust; i++) {
      d.set([(Math.random() - 0.5) * 34, (Math.random() - 0.5) * 24, -Math.random() * 26 + 4], i * 3)
      dr[i] = Math.random()
    }
    const dustG = new THREE.BufferGeometry()
    dustG.setAttribute('position', new THREE.BufferAttribute(d, 3))
    dustG.setAttribute('aRand', new THREE.BufferAttribute(dr, 1))
    return { solidG, wireG, pointsG, dustG }
  }, [cfg.detail, cfg.pts, cfg.dust])

  useEffect(
    () => () => {
      Object.values(geo).forEach((g) => g.dispose())
      ;[solid, wire, pts, dustMat].forEach((m) => m.dispose())
    },
    [geo, solid, wire, pts, dustMat],
  )

  useFrame((state, rawDt) => {
    const dt = Math.min(rawDt, 0.05)
    const S = sceneState
    const aspect = state.size.width / state.size.height
    U.uTime.value += dt * (reduced ? 0.08 : 1)

    // ---- target pose from scroll ----
    const yc = S.y + S.vh * 0.5
    const list = S.sections.filter((s) => POSES[s.id]).map((s) => ({ ...s, c: s.top + s.height / 2, pose: POSES[s.id] }))
    let a: Pose = POSES.hero
    let b: Pose = POSES.hero
    let t = 0
    if (list.length) {
      if (yc <= list[0].c) a = b = list[0].pose
      else if (yc >= list[list.length - 1].c) a = b = list[list.length - 1].pose
      else {
        const i = list.findIndex((s, k) => yc >= s.c && yc < list[k + 1].c)
        a = list[i].pose
        b = list[i + 1].pose
        t = sstep(0, 1, (yc - list[i].c) / (list[i + 1].c - list[i].c))
      }
    }
    const tg: Pose = {
      x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), z: lerp(a.z, b.z, t), s: lerp(a.s, b.s, t),
      stage: lerp(a.stage, b.stage, t), spin: lerp(a.spin, b.spin, t), op: lerp(a.op, b.op, t), rx: lerp(a.rx, b.rx, t),
    }
    const proc = S.sections.find((s) => s.id === 'process')
    if (proc) {
      const raw = (S.y - proc.top) / Math.max(1, proc.height - S.vh)
      const w = sstep(-0.12, 0.04, raw) * (1 - sstep(0.96, 1.12, raw))
      S.progress.process = Math.min(1, Math.max(0, raw))
      tg.stage = lerp(tg.stage, S.progress.process * 4, w)
    }
    // narrow screens: centre the form behind content and keep it subtle
    if (aspect < 0.95) {
      tg.x *= 0.15
      tg.s *= 0.78
      tg.op *= 0.6
    } else if (aspect < 1.4) tg.x *= 0.7

    const c = cur.current
    const k = reduced ? 8 : 2.6
    c.x = damp(c.x, tg.x, k, dt); c.y = damp(c.y, tg.y, k, dt); c.z = damp(c.z, tg.z, k, dt)
    c.s = damp(c.s, tg.s, k, dt); c.stage = damp(c.stage, tg.stage, 2.4, dt); c.op = damp(c.op, tg.op, 3, dt)
    c.spin = damp(c.spin, tg.spin, 2, dt); c.rx = damp(c.rx, tg.rx, 2, dt)

    const g = group.current!
    g.position.set(c.x, c.y, c.z)
    g.scale.setScalar(c.s)
    if (!reduced) g.rotation.y += dt * c.spin
    g.rotation.x = c.rx + (reduced ? 0 : S.pointer.y * 0.12)

    // ---- uniforms ----
    const st = c.stage
    U.uSolidW.value = sstep(1.7, 3.0, st)
    U.uWireW.value = sstep(0.35, 1.2, st) * (1 - sstep(2.6, 3.5, st)) * 0.85 + 0.07
    U.uPointsW.value = Math.max(1 - sstep(0.5, 1.8, st), 0.2)
    U.uFlat.value = 1 - sstep(2.8, 3.9, st)
    U.uScatter.value = (1 - sstep(0, 1.3, st)) * 0.9
    U.uAmp.value = lerp(0.5, 0.11, Math.min(1, st / 4))
    U.uOp.value = c.op

    mouse.current.lerp(new THREE.Vector3(S.pointer.x * 1.2, -S.pointer.y * 1.2, 1), 0.06)
    U.uMouse.value.copy(mouse.current)
    U.uLight.value.set(S.pointer.x * 2.4 + 0.8, -S.pointer.y * 2 + 1.4, 2.2)
    U.uVel.value = damp(U.uVel.value, S.velocity, 6, dt)
    U.uScroll.value = S.y * 0.0021

    // rings
    const rOp = c.op * 0.5 * sstep(1.0, 2.4, st)
    ;[ringA.current, ringB.current].forEach((r, i) => {
      if (!r) return
      r.rotation.z += dt * (i ? -0.12 : 0.09)
      ;(r.material as THREE.MeshBasicMaterial).opacity = rOp * (i ? 0.7 : 1)
    })

    // camera
    const cam = state.camera
    cam.position.x = damp(cam.position.x, reduced ? 0 : S.pointer.x * 0.45, 2.4, dt)
    cam.position.y = damp(cam.position.y, reduced ? 0 : -S.pointer.y * 0.25, 2.4, dt)
    cam.position.z = damp(cam.position.z, 8 - Math.min(Math.abs(S.velocity) * 0.035, 0.9), 3, dt)
    cam.lookAt(0, 0, 0)
  })

  return (
    <>
      <points geometry={geo.dustG} material={dustMat} frustumCulled={false} />
      <group ref={group}>
        <mesh geometry={geo.solidG} material={solid} frustumCulled={false} renderOrder={1} />
        <mesh geometry={geo.wireG} material={wire} frustumCulled={false} renderOrder={2} />
        <points geometry={geo.pointsG} material={pts} frustumCulled={false} renderOrder={3} />
        {cfg.rings && (
          <>
            <mesh ref={ringA} rotation={[1.15, 0.2, 0]}>
              <torusGeometry args={[2.55, 0.0035, 6, 200]} />
              <meshBasicMaterial color="#5b8bff" transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} />
            </mesh>
            <mesh ref={ringB} rotation={[0.5, 0.9, 0]}>
              <torusGeometry args={[3.1, 0.003, 6, 220]} />
              <meshBasicMaterial color="#06b6d4" transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} />
            </mesh>
          </>
        )}
      </group>
    </>
  )
}

export default function Scene({ quality, reduced, paused }: { quality: Q; reduced: boolean; paused: boolean }) {
  return (
    <Canvas
      dpr={[1, CFG[quality].dpr]}
      camera={{ position: [0, 0, 8], fov: 40, near: 0.1, far: 60 }}
      gl={{ alpha: true, antialias: quality !== 'low', powerPreference: 'high-performance', stencil: false }}
      frameloop={paused ? 'never' : 'always'}
      style={{ pointerEvents: 'none' }}
      aria-hidden="true"
    >
      <Content quality={quality} reduced={reduced} />
    </Canvas>
  )
}
