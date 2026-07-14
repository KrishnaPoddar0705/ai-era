import { useSyncExternalStore } from 'react'
import type { PartId, LayerId } from '../data/types'

export type Mode = 'scroll' | 'dock'

export interface AppState {
  mode: Mode
  activeLayer: number // 1..N
  hoveredPart: PartId | null
  selectedPart: PartId | null
  overlayCompanyId: string | null
  bootDone: boolean
}

let state: AppState = {
  mode: 'scroll',
  activeLayer: 1,
  hoveredPart: null,
  selectedPart: null,
  overlayCompanyId: null,
  bootDone: false,
}

const listeners = new Set<() => void>()

function emit() {
  for (const l of listeners) l()
}

export function setState(patch: Partial<AppState>) {
  let changed = false
  for (const k in patch) {
    // @ts-expect-error index
    if (state[k] !== patch[k]) changed = true
  }
  if (!changed) return
  state = { ...state, ...patch }
  emit()
}

export function getState(): AppState {
  return state
}

function subscribe(cb: () => void) {
  listeners.add(cb)
  return () => listeners.delete(cb)
}

export function useStore(): AppState {
  return useSyncExternalStore(subscribe, getState, getState)
}

export function useSelector<T>(sel: (s: AppState) => T): T {
  return useSyncExternalStore(
    subscribe,
    () => sel(state),
    () => sel(state),
  )
}

export type { PartId, LayerId }
