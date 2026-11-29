import { vi } from '@/i18n'
import { stepLabel } from '@/features/gacha/components/reel/stepLabel'
import type { Step } from '@/features/gacha/services/stages'

interface ReelTrailProps {
  locked: readonly Step[]
  /** Bước đang quay (chưa chốt), hiện nét đứt ở cuối dải. */
  rolling?: Step
}

/** Dải "Châu Á › Nhật Bản › Bún • Phở • Mì" cho thấy các bước đã chốt. */
export const ReelTrail = ({ locked, rolling }: ReelTrailProps) => {
  const steps = rolling ? [...locked, rolling] : locked
  if (steps.length === 0) return null

  return (
    <ol className="reel-trail" aria-label={vi.machine.trail}>
      {steps.map((step, i) => {
        const { emoji, text } = stepLabel(step)
        const isRolling = rolling !== undefined && i === steps.length - 1
        return (
          <li key={step.kind} className={`reel-trail__step ${isRolling ? 'reel-trail__step--rolling' : ''}`}>
            <span aria-hidden="true">{emoji}</span> {text}
          </li>
        )
      })}
    </ol>
  )
}
