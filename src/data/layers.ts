import type { Layer, LayerId } from './types'

export const LAYERS: Layer[] = [
  {
    id: 'materials',
    index: 1,
    name: 'Materials & Substrates',
    tagline: 'The raw physics of compute \u2014 atoms before architecture.',
    narrative:
      'This layer supplies the purified elements every chip is built from: 12-inch monocrystalline silicon wafers, ultra-pure quartz, photoresist chemistry, specialty gases, and the copper, gallium and rare-earth magnets that appear downstream. It is a bottleneck because purity, parts-per-billion tolerances, and geographic concentration are extreme \u2014 a handful of firms in Japan, Germany, the US and China control most electronic-grade output. Any disruption ripples through the entire stack within months.',
    partIds: ['hbm', 'substrate'],
    metrics: [
      { label: 'Semiconductor materials market', value: '~72', unit: '$B / 2024' },
      { label: 'China share of gallium output', value: '~98', unit: '% / 2023' },
      { label: 'Silicon wafer market', value: '~13\u201315', unit: '$B/yr / 2024' },
    ],
    companyIds: ['skhynix', 'samsung', 'micron', 'amat'],
    materialIds: ['silicon', 'gallium', 'photoresist', 'neon', 'rareearth', 'abf'],
  },
  {
    id: 'fab',
    index: 2,
    name: 'Chip Fabrication & Foundry',
    tagline: 'Turning sand into logic at the atomic scale.',
    narrative:
      'Fabrication converts wafers into transistors using photolithography, deposition, etch and metrology across hundreds of cleanroom steps. Leading-edge nodes \u2014 3nm, and now 2nm gate-all-around \u2014 are the single hardest step in the chain: only TSMC, Samsung and partially Intel can produce them, all dependent on ASML\u2019s EUV monopoly. Advanced packaging (CoWoS) is now as scarce as the transistors. This layer is the chain\u2019s tightest chokepoint \u2014 one Taiwanese company makes most of the world\u2019s advanced AI logic.',
    partIds: ['gpuDie', 'interposer', 'cpu'],
    metrics: [
      { label: 'TSMC foundry revenue share', value: '~64', unit: '% / Q4 2024' },
      { label: 'TSMC <7nm capacity share', value: '~90+', unit: '% / 2024' },
      { label: 'Cost of a leading-edge fab', value: '~20\u201330', unit: '$B each' },
    ],
    companyIds: ['tsmc', 'asml', 'intel', 'amat', 'lam', 'kla', 'tel'],
    materialIds: ['silicon', 'photoresist', 'tungsten', 'interposerSi'],
  },
  {
    id: 'silicon',
    index: 3,
    name: 'AI Silicon / Compute',
    tagline: 'The engines of intelligence \u2014 GPUs and the memory that feeds them.',
    narrative:
      'Here AI-specific chips are designed and assembled: GPUs, custom accelerators and TPUs, HBM stacks, and the interconnect that lets thousands of chips act as one. Compute is the commercial epicenter of the AI boom \u2014 NVIDIA\u2019s data-center revenue alone exceeds most national semiconductor industries. The bottleneck is triple-layered: leading-edge logic, CoWoS packaging, and HBM supply. Whoever controls packaging and HBM controls how many accelerators physically ship each quarter, regardless of demand.',
    partIds: ['gpuDie', 'hbm', 'interposer', 'nvlink', 'cpu'],
    metrics: [
      { label: 'NVIDIA data-center revenue', value: '~115', unit: '$B / FY25' },
      { label: 'NVIDIA AI accelerator share', value: '~80\u201390', unit: '% / 2024' },
      { label: 'HBM market size', value: '~18\u201320', unit: '$B / 2024' },
    ],
    companyIds: ['nvidia', 'amd', 'broadcom', 'google', 'aws', 'cerebras', 'groq', 'skhynix'],
    materialIds: ['silicon', 'hbmdram', 'copper', 'interposerSi'],
  },
  {
    id: 'infra',
    index: 4,
    name: 'Infrastructure & Data Centers',
    tagline: 'Where silicon becomes a supercomputer \u2014 and where power runs out.',
    narrative:
      'Accelerators are useless without servers, racks, networking fabric, cooling and \u2014 increasingly \u2014 electricity. This layer builds AI factories: liquid-cooled racks pulling ~120kW each, InfiniBand and Ethernet fabrics, and the power and real estate to host them. The binding constraint has shifted from chips to power: grid interconnection queues, transformer shortages and multi-year utility timelines now gate expansion. Neoclouds and hyperscalers race to lock up gigawatts, water rights and grid capacity years in advance.',
    partIds: ['switch', 'vrm', 'coldplate', 'chassis', 'nic', 'ssd', 'optics'],
    metrics: [
      { label: 'Global data-center capex', value: '~400+', unit: '$B/yr / 2024' },
      { label: 'US data-center power draw', value: '~4\u20134.5', unit: '% nat\u2019l' },
      { label: 'AI rack power density', value: '~40\u2013130', unit: 'kW / rack' },
    ],
    companyIds: ['supermicro', 'dell', 'vertiv', 'equinix', 'coreweave', 'arista', 'nvidia', 'broadcom'],
    materialIds: ['copper', 'coolant', 'rareearth', 'inp'],
  },
  {
    id: 'models',
    index: 5,
    name: 'Foundation Models & Training',
    tagline: 'Turning compute and data into frontier intelligence.',
    narrative:
      'Frontier labs consume the compute below to train models \u2014 transformers with billions to trillions of parameters \u2014 costing tens to hundreds of millions of dollars per run. The moat is a compounding mix of capital, talent, data and privileged compute access. It is a bottleneck of scarcity: only a few organizations can afford frontier-scale clusters of 100k+ GPUs, and leaders are increasingly integrated with cloud providers. Model capability now paces the entire application economy above it.',
    partIds: ['gpuDie', 'nvlink', 'switch'],
    metrics: [
      { label: 'Frontier training run cost', value: '~50\u2013200+', unit: '$M / model' },
      { label: 'OpenAI annualized revenue', value: '~4\u20135', unit: '$B / 2024' },
      { label: 'Largest training clusters', value: '~100k+', unit: 'GPUs' },
    ],
    companyIds: ['openai', 'anthropic', 'deepmind', 'meta', 'xai', 'mistral', 'scale'],
  },
  {
    id: 'platforms',
    index: 6,
    name: 'Platforms, Tooling & Inference',
    tagline: 'The connective tissue that turns models into systems.',
    narrative:
      'This layer productizes models: inference-serving APIs, MLOps, fine-tuning, vector databases, retrieval and agent runtimes. As training capex peaks, value shifts toward inference \u2014 which will dominate lifetime compute spend. Bottlenecks here are software reliability, latency, and cost-per-token. It is the fastest-moving, most fragmented layer, with data platforms and dev tooling racing to become the default control plane for enterprise AI.',
    partIds: ['ssd', 'nic'],
    metrics: [
      { label: 'MLOps / AI platform market', value: '~5\u20137', unit: '$B / 2024' },
      { label: 'Databricks run-rate revenue', value: '~3', unit: '$B / 2024' },
      { label: 'Hugging Face hosted models', value: '~1M+', unit: 'models' },
    ],
    companyIds: ['databricks', 'huggingface', 'google', 'microsoft', 'aws', 'groq', 'scale'],
  },
  {
    id: 'markets',
    index: 7,
    name: 'Applications & End Markets',
    tagline: 'Where AI meets revenue \u2014 agents, copilots and vertical products.',
    narrative:
      'The top of the stack captures value from end users: enterprise copilots, coding assistants, customer-service agents, autonomous vehicles, healthcare diagnostics, defense and consumer apps. This is where AI must justify the trillions invested below. The current bottleneck is not technology but ROI and deployment \u2014 proving reliability, safety and measurable productivity at enterprise scale. Winners combine proprietary data, workflow lock-in and distribution rather than raw model quality.',
    partIds: ['chassis'],
    metrics: [
      { label: 'Enterprise gen-AI spend', value: '~20\u201330', unit: '$B / 2024' },
      { label: 'ChatGPT weekly users', value: '~200M+', unit: 'users' },
      { label: 'Projected AI TAM by 2030', value: '~1', unit: '$T+ est.' },
    ],
    companyIds: ['microsoft', 'palantir', 'openai', 'anthropic', 'google', 'anysphere'],
  },
]

export const LAYER_MAP: Record<LayerId, Layer> = Object.fromEntries(
  LAYERS.map((l) => [l.id, l]),
) as Record<LayerId, Layer>
