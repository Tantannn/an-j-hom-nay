import type { CSSProperties } from 'react'
import { vi } from '@/i18n'
import { MULTI_GUARANTEE, MULTI_PULL, PITY_LIMIT } from '@/features/gacha/constants'

interface PullControlsProps {
  pity: number
  collectedCount: number
  totalCount: number
  disabled: boolean
  onSpin: (count: number) => void
}

export function PullControls({ pity, collectedCount, totalCount, disabled, onSpin }: PullControlsProps) {
  const pityStyle = { '--fill': pity / PITY_LIMIT } as CSSProperties
  const collectionStyle = { '--fill': collectedCount / totalCount } as CSSProperties

  return (
    <div className="pull-controls">
      <div className="pull-controls__buttons">
        <button type="button" className="btn btn--primary" disabled={disabled} onClick={() => onSpin(1)}>
          🎲 {vi.pull.one}
        </button>
        <button type="button" className="btn btn--gold" disabled={disabled} onClick={() => onSpin(MULTI_PULL)}>
          🧧 {vi.pull.many(MULTI_PULL)}
        </button>
      </div>
      <p className="pull-controls__hint">{vi.pull.guarantee(MULTI_PULL, vi.rarity[MULTI_GUARANTEE])}</p>

      <dl className="stats">
        <div className="stat">
          <dt>{vi.pull.pity}</dt>
          <dd>
            {pity}/{PITY_LIMIT}
          </dd>
          <div className="meter" style={pityStyle} aria-hidden="true" />
          <p className="stat__hint">{vi.pull.pityHint(PITY_LIMIT - pity)}</p>
        </div>
        <div className="stat">
          <dt>{vi.pull.collection}</dt>
          <dd>
            {collectedCount}/{totalCount}
          </dd>
          <div className="meter meter--collection" style={collectionStyle} aria-hidden="true" />
        </div>
      </dl>
    </div>
  )
}
