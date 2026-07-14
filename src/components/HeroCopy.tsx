export function HeroCopy() {
  return (
    <>
      <div className="hero-copy fixed inset-0 z-20 flex flex-col items-center justify-center pointer-events-none px-6">
        <div className="text-center max-w-3xl">
          <div className="micro mb-4 text-[var(--color-amber-dim)]">
            INTERACTIVE TEARDOWN · 07 STRATA · 36 OPERATORS
          </div>
          <h1 className="font-display font-bold leading-[0.95] tracking-tight text-[clamp(40px,8vw,104px)]">
            THE AI STACK,
            <br />
            <span className="text-[var(--color-ink-dim)]">DECONSTRUCTED</span>
          </h1>
          <p className="mt-6 text-[14px] md:text-[15px] leading-relaxed text-[var(--color-ink-dim)] max-w-xl mx-auto">
            From purified silicon to frontier models and end markets — an x-ray
            of the machine, and the industry, behind artificial intelligence.
            Scroll to pull it apart, layer by layer.
          </p>
        </div>
      </div>

      <div className="scroll-hint opacity-0 fixed bottom-16 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 pointer-events-none">
        <span className="micro">SCROLL TO DECONSTRUCT</span>
        <span className="text-[var(--color-amber)] text-lg blink">↓</span>
      </div>
    </>
  )
}
