import { useEffect, useRef, useState } from 'react'
import { animate, svg, stagger } from 'animejs'
import { VC_NODES, VC_EDGES, VC_NODE_MAP } from '../data/valuechain'
import { LAYERS } from '../data/layers'
import { COMPANY_MAP } from '../data/companies'
import { setState } from '../anim/store'

const NW = 152
const NH = 36
const VBW = 1400
const VBH = 780

function edgePath(fromId: string, toId: string) {
  const a = VC_NODE_MAP[fromId]
  const b = VC_NODE_MAP[toId]
  const x1 = a.x + NW
  const y1 = a.y + NH / 2
  const x2 = b.x
  const y2 = b.y + NH / 2
  const mid = x1 + (x2 - x1) / 2
  return `M ${x1},${y1} H ${mid} V ${y2} H ${x2}`
}

export function ValueChain() {
  const ref = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const [selected, setSelected] = useState<string | null>(null)
  const played = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && !played.current) {
            played.current = true
            const root = svgRef.current!
            const edges = root.querySelectorAll<SVGPathElement>('.vc-edge')
            const drawables = svg.createDrawable(edges)
            animate(drawables, {
              draw: ['0 0', '0 1'],
              duration: 720,
              delay: stagger(16),
              ease: 'inOutQuad',
            })
            animate(root.querySelectorAll('.vc-node'), {
              opacity: [0, 1],
              translateY: [10, 0],
              duration: 520,
              delay: stagger(22),
              ease: 'outExpo',
            })
          }
        }
      },
      { threshold: 0.18 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const node = selected ? VC_NODE_MAP[selected] : null
  const connected = new Set<string>()
  if (selected) {
    for (const e of VC_EDGES) {
      if (e.from === selected) connected.add(e.to)
      if (e.to === selected) connected.add(e.from)
    }
  }

  return (
    <section
      ref={ref}
      className="relative z-[60] bg-[var(--color-void)] eng-grid border-t border-[var(--color-line)] py-20 px-6"
    >
      <div className="max-w-[1500px] mx-auto">
        <div className="flex items-baseline justify-between mb-2 flex-wrap gap-2">
          <div className="flex items-baseline gap-3">
            <span className="mono text-[13px] text-[var(--color-amber)]">03</span>
            <h2 className="font-display font-bold text-[clamp(24px,4vw,44px)] tracking-tight">
              THE VALUE CHAIN
            </h2>
          </div>
          <span className="micro">FIG. 03 // MATERIAL → MARKET FLOW</span>
        </div>
        <p className="text-[13px] text-[var(--color-ink-dim)] max-w-2xl mb-8">
          Every stratum of the stack as a directed graph. Click any node to read
          its function, market and the bottleneck that constrains it.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 items-start">
          <div className="framed p-3 overflow-x-auto">
            <span className="corner-tick-tr" />
            <span className="corner-tick-bl" />
            {/* column headers */}
            <svg
              ref={svgRef}
              viewBox={`0 0 ${VBW} ${VBH}`}
              className="w-full min-w-[900px]"
              style={{ height: 'auto' }}
            >
              {LAYERS.map((l) => {
                const cx = VC_NODES.find((n) => n.layerId === l.id)?.x ?? 0
                return (
                  <text
                    key={l.id}
                    x={cx}
                    y={40}
                    className="mono"
                    fontSize={11}
                    fill="var(--color-ink-faint)"
                    letterSpacing="1.5"
                  >
                    {String(l.index).padStart(2, '0')} {l.name.toUpperCase()}
                  </text>
                )
              })}

              {/* edges */}
              {VC_EDGES.map((e, i) => {
                const hot =
                  selected && (e.from === selected || e.to === selected)
                return (
                  <path
                    key={i}
                    className="vc-edge"
                    d={edgePath(e.from, e.to)}
                    fill="none"
                    stroke={hot ? 'var(--color-amber)' : 'var(--color-line-bright)'}
                    strokeWidth={hot ? 1.6 : 1}
                    opacity={selected && !hot ? 0.25 : 0.9}
                  />
                )
              })}

              {/* nodes */}
              {VC_NODES.map((n) => {
                const isMarket = n.layerId === 'markets'
                const isSel = n.id === selected
                const isConn = connected.has(n.id)
                const dim = selected && !isSel && !isConn
                const stroke = isSel
                  ? 'var(--color-amber)'
                  : isMarket
                    ? 'var(--color-amber-dim)'
                    : 'var(--color-line-bright)'
                return (
                  <g
                    key={n.id}
                    className="vc-node"
                    style={{ cursor: 'pointer', opacity: 0 }}
                    onClick={() => setSelected(n.id === selected ? null : n.id)}
                  >
                    <rect
                      x={n.x}
                      y={n.y}
                      width={NW}
                      height={NH}
                      fill={isSel ? 'rgba(255,176,0,0.08)' : 'rgba(20,20,22,0.9)'}
                      stroke={stroke}
                      strokeWidth={isSel ? 1.6 : 1}
                      opacity={dim ? 0.3 : 1}
                    />
                    <text
                      x={n.x + 10}
                      y={n.y + 15}
                      fontSize={11}
                      className="font-display"
                      fill={isSel ? 'var(--color-amber)' : 'var(--color-ink)'}
                      opacity={dim ? 0.4 : 1}
                      fontWeight={600}
                    >
                      {n.label}
                    </text>
                    <text
                      x={n.x + 10}
                      y={n.y + 28}
                      fontSize={8}
                      className="mono"
                      fill="var(--color-ink-faint)"
                      letterSpacing="1"
                      opacity={dim ? 0.4 : 1}
                    >
                      {n.kind.toUpperCase()}
                    </text>
                  </g>
                )
              })}
            </svg>
          </div>

          {/* record panel */}
          <div className="framed p-5 min-h-[320px] lg:sticky lg:top-24">
            <span className="corner-tick-tr" />
            <span className="corner-tick-bl" />
            {!node ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10">
                <div className="micro mb-2">NO NODE SELECTED</div>
                <div className="text-[12px] text-[var(--color-ink-faint)] max-w-[200px]">
                  Select a node in the graph to open its intelligence record.
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="micro">CHAIN NODE</span>
                  <span className="mono text-[10px] text-[var(--color-amber)]">
                    {node.kind.toUpperCase()}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-[20px] mb-3">
                  {node.label}
                </h3>

                <div className="micro-xs mb-1">FUNCTION</div>
                <p className="text-[12px] text-[var(--color-ink-dim)] mb-3 leading-relaxed">
                  {node.fn}
                </p>

                <div className="micro-xs mb-1">MARKET</div>
                <p className="mono text-[12px] text-[var(--color-ink)] mb-3">
                  {node.market}
                </p>

                <div className="micro-xs mb-1 text-[var(--color-amber)]">BOTTLENECK</div>
                <p className="text-[12px] text-[var(--color-amber-dim)] mb-3 leading-relaxed">
                  {node.bottleneck}
                </p>

                <div className="micro-xs mb-1.5">INDUSTRIES</div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {node.industries.map((ind) => (
                    <span
                      key={ind}
                      className="micro-xs border border-[var(--color-line)] px-1.5 py-0.5 text-[var(--color-ink-dim)]"
                    >
                      {ind}
                    </span>
                  ))}
                </div>

                <div className="micro-xs mb-1.5">OPERATORS</div>
                <div className="flex flex-wrap gap-1.5">
                  {node.companyIds.map((cid) => {
                    const c = COMPANY_MAP[cid]
                    if (!c) return null
                    return (
                      <button
                        key={cid}
                        onClick={() => setState({ overlayCompanyId: cid })}
                        className="micro-xs border border-[var(--color-line)] px-1.5 py-0.5 text-[var(--color-ink-dim)] hover:border-[var(--color-amber-dim)] hover:text-[var(--color-ink)] transition-colors"
                      >
                        {c.name}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
