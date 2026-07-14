import { useEffect, type RefObject } from 'react'
import { animate, stagger } from 'animejs'

export function useStaggerIn(
  ref: RefObject<HTMLElement | null>,
  selector: string,
  dep: unknown,
) {
  useEffect(() => {
    const root = ref.current
    if (!root) return
    const els = root.querySelectorAll(selector)
    if (!els.length) return
    animate(els, {
      opacity: [0, 1],
      translateY: [10, 0],
      duration: 520,
      delay: stagger(45),
      ease: 'outExpo',
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dep])
}
