import { vi } from '@/i18n'
import { CELEBRATE_RARITIES, CONFETTI_RARITY } from '@/features/gacha/constants'
import { Confetti } from '@/features/gacha/components/reel/Confetti'
import { ReelTrail } from '@/features/gacha/components/reel/ReelTrail'
import { ReelStrip } from '@/features/gacha/components/reel/ReelStrip'
import { useReel } from '@/features/gacha/hooks/useReel'
import { useSpinFx } from '@/features/gacha/hooks/useSpinFx'
import type { ReelStrip as Strip } from '@/features/gacha/services/reel'
import { bestOf } from '@/features/gacha/services/gachaMath'
import { activeStages, stepOf, type Step } from '@/features/gacha/services/stages'
import type { Food, PullOutcome } from '@/features/gacha/types'

interface ReelProps {
  pool: readonly Food[]
  /** Món đích của lượt đang quay; null = không quay. */
  target: Food | null
  results: readonly PullOutcome[]
}

const finalStep = (strip: Strip): Step | null => (strip.stage === 'step' ? (strip.items.at(-1) ?? null) : null)

export const Reel = ({ pool, target, results }: ReelProps) => {
  const reel = useReel(pool, target)
  const best = bestOf(results)
  useSpinFx(reel, target ? null : (best?.food ?? null))

  if (target) {
    const strip = reel?.strips[reel.current]
    const locked = reel
      ? reel.strips
          .slice(0, reel.current)
          .map(finalStep)
          .filter((s) => s !== null)
      : []
    const rolling = strip?.stage === 'step' ? (strip.items.at(-1) as Step) : undefined
    // Dải món cuối của một lượt hiếm: rung khung để "nhá hàng".
    const tease = strip?.stage === 'dish' && CELEBRATE_RARITIES.includes(target.rarity)
    return (
      <div className={`reel reel--spinning ${tease ? 'reel--tease' : ''}`} aria-busy="true">
        <ReelTrail locked={locked} />
        {strip && reel && <ReelStrip key={reel.current} strip={strip} durationMs={reel.stripMs} />}
        <span className="visually-hidden" aria-live="polite">
          {rolling ? vi.machine.stage[rolling.kind] : vi.machine.stage.dish}
        </span>
      </div>
    )
  }

  if (best) {
    // Chỉ hiện các bước thật sự đã quay (bước 1 lựa chọn bị bỏ qua).
    const trail = activeStages(pool, best.food).map((s) => stepOf(s.kind, best.food) as Step)
    const celebrate = CELEBRATE_RARITIES.includes(best.food.rarity)
    return (
      <div
        className={`reel reel--done rarity--${best.food.rarity} ${celebrate ? 'reel--celebrate' : ''}`}
        role="status"
      >
        {best.food.rarity === CONFETTI_RARITY && <Confetti />}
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
