import type { Material } from './types'

export const MATERIALS: Material[] = [
  {
    id: 'silicon',
    name: 'Silicon',
    class: 'Semiconductor substrate',
    usedIn: ['gpuDie', 'cpu', 'hbm', 'interposer'],
    note: 'Electronic-grade wafers dominated by Shin-Etsu, SUMCO, GlobalWafers (Japan-heavy).',
  },
  {
    id: 'gallium',
    name: 'Gallium',
    class: 'Compound semiconductor',
    usedIn: ['vrm'],
    note: '~98% refined in China; subject to export controls since 2023.',
  },
  {
    id: 'germanium',
    name: 'Germanium',
    class: 'Compound semiconductor',
    usedIn: ['optics'],
    note: 'China-concentrated; export-controlled alongside gallium.',
  },
  {
    id: 'photoresist',
    name: 'EUV Photoresist',
    class: 'Photochemistry',
    usedIn: ['gpuDie', 'cpu'],
    note: 'JSR, TOK, Shin-Etsu (Japan) hold ~90% share; EUV-grade resist is scarce.',
  },
  {
    id: 'hbmdram',
    name: 'HBM / DRAM',
    class: 'Memory',
    usedIn: ['hbm'],
    note: 'Only SK Hynix, Samsung, Micron produce it \u2014 sold out well in advance.',
  },
  {
    id: 'copper',
    name: 'Copper',
    class: 'Conductor',
    usedIn: ['nvlink', 'chassis', 'vrm', 'coldplate', 'substrate'],
    note: 'Broadly available but AI data-center demand is surging fast.',
  },
  {
    id: 'rareearth',
    name: 'Rare-Earth Magnets',
    class: 'Rare earth',
    usedIn: ['coldplate', 'chassis'],
    note: 'China refines ~85\u201390%; a persistent strategic chokepoint.',
  },
  {
    id: 'neon',
    name: 'Neon Gas',
    class: 'Specialty gas',
    usedIn: ['gpuDie'],
    note: 'Ukraine historically supplied ~50%; the war exposed single-point risk.',
  },
  {
    id: 'tungsten',
    name: 'Tungsten',
    class: 'Refractory conductor',
    usedIn: ['gpuDie', 'cpu'],
    note: 'China-dominated mining and refining for contacts and vias.',
  },
  {
    id: 'interposerSi',
    name: 'Silicon Interposer',
    class: 'Packaging substrate',
    usedIn: ['interposer'],
    note: 'Fabricated by TSMC (CoWoS); capacity is a hard industry bottleneck.',
  },
  {
    id: 'coolant',
    name: 'Dielectric Coolant',
    class: 'Coolant',
    usedIn: ['coldplate'],
    note: '3M and others; PFAS phase-outs raise long-term supply questions.',
  },
  {
    id: 'abf',
    name: 'ABF Substrate',
    class: 'Package substrate',
    usedIn: ['substrate'],
    note: 'Ajinomoto build-up film is a near-monopoly input for high-end packages.',
  },
  {
    id: 'inp',
    name: 'Indium Phosphide',
    class: 'Photonics',
    usedIn: ['optics'],
    note: 'Basis of high-speed lasers; specialized, concentrated supplier base.',
  },
  {
    id: 'nand',
    name: 'NAND Flash',
    class: 'Memory',
    usedIn: ['ssd'],
    note: 'Samsung, SK Hynix (Solidigm), Micron, Kioxia; cyclical pricing.',
  },
]

export const MATERIAL_MAP: Record<string, Material> = Object.fromEntries(
  MATERIALS.map((m) => [m.id, m]),
)
