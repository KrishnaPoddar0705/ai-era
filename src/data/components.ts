import type { Component, PartId } from './types'

export const COMPONENTS: Component[] = [
  {
    id: 'gpuDie',
    name: 'GPU / Logic Die',
    index: 'A-01',
    layerIds: ['silicon', 'fab'],
    description:
      'The core parallel compute engine executing the matrix math of training and inference. Everything else in the machine exists to feed it data and power.',
    materials: ['silicon', 'copper', 'photoresist', 'tungsten'],
    keySuppliers: ['nvidia', 'amd', 'tsmc', 'broadcom'],
    stats: [
      { label: 'Transistors', value: '~208 B' },
      { label: 'Process node', value: 'TSMC 4NP' },
      { label: 'TDP', value: '~1000\u20131200 W' },
    ],
    mass: '0.9 KG',
    massKg: 0.9,
  },
  {
    id: 'hbm',
    name: 'HBM Memory Stacks',
    index: 'A-02',
    layerIds: ['silicon', 'materials'],
    description:
      'Ultra-high-bandwidth stacked DRAM sitting beside the die. HBM supply is the single hardest constraint on how many accelerators can ship each quarter.',
    materials: ['hbmdram', 'silicon'],
    keySuppliers: ['skhynix', 'samsung', 'micron'],
    stats: [
      { label: 'Per stack', value: '24\u201336 GB' },
      { label: 'Bandwidth', value: '~1+ TB/s' },
      { label: 'Stacks / GPU', value: '6\u20138' },
    ],
    mass: '0.4 KG',
    massKg: 0.4,
  },
  {
    id: 'interposer',
    name: 'Interposer (CoWoS)',
    index: 'A-03',
    layerIds: ['fab', 'silicon'],
    description:
      'A silicon bridge fusing the GPU die(s) to HBM at enormous bandwidth. Advanced 2.5D packaging is as scarce as the transistors themselves.',
    materials: ['interposerSi', 'silicon', 'copper'],
    keySuppliers: ['tsmc', 'samsung'],
    stats: [
      { label: 'Reticle multiple', value: '~3.3\u00d7+' },
      { label: 'Supplier', value: 'TSMC-led' },
      { label: 'Type', value: '2.5D CoWoS' },
    ],
    mass: '0.2 KG',
    massKg: 0.2,
  },
  {
    id: 'nvlink',
    name: 'NVLink Interconnect',
    index: 'A-04',
    layerIds: ['silicon', 'infra'],
    description:
      'High-speed die-to-die links that let dozens of GPUs act as one memory domain. Interconnect bandwidth defines how large a single scale-up unit can be.',
    materials: ['copper', 'silicon'],
    keySuppliers: ['nvidia', 'broadcom'],
    stats: [
      { label: 'Bandwidth', value: '~1.8 TB/s' },
      { label: 'NVL72 domain', value: '72 GPUs' },
      { label: 'Gen', value: 'NVLink 5' },
    ],
    mass: '0.3 KG',
    massKg: 0.3,
  },
  {
    id: 'switch',
    name: 'Network Switch',
    index: 'A-05',
    layerIds: ['infra'],
    description:
      'Connects racks and pods into clusters \u2014 the scale-out fabric behind 10k\u2013100k+ GPU training runs. InfiniBand or high-radix Ethernet.',
    materials: ['silicon', 'inp', 'copper'],
    keySuppliers: ['nvidia', 'arista', 'broadcom'],
    stats: [
      { label: 'Port speed', value: '400\u2192800G' },
      { label: 'Radix', value: '64+ ports' },
      { label: 'Fabric', value: 'IB / Ethernet' },
    ],
    mass: '4.5 KG',
    massKg: 4.5,
  },
  {
    id: 'cpu',
    name: 'CPU Host',
    index: 'A-06',
    layerIds: ['silicon'],
    description:
      'Orchestrates the accelerators, runs the OS and data pipeline, and streams training data to the GPUs fast enough to keep them saturated.',
    materials: ['silicon', 'copper', 'tungsten'],
    keySuppliers: ['nvidia', 'amd', 'intel', 'arm'],
    stats: [
      { label: 'Grace cores', value: '72 Arm' },
      { label: 'EPYC cores', value: 'up to 128+' },
      { label: 'Role', value: 'Host / feed' },
    ],
    mass: '0.6 KG',
    massKg: 0.6,
  },
  {
    id: 'vrm',
    name: 'Power Delivery / VRM',
    index: 'A-07',
    layerIds: ['infra'],
    description:
      'Converts rack power into the precise low-voltage, >1000-amp current a modern die demands. Conversion efficiency is a first-order design constraint.',
    materials: ['gallium', 'copper'],
    keySuppliers: ['broadcom'],
    stats: [
      { label: 'Current / GPU', value: '>1000 A' },
      { label: 'Rack power', value: '~120 kW' },
      { label: 'Device', value: 'GaN/Si FET' },
    ],
    mass: '2.0 KG',
    massKg: 2.0,
  },
  {
    id: 'coldplate',
    name: 'Liquid Cold Plate',
    index: 'A-08',
    layerIds: ['infra'],
    description:
      'Direct-to-chip liquid cooling. Air can no longer remove the heat from AI-class racks, so coolant now runs millimeters from the silicon.',
    materials: ['copper', 'coolant', 'rareearth'],
    keySuppliers: ['vertiv'],
    stats: [
      { label: 'Heat / chip', value: '>1 kW' },
      { label: 'Rack density', value: '40\u2013130 kW' },
      { label: 'Method', value: 'Direct liquid' },
    ],
    mass: '3.0 KG',
    massKg: 3.0,
  },
  {
    id: 'chassis',
    name: 'Chassis / Rack',
    index: 'A-09',
    layerIds: ['infra'],
    description:
      'The mechanical and electrical backbone binding GPUs, switches, power and cooling into one serviceable unit \u2014 an AI factory\u2019s smallest module.',
    materials: ['copper', 'rareearth'],
    keySuppliers: ['supermicro', 'dell'],
    stats: [
      { label: 'NVL72 weight', value: '~1360 kg' },
      { label: 'GPUs / rack', value: '72' },
      { label: 'Form', value: 'Rack unit' },
    ],
    mass: '18.0 KG',
    massKg: 18.0,
  },
  {
    id: 'nic',
    name: 'NIC / DPU',
    index: 'A-10',
    layerIds: ['infra'],
    description:
      'A smart network interface offloading networking, storage and security from the CPU \u2014 key to keeping large clusters efficient at scale.',
    materials: ['silicon', 'inp'],
    keySuppliers: ['nvidia', 'amd'],
    stats: [
      { label: 'Port speed', value: '400 Gb/s' },
      { label: 'Offload', value: 'Net+stor+sec' },
      { label: 'Class', value: 'ConnectX/DPU' },
    ],
    mass: '0.3 KG',
    massKg: 0.3,
  },
  {
    id: 'ssd',
    name: 'NVMe Storage',
    index: 'A-11',
    layerIds: ['infra'],
    description:
      'High-speed flash storage for datasets, checkpoints and model weights. Checkpoint I/O bandwidth becomes critical at frontier training scale.',
    materials: ['nand', 'silicon'],
    keySuppliers: ['samsung', 'skhynix', 'micron'],
    stats: [
      { label: 'Capacity', value: 'up to 60+ TB' },
      { label: 'Interface', value: 'PCIe Gen5' },
      { label: 'Type', value: 'NVMe' },
    ],
    mass: '0.2 KG',
    massKg: 0.2,
  },
  {
    id: 'optics',
    name: 'Optical Transceivers',
    index: 'A-12',
    layerIds: ['infra'],
    description:
      'Convert electrical signals to light for high-bandwidth, low-loss links across the cluster. Optics supply gates how big a training fabric can grow.',
    materials: ['inp', 'germanium'],
    keySuppliers: ['broadcom'],
    stats: [
      { label: 'Speed', value: '800G\u21921.6T' },
      { label: 'Reach', value: 'm \u2192 km' },
      { label: 'Tech', value: 'Si photonics' },
    ],
    mass: '0.1 KG',
    massKg: 0.1,
  },
  {
    id: 'substrate',
    name: 'Package Substrate',
    index: 'A-13',
    layerIds: ['fab', 'materials'],
    description:
      'The advanced organic substrate carrying signal and power between die and board. A quiet bottleneck \u2014 ABF film has a near-monopoly supplier.',
    materials: ['abf', 'copper'],
    keySuppliers: ['samsung'],
    stats: [
      { label: 'Film', value: 'Ajinomoto ABF' },
      { label: 'Layers', value: '20+ HDI' },
      { label: 'Role', value: 'Die carrier' },
    ],
    mass: '0.2 KG',
    massKg: 0.2,
  },
]

export const COMPONENT_MAP: Record<PartId, Component> = Object.fromEntries(
  COMPONENTS.map((c) => [c.id, c]),
) as Record<PartId, Component>
