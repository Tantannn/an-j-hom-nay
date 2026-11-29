import { vi } from '@/i18n'
import type { DishGroup } from '@/features/gacha/services/browse'

interface DishListProps {
  groups: readonly DishGroup[]
  collected: ReadonlySet<string>
  /** Mở sẵn mọi nhóm (khi đang tìm kiếm hoặc chỉ có một nhóm). */
  expanded: boolean
}

export function DishList({ groups, collected, expanded }: DishListProps) {
  if (groups.length === 0) return <p className="dish-list__empty">{vi.browser.empty}</p>

  return (
    <div className="dish-list">
      {groups.map((g) => (
        <details key={`${g.category}-${expanded}`} className="dish-group" open={expanded}>
          <summary className="dish-group__summary">
            {vi.category[g.category]}
            <span className="dish-group__count">{vi.browser.count(g.foods.length)}</span>
          </summary>
          <ul className="dish-group__list">
            {g.foods.map((f) => {
              const owned = collected.has(f.id)
              return (
                <li key={f.id} className={`dish rarity--${f.rarity}`}>
                  <span className="dish__emoji" aria-hidden="true">
                    {f.emoji}
                  </span>
                  <span className="dish__body">
                    <span className="dish__name">{f.name}</span>
                    <span className="dish__desc">{f.desc}</span>
                  </span>
                  <span className="dish__rarity">
                    {f.homeCook && (
                      <span title={vi.result.homeCook} aria-label={vi.result.homeCook}>
                        🍳{' '}
                      </span>
                    )}
                    {vi.rarity[f.rarity]}
                  </span>
                  {owned && (
                    <span className="dish__owned" title={vi.browser.collected} aria-label={vi.browser.collected}>
                      ✓
                    </span>
                  )}
                </li>
              )
            })}
          </ul>
        </details>
      ))}
    </div>
  )
}
