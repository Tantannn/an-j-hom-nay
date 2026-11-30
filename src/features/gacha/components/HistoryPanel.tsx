import { vi } from '@/i18n'
import { FOOD_BY_ID } from '@/features/gacha/data'
import type { HistoryEntry } from '@/features/gacha/types'

interface HistoryPanelProps {
  history: readonly HistoryEntry[]
  onReset: () => void
}

const timeFormat = new Intl.DateTimeFormat('vi-VN', {
  hour: '2-digit',
  minute: '2-digit',
  day: '2-digit',
  month: '2-digit',
})

export function HistoryPanel({ history, onReset }: HistoryPanelProps) {
  function handleReset() {
    if (window.confirm(vi.history.confirmClear)) onReset()
  }

  return (
    <details className="history">
      <summary className="history__summary">
        📜 {vi.history.title} ({history.length})
      </summary>
      {history.length === 0 ? (
        <p className="history__empty">{vi.history.empty}</p>
      ) : (
        <>
          <ol className="history__list">
            {history.map((h, i) => {
              const food = FOOD_BY_ID.get(h.foodId)
              if (!food) return null
              return (
                <li key={`${h.at}-${i}`} className={`history__item rarity--${food.rarity}`}>
                  <span aria-hidden="true">{food.emoji}</span>
                  <span className="history__name">{food.name}</span>
                  <span className="history__rarity">{vi.rarity[food.rarity]}</span>
                  <time className="history__time" dateTime={new Date(h.at).toISOString()}>
                    {timeFormat.format(h.at)}
                  </time>
                </li>
              )
            })}
          </ol>
          <button type="button" className="btn btn--ghost" onClick={handleReset}>
            🗑️ {vi.history.clear}
          </button>
        </>
      )}
    </details>
  )
}
