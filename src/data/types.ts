export type PartId =
  | 'gpuDie'
  | 'hbm'
  | 'interposer'
  | 'nvlink'
  | 'switch'
  | 'cpu'
  | 'vrm'
  | 'coldplate'
  | 'chassis'
  | 'nic'
  | 'ssd'
  | 'optics'
  | 'substrate'

export type LayerId =
  | 'materials'
  | 'fab'
  | 'silicon'
  | 'infra'
  | 'models'
  | 'platforms'
  | 'markets'

export interface Metric {
  label: string
  value: string
  unit: string
}

export interface Layer {
  id: LayerId
  index: number
  name: string
  tagline: string
  narrative: string
  partIds: PartId[]
  metrics: Metric[]
  companyIds: string[]
  materialIds?: string[]
}

export interface Component {
  id: PartId
  name: string
  index: string // "A-04"
  layerIds: LayerId[]
  description: string
  materials: string[]
  keySuppliers: string[]
  stats: { label: string; value: string }[]
  mass: string // for blueprint budget
  massKg: number
}

export interface Company {
  id: string
  name: string
  ticker?: string
  segments: LayerId[]
  hq: string
  founded: number
  blurb: string
  flagship: string
}

export interface Material {
  id: string
  name: string
  class: string
  usedIn: PartId[]
  note: string
}

export interface ValueChainNode {
  id: string
  label: string
  layerId: LayerId
  x: number
  y: number
  kind: string
  fn: string
  market: string
  bottleneck: string
  industries: string[]
  companyIds: string[]
}

export interface ValueChainEdge {
  from: string
  to: string
}
