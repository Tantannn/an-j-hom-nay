import { vi } from '@/i18n'
import { ReelTrail } from '@/features/gacha/components/reel/ReelTrail'
import { stepLabel } from '@/features/gacha/components/reel/stepLabel'
import { useReel } from '@/features/gacha/hooks/useReel'
import { bestOf } from '@/features/gacha/services/gachaMath'
import { activeStages, stepOf, type Step } from '@/features/gacha/services/stages'
import type { Food, PullOutcome } from '@/features/gacha/types'

interface ReelProps {
  pool: readonly Food[]
  /** Món đích của lượt đang quay; null = không quay. */
  target: Food | null
  results: readonly PullOutcome[]
}

export const Reel = ({ pool, target, results }: ReelProps) => {
  const frame = useReel(pool, target)
  const best = bestOf(results)

  if (target) {
    const main = frame?.stage === 'step' ? stepLabel(frame.rolling) : null
    return (
      <div className="reel reel--spinning" aria-busy="true">
        {frame && <ReelTrail locked={frame.locked} rolling={frame.stage === 'step' ? frame.rolling : undefined} />}
        <span className="reel__emoji" aria-hidden="true">
          {main?.emoji ?? (frame?.stage === 'dish' ? frame.food.emoji : '🎰')}
        </span>
        <span className="reel__name">
          {main?.text ?? (frame?.stage === 'dish' ? frame.food.name : vi.machine.spinning)}
        </span>
        <span className="reel__hint">
          {frame?.stage === 'step' ? vi.machine.stage[frame.rolling.kind] : vi.machine.stage.dish}
        </span>
      </div>
    )
  }

  if (best) {
    // Chỉ hiện các bước thật sự đã quay (bước 1 lựa chọn bị bỏ qua).
    const trail = activeStages(pool, best.food).map((s) => stepOf(s.kind, best.food) as Step)
    return (
      <div className={`reel reel--done rarity--${best.food.rarity}`} role="status">
        <ReelTrail locked={trail} />
        <span className="reel__emoji" aria-hidden="true">
          {best.food.emoji}
        </span>
        <span className="reel__name">{best.food.name}</span>
        <span className="reel__rarity">{vi.rarity[best.food.rarity]}</span>
      </div>
    )
  }

  return (
    <div className="reel reel--idle">
      <span className="reel__emoji" aria-hidden="true">
        🎰
      </span>
      <span className="reel__name">{vi.machine.idle}</span>
      <span className="reel__hint">{vi.machine.idleHint}</span>
    </div>
  )
}
