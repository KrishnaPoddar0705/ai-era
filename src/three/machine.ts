import * as THREE from 'three'
import { PartBuilder } from './PartBuilder'
import type { PartId } from '../data/types'

export interface BuiltPart {
  group: THREE.Group
  materials: THREE.MeshToonMaterial[]
  edgeMaterials: THREE.LineBasicMaterial[]
}

function finalize(b: PartBuilder): BuiltPart {
  return { group: b.group, materials: b.materials, edgeMaterials: b.edgeMaterials }
}

// ---- individual part builders (geometry at HOME coordinates) ----

function buildGpuDie(): BuiltPart {
  const b = new PartBuilder('gpuDie')
  // main logic die
  b.add(new THREE.BoxGeometry(1.5, 0.28, 1.5), 'bright', [0, -0.1, 0], undefined, true)
  // die grid detail (compute tiles)
  for (let ix = -1; ix <= 1; ix++)
    for (let iz = -1; iz <= 1; iz++)
      b.add(new THREE.BoxGeometry(0.4, 0.06, 0.4), 'dark', [ix * 0.46, 0.06, iz * 0.46])
  // center marker
  b.add(new THREE.BoxGeometry(0.16, 0.1, 0.16), 'accent', [0, 0.1, 0])
  return finalize(b)
}

function buildHbm(): BuiltPart {
  const b = new PartBuilder('hbm')
  // four HBM stacks flanking the die
  const spots: [number, number][] = [
    [-1.05, 0.6],
    [1.05, 0.6],
    [-1.05, -0.6],
    [1.05, -0.6],
  ]
  for (const [x, z] of spots) {
    // stacked layers
    for (let s = 0; s < 6; s++)
      b.add(new THREE.BoxGeometry(0.7, 0.05, 0.85), s % 2 ? 'dark' : 'body', [x, -0.16 + s * 0.06, z])
    b.add(new THREE.BoxGeometry(0.72, 0.04, 0.87), 'inner', [x, -0.2, z], undefined, true)
  }
  return finalize(b)
}

function buildInterposer(): BuiltPart {
  const b = new PartBuilder('interposer')
  b.add(new THREE.BoxGeometry(2.9, 0.12, 2.4), 'accent', [0, -0.34, 0], undefined, true)
  // routing hatch
  for (let i = -3; i <= 3; i++)
    b.add(new THREE.BoxGeometry(2.7, 0.02, 0.03), 'dark', [0, -0.27, i * 0.32])
  return finalize(b)
}

function buildSubstrate(): BuiltPart {
  const b = new PartBuilder('substrate')
  b.add(new THREE.BoxGeometry(3.5, 0.22, 3.0), 'dark', [0, -0.62, 0], undefined, true)
  b.boltCircle(1.5, 12, -0.5, 0.05, 'inner')
  // ball grid underside hint
  for (let ix = -3; ix <= 3; ix++)
    for (let iz = -2; iz <= 2; iz++)
      b.add(new THREE.CylinderGeometry(0.04, 0.04, 0.06, 6), 'inner', [ix * 0.42, -0.74, iz * 0.5])
  return finalize(b)
}

function buildColdplate(): BuiltPart {
  const b = new PartBuilder('coldplate')
  b.add(new THREE.BoxGeometry(2.3, 0.18, 2.3), 'body', [0, 0.5, 0], undefined, true)
  // heatsink fins
  for (let i = -6; i <= 6; i++)
    b.add(new THREE.BoxGeometry(0.06, 0.5, 2.1), 'bright', [i * 0.17, 0.82, 0])
  // inlet/outlet pipes
  b.add(new THREE.CylinderGeometry(0.11, 0.11, 0.7, 12), 'accent', [-0.8, 1.2, 1.0], [Math.PI / 2, 0, 0])
  b.add(new THREE.CylinderGeometry(0.11, 0.11, 0.7, 12), 'accent', [0.8, 1.2, 1.0], [Math.PI / 2, 0, 0])
  return finalize(b)
}

function buildNvlink(): BuiltPart {
  const b = new PartBuilder('nvlink')
  // two bridge combs front & back of die
  for (const z of [1.15, -1.15]) {
    b.add(new THREE.BoxGeometry(2.4, 0.1, 0.22), 'accent', [0, -0.05, z], undefined, true)
    for (let i = -5; i <= 5; i++)
      b.add(new THREE.BoxGeometry(0.06, 0.16, 0.06), 'gold', [i * 0.2, 0.05, z])
  }
  return finalize(b)
}

function buildCpu(): BuiltPart {
  const b = new PartBuilder('cpu')
  b.add(new THREE.BoxGeometry(1.3, 0.3, 1.3), 'body', [0, -0.2, 0], undefined, true)
  b.add(new THREE.BoxGeometry(1.0, 0.12, 1.0), 'bright', [0, 0, 0])
  b.boltCircle(0.75, 8, -0.05, 0.04, 'inner')
  b.add(new THREE.BoxGeometry(0.3, 0.08, 0.3), 'accent', [0, 0.08, 0])
  return finalize(b)
}

function buildVrm(): BuiltPart {
  const b = new PartBuilder('vrm')
  // power stage bank
  for (let i = 0; i < 6; i++) {
    b.add(new THREE.BoxGeometry(0.34, 0.34, 0.5), 'body', [-1.4 + i * 0.55, 0, 0], undefined, true)
    b.add(new THREE.CylinderGeometry(0.12, 0.12, 0.42, 16), 'dark', [-1.4 + i * 0.55, 0.3, -0.2])
  }
  return finalize(b)
}

function buildSwitch(): BuiltPart {
  const b = new PartBuilder('switch')
  b.add(new THREE.BoxGeometry(4.2, 0.7, 0.8), 'dark', [0, 0, 0], undefined, true)
  // port cages
  for (let i = -8; i <= 8; i++)
    b.add(new THREE.BoxGeometry(0.18, 0.18, 0.12), 'inner', [i * 0.24, 0.1, 0.42])
  b.add(new THREE.BoxGeometry(0.9, 0.4, 0.5), 'bright', [0, 0.05, -0.2])
  return finalize(b)
}

function buildNic(): BuiltPart {
  const b = new PartBuilder('nic')
  b.add(new THREE.BoxGeometry(0.16, 0.9, 1.6), 'body', [0, 0, 0], undefined, true)
  b.add(new THREE.BoxGeometry(0.2, 0.4, 0.4), 'bright', [0, -0.1, 0.4])
  b.add(new THREE.BoxGeometry(0.06, 0.5, 0.5), 'accent', [0.12, 0, -0.5])
  return finalize(b)
}

function buildSsd(): BuiltPart {
  const b = new PartBuilder('ssd')
  for (let i = 0; i < 3; i++)
    b.add(new THREE.BoxGeometry(1.3, 0.14, 0.5), i === 1 ? 'bright' : 'body', [0, i * 0.22, 0], undefined, true)
  return finalize(b)
}

function buildOptics(): BuiltPart {
  const b = new PartBuilder('optics')
  for (let i = 0; i < 4; i++) {
    b.add(new THREE.BoxGeometry(0.7, 0.2, 0.26), 'body', [0, i * 0.26, 0], undefined, true)
    b.add(new THREE.CylinderGeometry(0.05, 0.05, 0.2, 8), 'accent', [0.42, i * 0.26, 0], [0, 0, Math.PI / 2])
  }
  return finalize(b)
}

function buildChassis(): BuiltPart {
  const b = new PartBuilder('chassis')
  const W = 4.6,
    H = 3.6,
    D = 3.8
  const hx = W / 2,
    hy = H / 2,
    hz = D / 2
  const railR = 0.09
  // 4 vertical corner rails
  const corners: [number, number][] = [
    [-hx, -hz],
    [hx, -hz],
    [-hx, hz],
    [hx, hz],
  ]
  for (const [x, z] of corners)
    b.add(new THREE.CylinderGeometry(railR, railR, H, 10), 'body', [x, 0, z], undefined, true)
  // horizontal frame beams (top & bottom rectangles)
  for (const y of [-hy, hy]) {
    b.add(new THREE.BoxGeometry(W, railR * 1.6, railR * 1.6), 'body', [0, y, -hz])
    b.add(new THREE.BoxGeometry(W, railR * 1.6, railR * 1.6), 'body', [0, y, hz])
    b.add(new THREE.BoxGeometry(railR * 1.6, railR * 1.6, D), 'body', [-hx, y, 0])
    b.add(new THREE.BoxGeometry(railR * 1.6, railR * 1.6, D), 'body', [hx, y, 0])
  }
  // back wall (partial, so interior reads)
  b.add(new THREE.BoxGeometry(W, H, 0.05), 'inner', [0, 0, -hz], undefined, true)
  // side wall strips
  b.add(new THREE.BoxGeometry(0.05, H, D * 0.5), 'dark', [-hx, 0, -hz * 0.4])
  b.add(new THREE.BoxGeometry(0.05, H, D * 0.5), 'dark', [hx, 0, -hz * 0.4])
  // front-top strip only
  b.add(new THREE.BoxGeometry(W, H * 0.18, 0.05), 'dark', [0, hy * 0.86, hz])
  return finalize(b)
}

const BUILDERS: Record<PartId, () => BuiltPart> = {
  gpuDie: buildGpuDie,
  hbm: buildHbm,
  interposer: buildInterposer,
  substrate: buildSubstrate,
  coldplate: buildColdplate,
  nvlink: buildNvlink,
  cpu: buildCpu,
  vrm: buildVrm,
  switch: buildSwitch,
  nic: buildNic,
  ssd: buildSsd,
  optics: buildOptics,
  chassis: buildChassis,
}

export function buildMachine(): {
  root: THREE.Group
  spin: THREE.Group
  parts: Record<PartId, BuiltPart>
} {
  const root = new THREE.Group()
  const spin = new THREE.Group()
  root.add(spin)
  const parts = {} as Record<PartId, BuiltPart>
  for (const id in BUILDERS) {
    const built = BUILDERS[id as PartId]()
    parts[id as PartId] = built
    spin.add(built.group)
  }
  // base tilt so the object leans like the reference
  root.rotation.z = -0.16
  root.rotation.x = 0.1
  return { root, spin, parts }
}
