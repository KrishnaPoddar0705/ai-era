import { useEffect, useRef, useState } from 'react'
import { animate, svg, stagger } from 'animejs'
import { BP, isoBox } from './blueprintLayout'
import { COMPONENT_MAP, COMPONENTS } from '../data/components'
import type { PartId } from '../data/types'

const VBW = 1220
const VBH = 880

const BUDGET_HUES = [
  '#c07f16',
  '#8a6a2e',
  '#5f6f4a',
  '#4a6a6c',
  '#7a5a3a',
  '#6a5a72',
]

export function Blueprint() {
  const secRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const played = useRef(false)
  const [hover, setHover] = useState<PartId | null>(null)
  const [pinned, setPinned] = useState<PartId | null>(null)
  const active = pinned ?? hover
  const activeComp = active ? COMPONENT_MAP[active] : null

  useEffect(() => {
    const el = secRef.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && !played.current) {
            played.current = true
            const root = svgRef.current!
            const edges = root.querySelectorAll<SVGPathElement>('.part-edges')
            const callouts = root.querySelectorAll<SVGPathElement>('.bp-callout')
            const draw = svg.createDrawable([...edges, ...callouts])
            animate(draw, {
              draw: ['0 0', '0 1'],
              duration: 780,
              delay: stagger(16),
              ease: 'inOutQuad',
            })
            animate(root.querySelectorAll('.bp-label'), {
              opacity: [0, 1],
              duration: 500,
              delay: stagger(14, { start: 500 }),
              ease: 'outQuad',
            })
          }
        }
      },
      { threshold: 0.15 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const totalMass = COMPONENTS.reduce((s, c) => s + c.massKg, 0)

  return (
    <section
      ref={secRef}
      className="relative z-[60] py-20 px-6"
      style={{ background: 'var(--color-paper)', color: 'var(--color-paper-ink)' }}
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-baseline justify-between mb-2 flex-wrap gap-2">
          <div className="flex items-baseline gap-3">
            <span className="mono text-[13px]" style={{ color: 'var(--color-ochre)' }}>
              02
            </span>
            <h2 className="font-display font-bold text-[clamp(24px,4vw,44px)] tracking-tight">
              THE ASSEMBLY DRAWING
            </h2>
          </div>
          <span
            className="mono text-[10px] tracking-[0.2em]"
            style={{ color: 'var(--color-paper-line)' }}
          >
            DWG NO. AI-0001 / REV C · SCALE NTS
          </span>
        </div>
        <p
          className="text-[13px] max-w-2xl mb-8"
          style={{ color: '#5a564d' }}
        >
          Exploded assembly of a single AI compute node. Hover any component for
          its function record; click to pin it.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6 items-start">
          {/* drawing */}
          <div
            className="relative border p-2"
            style={{ borderColor: 'var(--color-paper-line)' }}
          >
            <svg ref={svgRef} viewBox={`0 0 ${VBW} ${VBH}`} className="w-full">
              {/* chassis boundary + datum */}
              <rect
                x={40}
                y={80}
                width={1140}
                height={720}
                fill="none"
                stroke="var(--color-paper-line)"
                strokeWidth={1}
                strokeDasharray="2 5"
                opacity={0.5}
              />
              <path
                className="bp-datum"
                d={`M40,${VBH - 40} H1180`}
                stroke="var(--color-ochre)"
                strokeWidth={1}
                strokeDasharray="10 6"
                opacity={0.5}
                fill="none"
              />
              <text
                x={48}
                y={VBH - 48}
                fontSize={9}
                className="mono"
                fill="var(--color-paper-line)"
                letterSpacing="1.5"
              >
                DATUM A
              </text>

              {/* parts */}
              {BP.map((e) => {
                const { front, top, side } = isoBox(e.x, e.y, e.w, e.h, e.d)
                const comp = COMPONENT_MAP[e.id]
                const isHot = active === e.id
                return (
                  <g
                    key={e.id}
                    className={`bp-part ${isHot ? 'bp-hot' : ''}`}
                    data-part={e.id}
                    style={{ cursor: 'pointer' }}
                    onMouseEnter={() => setHover(e.id)}
                    onMouseLeave={() => setHover(null)}
                    onClick={() =>
                      setPinned((p) => (p === e.id ? null : e.id))
                    }
                  >
                    {/* body fills (for hover) */}
                    <path className="part-body" d={top} />
                    <path className="part-body" d={side} />
                    <path className="part-body" d={front} />
                    {/* edges (drawable) */}
                    <path className="part-edges" d={top} />
                    <path className="part-edges" d={side} />
                    <path className="part-edges" d={front} />
                    {/* index tag on the part */}
                    <text
                      x={e.x + 6}
                      y={e.y + 16}
                      fontSize={10}
                      className="mono bp-label"
                      fill="var(--color-ochre)"
                      style={{ opacity: 0, pointerEvents: 'none' }}
                    >
                      {comp.index}
                    </text>
                  </g>
                )
              })}

              {/* callouts */}
              {BP.map((e) => {
                const comp = COMPONENT_MAP[e.id]
                const bendX = e.align === 'end' ? e.lx + 150 : e.lx - 150
                const d = `M${e.ax},${e.ay} H${bendX} V${e.ly} H${e.lx}`
                return (
                  <g key={`c-${e.id}`}>
                    <path
                      className="bp-callout"
                      d={d}
                      fill="none"
                      stroke="var(--color-paper-line)"
                      strokeWidth={0.8}
                    />
                    <circle
                      cx={e.ax}
                      cy={e.ay}
                      r={2.5}
                      fill="var(--color-ochre)"
                      className="bp-label"
                      style={{ opacity: 0 }}
                    />
                    <text
                      x={e.lx}
                      y={e.ly - 4}
                      fontSize={11}
                      textAnchor={e.align === 'end' ? 'start' : 'end'}
                      className="mono bp-label"
                      fill="var(--color-paper-ink)"
                      style={{ opacity: 0 }}
                      letterSpacing="1"
                    >
                      {comp.index} {comp.name.toUpperCase()}
                    </text>
                    <text
                      x={e.lx}
                      y={e.ly + 9}
                      fontSize={9}
                      textAnchor={e.align === 'end' ? 'start' : 'end'}
                      className="mono bp-label"
                      fill="var(--color-paper-line)"
                      style={{ opacity: 0 }}
                      letterSpacing="1"
                    >
                      {comp.mass}
                    </text>
                  </g>
                )
              })}
            </svg>

            {/* invisible hit rects along label rows for easier hovering */}
          </div>

          {/* right column: record + instrument card */}
          <div className="flex flex-col gap-4 lg:sticky lg:top-24">
            <div
              className="p-4 rounded"
              style={{ background: '#17171a', color: 'var(--color-ink)' }}
            >
              {!activeComp ? (
                <div className="py-6 text-center">
                  <div className="micro mb-2">FUNCTION RECORD</div>
                  <div className="text-[12px] text-[var(--color-ink-faint)]">
                    Hover a component in the drawing.
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="micro">FUNCTION RECORD</span>
                    <span className="mono text-[11px] text-[var(--color-amber)]">
                      {activeComp.index}
                    </span>
                  </div>
                  <h3 className="font-display font-semibold text-[17px] mb-2">
                    {activeComp.name}
                  </h3>
                  <p className="text-[12px] leading-relaxed text-[var(--color-ink-dim)] mb-3">
                    {activeComp.description}
                  </p>
                  <div className="grid grid-cols-3 gap-1.5">
                    {activeComp.stats.map((s, i) => (
                      <div
                        key={i}
                        className="border border-[var(--color-line)] p-1.5"
                      >
                        <div className="mono text-[11px] text-[var(--color-ink)] leading-none mb-1">
                          {s.value}
                        </div>
                        <div className="micro-xs leading-tight normal-case tracking-normal">
                          {s.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* instrument card: mass budget */}
            <div
              className="p-4 rounded"
              style={{ background: '#17171a', color: 'var(--color-ink)' }}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="micro">MASS BUDGET</span>
                <span className="mono text-[11px] text-[var(--color-ink-dim)]">
                  {totalMass.toFixed(1)} KG / NODE
                </span>
              </div>
              <div className="flex h-3 w-full overflow-hidden rounded-sm mb-3">
                {COMPONENTS.map((c, i) => (
                  <div
                    key={c.id}
                    title={`${c.name} · ${c.mass}`}
                    style={{
                      width: `${(c.massKg / totalMass) * 100}%`,
                      background: BUDGET_HUES[i % BUDGET_HUES.length],
                    }}
                  />
                ))}
              </div>
              <div className="grid grid-cols-2 gap-y-1 gap-x-2">
                {COMPONENTS.slice(0, 8).map((c, i) => (
                  <div key={c.id} className="flex items-center gap-1.5">
                    <span
                      className="w-2 h-2 shrink-0"
                      style={{ background: BUDGET_HUES[i % BUDGET_HUES.length] }}
                    />
                    <span className="micro-xs truncate normal-case tracking-normal text-[var(--color-ink-dim)]">
                      {c.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
