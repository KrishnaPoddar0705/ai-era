import { useRef } from 'react'
import { useSelector, setState } from '../anim/store'
import { COMPONENT_MAP } from '../data/components'
import { COMPANY_MAP } from '../data/companies'
import { MATERIAL_MAP } from '../data/materials'
import { useStaggerIn } from './useStaggerIn'

export function Inspector() {
  const selected = useSelector((s) => s.selectedPart)
  const ref = useRef<HTMLDivElement>(null)
  useStaggerIn(ref, '.insp-row', selected)

  if (!selected) return null
  const c = COMPONENT_MAP[selected]

  return (
    <div className="fixed left-5 bottom-5 z-40 w-[330px] max-w-[80vw]">
      <div ref={ref} className="framed p-4">
        <span className="corner-tick-tr" />
        <span className="corner-tick-bl" />

        <div className="insp-row flex items-center justify-between mb-2">
          <span className="micro">COMPONENT FILE</span>
          <span className="mono text-[11px] text-[var(--color-amber)]">{c.index}</span>
        </div>

        <h3 className="insp-row font-display font-semibold text-[18px] leading-tight mb-2">
          {c.name}
        </h3>

        <p className="insp-row text-[12px] leading-relaxed text-[var(--color-ink-dim)] mb-3">
          {c.description}
        </p>

        <div className="insp-row grid grid-cols-3 gap-2 mb-3">
          {c.stats.map((s, i) => (
            <div key={i} className="border border-[var(--color-line)] p-1.5">
              <div className="mono text-[12px] text-[var(--color-ink)] leading-none mb-1">
                {s.value}
              </div>
              <div className="micro-xs leading-tight normal-case tracking-normal">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        <div className="insp-row micro mb-1.5">BILL OF MATERIALS</div>
        <div className="insp-row flex flex-wrap gap-1.5 mb-3">
          {c.materials.map((mid) => (
            <span
              key={mid}
              className="micro-xs border border-[var(--color-line)] px-1.5 py-0.5 text-[var(--color-ink-dim)]"
            >
              {MATERIAL_MAP[mid]?.name ?? mid}
            </span>
          ))}
        </div>

        <div className="insp-row micro mb-1.5">KEY SUPPLIERS</div>
        <div className="insp-row flex flex-wrap gap-1.5 mb-3">
          {c.keySuppliers.map((cid) => {
            const co = COMPANY_MAP[cid]
            if (!co) return null
            return (
              <button
                key={cid}
                onClick={() => setState({ overlayCompanyId: cid })}
                className="micro-xs border border-[var(--color-line)] px-1.5 py-0.5 text-[var(--color-ink-dim)] hover:border-[var(--color-amber-dim)] hover:text-[var(--color-ink)] transition-colors"
              >
                {co.name}
              </button>
            )
          })}
        </div>

        <button
          onClick={() => setState({ selectedPart: null })}
          className="insp-row micro w-full border border-[var(--color-line)] py-1.5 hover:border-[var(--color-amber-dim)] hover:text-[var(--color-ink)] transition-colors"
        >
          CLOSE FILE
        </button>
      </div>
    </div>
  )
}
