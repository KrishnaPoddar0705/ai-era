import type { PartId } from '../data/types'

export interface BpEntry {
  id: PartId
  x: number
  y: number
  w: number
  h: number
  d: number
  // callout anchor on the part + label position
  ax: number
  ay: number
  lx: number
  ly: number
  align: 'start' | 'end'
}

// Statically-exploded 2D schematic layout. viewBox 1220 x 880.
export const BP: BpEntry[] = [
  { id: 'coldplate', x: 430, y: 110, w: 180, h: 44, d: 70, ax: 430, ay: 132, lx: 60, ly: 120, align: 'end' },
  { id: 'gpuDie', x: 452, y: 250, w: 136, h: 46, d: 58, ax: 588, ay: 273, lx: 1160, ly: 250, align: 'start' },
  { id: 'hbm', x: 636, y: 258, w: 92, h: 64, d: 46, ax: 728, ay: 290, lx: 1160, ly: 320, align: 'start' },
  { id: 'nvlink', x: 300, y: 258, w: 112, h: 40, d: 40, ax: 300, ay: 278, lx: 60, ly: 300, align: 'end' },
  { id: 'interposer', x: 418, y: 342, w: 204, h: 30, d: 84, ax: 622, ay: 357, lx: 1160, ly: 400, align: 'start' },
  { id: 'substrate', x: 398, y: 420, w: 244, h: 40, d: 92, ax: 398, ay: 440, lx: 60, ly: 470, align: 'end' },
  { id: 'cpu', x: 120, y: 380, w: 142, h: 50, d: 60, ax: 120, ay: 405, lx: 60, ly: 640, align: 'end' },
  { id: 'vrm', x: 150, y: 560, w: 200, h: 60, d: 50, ax: 150, ay: 590, lx: 60, ly: 720, align: 'end' },
  { id: 'switch', x: 430, y: 600, w: 300, h: 54, d: 50, ax: 580, ay: 654, lx: 560, ly: 820, align: 'start' },
  { id: 'nic', x: 828, y: 372, w: 58, h: 120, d: 30, ax: 886, ay: 432, lx: 1160, ly: 500, align: 'start' },
  { id: 'ssd', x: 946, y: 470, w: 180, h: 42, d: 40, ax: 946, ay: 491, lx: 1160, ly: 600, align: 'start' },
  { id: 'optics', x: 884, y: 176, w: 120, h: 74, d: 30, ax: 884, ay: 213, lx: 1160, ly: 176, align: 'start' },
]

// isometric (cabinet) box faces as path d-strings
export function isoBox(x: number, y: number, w: number, h: number, d: number) {
  const dx = d * 0.5
  const dy = -d * 0.25
  const front = `M${x},${y} h${w} v${h} h${-w} Z`
  const top = `M${x},${y} l${dx},${dy} h${w} l${-dx},${-dy} Z`
  const side = `M${x + w},${y} l${dx},${dy} v${h} l${-dx},${-dy} Z`
  return { front, top, side }
}
