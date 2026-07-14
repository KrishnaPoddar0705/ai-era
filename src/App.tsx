import { useEffect, useRef } from 'react'
import { Scene } from './three/Scene'
import { Header } from './components/Header'
import { Rail } from './components/Rail'
import { IntelPanel } from './components/IntelPanel'
import { Inspector } from './components/Inspector'
import { Dossier } from './components/Dossier'
import { Footer } from './components/Footer'
import { HeroCopy } from './components/HeroCopy'
import { Blueprint } from './components/Blueprint'
import { ValueChain } from './components/ValueChain'
import { initExperience, getNarrativeTrackHeight } from './anim/experience'

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!rootRef.current) return
    return initExperience(rootRef.current)
  }, [])

  const trackVh = getNarrativeTrackHeight() * 100

  return (
    <div ref={rootRef} className="grain vignette">
      {/* ---- fixed cinematic console ---- */}
      <div className="fixed inset-0 z-0 bg-[var(--color-void)] eng-grid" />
      <div className="fixed inset-0 z-10">
        <Scene />
      </div>

      <Header />
      <Rail />
      <IntelPanel />
      <HeroCopy />
      <Inspector />
      <Footer />
      <Dossier />

      {/* ---- invisible track that drives the deconstruction ---- */}
      <div className="narrative-track relative" style={{ height: `${trackVh}vh` }} />

      {/* ---- in-flow document sections ---- */}
      <Blueprint />
      <ValueChain />
    </div>
  )
}
