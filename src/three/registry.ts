import type { PartId } from '../data/types'

export interface PartReg {
  explode: [number, number, number]
  labelLocal: [number, number, number]
}

// Explode along the machine's natural axes. The package assembly stacks along Y;
// board-level parts slide out along X/Z from center.
export const PARTS: Record<PartId, PartReg> = {
  coldplate: { explode: [0, 3.4, 0], labelLocal: [0, 0.4, 0] },
  gpuDie: { explode: [0, 2.0, 0], labelLocal: [0, 0.3, 0] },
  hbm: { explode: [0, 1.0, 1.9], labelLocal: [1.1, 0.2, 0.8] },
  nvlink: { explode: [0, 1.4, -1.7], labelLocal: [1.7, 0.1, 0] },
  interposer: { explode: [0, -0.6, -2.3], labelLocal: [0, 0.1, -1.0] },
  substrate: { explode: [0, -2.4, 0], labelLocal: [0, -0.1, 1.4] },
  cpu: { explode: [-3.6, -0.2, 0], labelLocal: [-1.0, 0.2, 0] },
  vrm: { explode: [-2.4, 0.2, 2.6], labelLocal: [0, 0.25, 0] },
  switch: { explode: [0, 0.4, -3.6], labelLocal: [0, 0.3, -1.3] },
  nic: { explode: [3.6, 0.6, -0.8], labelLocal: [0.7, 0.15, 0] },
  ssd: { explode: [3.4, -0.8, 1.3], labelLocal: [0.7, 0, 0] },
  optics: { explode: [3.2, 1.4, -1.6], labelLocal: [0.5, 0.15, 0] },
  chassis: { explode: [0, 0, 0], labelLocal: [0, 2.1, 1.9] },
}

export const PART_IDS = Object.keys(PARTS) as PartId[]
