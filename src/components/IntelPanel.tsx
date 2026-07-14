import { useRef } from 'react'
import { useSelector, setState } from '../anim/store'
import { LAYERS } from '../data/layers'
import { COMPANY_MAP } from '../data/companies'
import { MATERIAL_MAP } from '../data/materials'
import { useStaggerIn } from './useStaggerIn'

export function IntelPanel() {
  const active = useSelector((s) => s.activeLayer)
  const ref = useRef<HTMLDivElement>(null)
  const layer = LAYERS[Math.min(active, LAYERS.length) - 1]
  useStaggerIn(ref, '.intel-row', layer.id)

  return (
    <aside className="fixed right-5 top-1/2 -translate-y-1/2 z-30 w-[340px] max-w-[38vw] hidden md:block">
      <div ref={ref} className="framed p-5">
        <span className="corner-tick-tr" />
        <span className="corner-tick-bl" />

        <div className="intel-row flex items-center justify-between mb-3">
          <span className="micro">LAYER FILE</span>
          <span className="mono text-[11px] text-[var(--color-amber)]">
            {String(layer.index).padStart(2, '0')} / {String(LAYERS.length).padStart(2, '0')}
          </span>
        </div>

        <h2 className="intel-row font-display font-semibold text-[22px] leading-tight mb-1">
          {layer.name}
        </h2>
        <p className="intel-row micro text-[var(--color-amber-dim)] mb-3 normal-case tracking-wide">
          {layer.tagline}
        </p>

        <div className="intel-row hairline my-3" />

        <p className="intel-row text-[12.5px] leading-relaxed text-[var(--color-ink-dim)] mb-4">
          {layer.narrative}
        </p>

        <div className="intel-row micro mb-2">KEY FIGURES</div>
        <div className="intel-row grid grid-cols-3 gap-2 mb-4">
          {layer.metrics.map((m, i) => (
            <div key={i} className="border border-[var(--color-line)] p-2">
              <div className="font-display font-bold text-[15px] text-[var(--color-ink)] leading-none mb-1">
                {m.value}
              </div>
              <div className="micro-xs leading-tight">{m.unit}</div>
              <div className="micro-xs mt-1 text-[var(--color-ink-faint)] leading-tight normal-case tracking-normal">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        {layer.materialIds && layer.materialIds.length > 0 && (
          <>
            <div className="intel-row micro mb-2">CRITICAL MATERIALS</div>
            <div className="intel-row flex flex-wrap gap-1.5 mb-4">
              {layer.materialIds.map((mid) => (
                <span
                  key={mid}
                  className="micro-xs border border-[var(--color-line)] px-1.5 py-1 text-[var(--color-ink-dim)]"
                >
                  {MATERIAL_MAP[mid]?.name ?? mid}
                </span>
              ))}
            </div>
          </>
        )}

        <div className="intel-row micro mb-2">OPERATORS</div>
        <div className="intel-row flex flex-wrap gap-1.5">
          {layer.companyIds.map((cid) => {
            const c = COMPANY_MAP[cid]
            if (!c) return null
            return (
              <button
                key={cid}
                onClick={() => setState({ overlayCompanyId: cid })}
                className="micro-xs border border-[var(--color-line)] px-1.5 py-1 text-[var(--color-ink-dim)] hover:border-[var(--color-amber-dim)] hover:text-[var(--color-ink)] transition-colors"
              >
                {c.name}
                {c.ticker ? ` · ${c.ticker}` : ''}
              </button>
            )
          })}
        </div>
      </div>
    </aside>
  )
}
