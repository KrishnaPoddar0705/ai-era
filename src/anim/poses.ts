import type { PartId } from '../data/types'
import { COMPONENTS } from '../data/components'

export interface PartPose {
  t: number // 0 home -> 1 exploded
  dim: number // 0 bright -> 1 dimmed
}

// Born assembled+bright; boot animates from exploded to home visually,
// but the master timeline drives explosion afterward.
export const POSES: Record<PartId, PartPose> = Object.fromEntries(
  COMPONENTS.map((c) => [c.id, { t: 0, dim: 0 }]),
) as Record<PartId, PartPose>

export const SCENE_POSE = {
  camDolly: 0, // 1 = pulled back during boot
  keyLight: 1, // 0 = dark (boot start) -> 1 lit
  reveal: 1, // 0 = hidden -> 1 revealed
}

export function resetPosesForBoot() {
  for (const id in POSES) {
    POSES[id as PartId].t = 1
    POSES[id as PartId].dim = 0.5
  }
  SCENE_POSE.camDolly = 1
  SCENE_POSE.keyLight = 0
  SCENE_POSE.reveal = 0
}
