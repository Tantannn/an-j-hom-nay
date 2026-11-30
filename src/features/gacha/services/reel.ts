import { pickOne, type Rng } from '@/features/gacha/services/random'
import { activeStages, narrow, stepOf, type Step } from '@/features/gacha/services/stages'
import type { Food } from '@/features/gacha/types'

/** Một dải cuộn của máy quay; mục cuối luôn là giá trị đích. */
export type ReelStrip = { stage: 'step'; items: Step[] } | { stage: 'dish'; items: Food[] }

const randomRun = <T,>(options: readonly T[], length: number, last: T, rng: Rng): T[] => [
  ...Array.from({ length: length - 1 }, () => pickOne(options, rng)),
  last,
]

/** Mỗi bước cần quay (> 1 lựa chọn) một dải, cuối cùng là dải món trong các món khớp mọi bước. */
export const buildStrips = (pool: readonly Food[], target: Food, length: number, rng: Rng): ReelStrip[] => {
  const stages = activeStages(pool, target)
  const steps: ReelStrip[] = stages.map(({ kind, options }) => ({
    stage: 'step',
    items: randomRun(
      options.map((value) => ({ kind, value }) as Step),
      length,
      stepOf(kind, target) as Step,
      rng,
    ),
  }))
  const finalists = stages.reduce<readonly Food[]>(
    (foods, s) => narrow(s.kind, foods, String(stepOf(s.kind, target)?.value)),
    pool,
  )
  return [...steps, { stage: 'dish', items: randomRun(finalists.length ? finalists : [target], length, target, rng) }]
}

/** Dải đang quay tại thời điểm `elapsed`, thời gian chia đều cho `count` dải. */
export const stripAt = (elapsed: number, total: number, count: number): number =>
  Math.min(Math.floor(elapsed / (total / count)), count - 1)

/**
 * Thời điểm (ms) mỗi hàng đi qua khung giữa khi dải cuộn `rows` hàng theo easeOutCubic
 * p(t) = 1-(1-t)^3 (khớp CSS) ⇒ hàng k qua khung lúc t = 1-(1-k/rows)^(1/3).
 */
export const tickOffsets = (rows: number, durationMs: number, minGapMs: number): number[] => {
  const out: number[] = []
  for (let k = 1; k <= rows; k++) {
    const at = (1 - Math.cbrt(1 - k / rows)) * durationMs
    if (out.length === 0 || at - out[out.length - 1] >= minGapMs) out.push(at)
  }
  return out
}
