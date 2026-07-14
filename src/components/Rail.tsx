import { useSelector } from '../anim/store'
import { goToLayer } from '../anim/experience'
import { LAYERS } from '../data/layers'

export function Rail() {
  const active = useSelector((s) => s.activeLayer)

  return (
    <nav className="fixed left-5 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-1.5">
      {LAYERS.map((l) => {
        const isActive = l.index === active
        return (
          <button
            key={l.id}
            onClick={() => goToLayer(l.index)}
            className="rail-item opacity-0 group flex items-center gap-3 text-left"
          >
            <span
              className={`mono text-[11px] tabular-nums transition-colors ${
                isActive ? 'text-[var(--color-amber)]' : 'text-[var(--color-ink-faint)]'
              }`}
            >
              {String(l.index).padStart(2, '0')}
            </span>
            <span
              className={`h-px transition-all duration-500 ${
                isActive
                  ? 'w-8 bg-[var(--color-amber)]'
                  : 'w-4 bg-[var(--color-line-bright)] group-hover:w-6'
              }`}
            />
            <span
              className={`micro transition-colors max-w-[160px] truncate ${
                isActive
                  ? 'text-[var(--color-ink)]'
                  : 'text-[var(--color-ink-faint)] group-hover:text-[var(--color-ink-dim)]'
              }`}
            >
              {l.name}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
