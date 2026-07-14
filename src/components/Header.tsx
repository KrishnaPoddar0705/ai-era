import { useEffect, useState } from 'react'
import { useSelector } from '../anim/store'
import { setMode } from '../anim/experience'

const WORDMARK = 'AISTACK'

function useUTC() {
  const [t, setT] = useState('')
  useEffect(() => {
    const fmt = () => {
      const d = new Date()
      const p = (n: number) => String(n).padStart(2, '0')
      setT(
        `${p(d.getUTCHours())}:${p(d.getUTCMinutes())}:${p(d.getUTCSeconds())} UTC`,
      )
    }
    fmt()
    const id = setInterval(fmt, 1000)
    return () => clearInterval(id)
  }, [])
  return t
}

export function Header() {
  const mode = useSelector((s) => s.mode)
  const utc = useUTC()

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-5 py-3 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="boot-rule origin-left h-px w-8 bg-[var(--color-line-bright)]" />
        <div className="flex items-baseline gap-3">
          <span
            className="font-display font-bold tracking-tight text-[18px] leading-none"
            aria-label={WORDMARK}
          >
            {WORDMARK.split('').map((c, i) => (
              <span key={i} className="wordmark-char inline-block">
                {c}
              </span>
            ))}
          </span>
          <span className="micro-xs hud-fade opacity-0 hidden sm:inline">
            // AI SECTOR DECONSTRUCTION
          </span>
        </div>
      </div>

      <div className="hud-fade opacity-0 flex items-center gap-5">
        <span className="micro hidden md:inline">{utc}</span>
        <span className="micro hidden lg:inline text-[var(--color-ink-faint)]">
          DWG-AI // REV C
        </span>
        <button
          onClick={() => setMode(mode === 'dock' ? 'scroll' : 'dock')}
          className="framed px-3 py-1.5 flex items-center gap-2 hover:border-[var(--color-amber-dim)] transition-colors"
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              mode === 'dock' ? 'bg-[var(--color-amber)]' : 'bg-[var(--color-ink-faint)]'
            }`}
          />
          <span className="micro">{mode === 'dock' ? 'DOCKED' : 'DOCK'}</span>
        </button>
      </div>

      <div className="boot-rule origin-right absolute top-3 right-0 h-px w-0" />
    </header>
  )
}
