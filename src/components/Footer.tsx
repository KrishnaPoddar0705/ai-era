import { useSelector } from '../anim/store'
import { LAYERS } from '../data/layers'
import { goToLayer } from '../anim/experience'

export function Footer() {
  const active = useSelector((s) => s.activeLayer)
  const layer = LAYERS[Math.min(active, LAYERS.length) - 1]

  return (
    <footer className="hud-fade opacity-0 fixed bottom-0 left-0 right-0 z-30 px-5 py-3 flex items-end justify-between pointer-events-none">
      <div className="flex items-center gap-4 pointer-events-auto">
        <span className="micro">DECONSTRUCTION</span>
        <div className="flex items-center gap-1">
          {LAYERS.map((l) => (
            <button
              key={l.id}
              onClick={() => goToLayer(l.index)}
              className={`h-3 w-3 flex items-center justify-center transition-colors ${
                l.index <= active ? 'text-[var(--color-amber)]' : 'text-[var(--color-line-bright)]'
              }`}
              aria-label={l.name}
            >
              <span className="block h-2 w-px bg-current" />
            </button>
          ))}
        </div>
        <span className="mono text-[11px] text-[var(--color-ink-dim)]">
          {String(active).padStart(2, '0')} / {String(LAYERS.length).padStart(2, '0')}
        </span>
      </div>

      <div className="hidden sm:block text-right">
        <div className="micro-xs mb-0.5">ACTIVE STRATUM</div>
        <div className="mono text-[12px] text-[var(--color-ink)]">{layer.name}</div>
      </div>
    </footer>
  )
}
