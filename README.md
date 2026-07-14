# AISTACK — The AI Sector, Deconstructed

An interactive, cinematic x-ray of the artificial-intelligence technology sector.
A procedurally-built 3D AI compute node deconstructs into its subsystems as you
scroll through the industry's value stack — from purified silicon to frontier
models and end markets.

Built in the "deconstruction dashboard" grammar: near-black graphite stage, one
warm key light, mono micro-labels, drawn-on leader lines, and a warm-paper 2D
blueprint payoff.

## Stack

- **Vite + React + TypeScript**
- **Tailwind CSS v4** (`@tailwindcss/vite`, CSS-first `@theme`)
- **anime.js v4** (`animate`, `createTimeline`, `createScope`, `onScroll`, `svg.createDrawable`)
- **three.js** (cel-shaded procedural hero, no OrbitControls)

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
```

## The experience

- **Scroll** drives the deconstruction cinematically (damped scrub).
- **Rail** (left) jumps between the 7 strata; **footer** tracks progress.
- **Dock mode** (header toggle) locks scroll and turns the page into a
  click-driven instrument.
- **Hover / click** a 3D part to open its component file; **drag** to orbit.
- **Blueprint** section: the same node as an exploded engineering drawing with
  callouts, a mass budget, and interactive function records.
- **Value chain**: the full material → market graph, every node with its
  function, market and the bottleneck that constrains it.

## Architecture

- `src/data/` — typed, curated **real** sector intelligence (7 layers, 13
  components, 36 companies, 14 materials, value-chain graph).
- `src/three/` — `PartBuilder` (cel ramp + tones), `machine.ts` (procedural
  parts), `registry.ts` (explode vectors + label anchors), `Scene.tsx`.
- `src/anim/` — `poses.ts` (the seam between anime and three), `store.ts`
  (framework-free store via `useSyncExternalStore`), `experience.ts` (boot +
  master timeline + scroll/dock drivers).
- `src/components/` — Header, Rail, IntelPanel, Inspector, Dossier, Footer,
  HeroCopy, Blueprint, ValueChain.

Data figures are real but many market sizes are analyst estimates; approximate
values are marked with `~` and a year.
