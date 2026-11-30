import type { CSSProperties } from 'react'
import { stepLabel } from '@/features/gacha/components/reel/stepLabel'
import type { ReelStrip as Strip } from '@/features/gacha/services/reel'

interface ReelStripProps {
  strip: Strip
  durationMs: number
}

const labelsOf = (strip: Strip) =>
  strip.stage === 'step' ? strip.items.map(stepLabel) : strip.items.map((f) => ({ emoji: f.emoji, text: f.name }))

/** Dải cuộn dọc kiểu máy slot, chậm dần và dừng ở mục cuối (giữa khung). */
export const ReelStrip = ({ strip, durationMs }: ReelStripProps) => {
  const labels = labelsOf(strip)
  // Thêm mục đầu sau mục đích (dải vòng) để hàng dưới khung không trống khi dừng.
  const items = [...labels, labels[0]]
  const style = { '--n': labels.length, '--duration': `${durationMs}ms` } as CSSProperties

  return (
    <div className="reel-strip" style={style} aria-hidden="true">
      <ul className="reel-strip__track">
        {items.map((item, i) => (
          <li key={i} className="reel-strip__row">
            <span className="reel-strip__emoji">{item.emoji}</span>
            <span className="reel-strip__text">{item.text}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
