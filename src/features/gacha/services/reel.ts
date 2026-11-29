import { pickOne, type Rng } from '@/features/gacha/services/random'
import { activeStages, narrow, stepOf, type Step } from '@/features/gacha/services/stages'
import type { Food } from '@/features/gacha/types'

/** Một khung hình: các bước đã chốt + bước đang quay (giá trị ngẫu nhiên), hoặc đang quay món. */
export type ReelFrame =
  | { stage: 'step'; locked: Step[]; rolling: Step }
  | { stage: 'dish'; locked: Step[]; food: Food }

/** Thời gian chia đều cho các bước cần quay + bước món cuối cùng. */
export const reelFrame = (pool: readonly Food[], target: Food, elapsed: number, total: number, rng: Rng): ReelFrame => {
  const stages = activeStages(pool, target)
  const slot = Math.min(Math.floor(elapsed / (total / (stages.length + 1))), stages.length)
  const locked = stages.slice(0, slot).map((s) => stepOf(s.kind, target) as Step)

  if (slot < stages.length) {
    const { kind, options } = stages[slot]
    return { stage: 'step', locked, rolling: { kind, value: pickOne(options, rng) } as Step }
  }
  const finalists = stages.reduce<readonly Food[]>(
    (foods, s) => narrow(s.kind, foods, String(stepOf(s.kind, target)?.value)),
    pool,
  )
  return { stage: 'dish', locked, food: pickOne(finalists.length ? finalists : [target], rng) }
}
