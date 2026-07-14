import { useEffect, useRef } from 'react'
import { useSelector, setState } from '../anim/store'
import { COMPANY_MAP } from '../data/companies'
import { LAYER_MAP } from '../data/layers'
import { useStaggerIn } from './useStaggerIn'

export function Dossier() {
  const id = useSelector((s) => s.overlayCompanyId)
  const ref = useRef<HTMLDivElement>(null)
  useStaggerIn(ref, '.dos-row', id)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setState({ overlayCompanyId: null })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  if (!id) return null
  const c = COMPANY_MAP[id]
  if (!c) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-6"
      onClick={() => setState({ overlayCompanyId: null })}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div
        ref={ref}
        className="framed relative w-[440px] max-w-full p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="corner-tick-tr" />
        <span className="corner-tick-bl" />

        <div className="dos-row flex items-center justify-between mb-4">
          <span className="micro">COMPANY DOSSIER</span>
          <button
            onClick={() => setState({ overlayCompanyId: null })}
            className="micro hover:text-[var(--color-amber)] transition-colors"
          >
            ESC ✕
          </button>
        </div>

        <div className="dos-row flex items-baseline gap-3 mb-1">
          <h3 className="font-display font-bold text-[26px] leading-none">{c.name}</h3>
          {c.ticker && (
            <span className="mono text-[13px] text-[var(--color-amber)]">{c.ticker}</span>
          )}
        </div>

        <div className="dos-row flex gap-5 mb-4 mt-2">
          <div>
            <div className="micro-xs mb-0.5">HQ</div>
            <div className="mono text-[12px] text-[var(--color-ink-dim)]">{c.hq}</div>
          </div>
          <div>
            <div className="micro-xs mb-0.5">EST</div>
            <div className="mono text-[12px] text-[var(--color-ink-dim)]">{c.founded}</div>
          </div>
        </div>

        <div className="dos-row hairline my-4" />

        <p className="dos-row text-[13px] leading-relaxed text-[var(--color-ink-dim)] mb-4">
          {c.blurb}
        </p>

        <div className="dos-row micro mb-1.5">FLAGSHIP</div>
        <p className="dos-row font-display text-[14px] text-[var(--color-ink)] mb-4">
          {c.flagship}
        </p>

        <div className="dos-row micro mb-2">STACK POSITION</div>
        <div className="dos-row flex flex-wrap gap-1.5">
          {c.segments.map((sid) => (
            <span
              key={sid}
              className="micro-xs border border-[var(--color-amber-dim)] px-2 py-1 text-[var(--color-amber)]"
            >
              {String(LAYER_MAP[sid].index).padStart(2, '0')} · {LAYER_MAP[sid].name}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
