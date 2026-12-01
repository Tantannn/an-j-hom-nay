import { vi } from '@/i18n'
import { ConfettiBurst } from '@/features/gacha/components/celebration'
import { DishBrowser } from '@/features/gacha/components/browser'
import { FilterBar } from '@/features/gacha/components/FilterBar'
import { HistoryPanel } from '@/features/gacha/components/HistoryPanel'
import { Lever, PullControls, SoundToggle } from '@/features/gacha/components/controls'
import { Reel } from '@/features/gacha/components/reel'
import { ResultGrid } from '@/features/gacha/components/ResultGrid'
import { FOODS } from '@/features/gacha/data'
import { useFoodFilter } from '@/features/gacha/hooks/useFoodFilter'
import { useGacha } from '@/features/gacha/hooks/useGacha'
import { bestOf } from '@/features/gacha/services/gachaMath'
import { countByCategory, filterFoods, normalizeFilter } from '@/features/gacha/services/filter'
import '@/features/gacha/gacha.css'

const LIGHTS = Array.from({ length: 14 }, (_, i) => i)

export const GachaMachine = () => {
  const { filter: rawFilter, setFilter } = useFoodFilter()
  // URL có thể chứa loại món không còn món nào sau khi đổi ẩm thực — chuẩn hoá mỗi lần.
  const filter = normalizeFilter(FOODS, rawFilter)
  const pool = filterFoods(FOODS, filter)
  const categoryCounts = countByCategory(FOODS, filter)
  const gacha = useGacha(pool)
  const best = bestOf(gacha.results)

  return (
    <div className="gacha">
      <FilterBar
        filter={filter}
        categoryCounts={categoryCounts}
        poolSize={pool.length}
        disabled={gacha.spinning}
        onChange={(next) => setFilter(normalizeFilter(FOODS, next))}
      >
        <DishBrowser pool={pool} collected={gacha.collected} />
      </FilterBar>

      <section className={`machine ${gacha.spinning ? 'machine--spinning' : ''}`} aria-label={vi.machine.label}>
        <div className="machine__marquee">
          <div className="machine__lights" aria-hidden="true">
            {LIGHTS.map((i) => (
              <span key={i} className="machine__light" />
            ))}
          </div>
          <p className="machine__title">{vi.machine.marquee}</p>
          <SoundToggle />
        </div>
        <div className="machine__body">
          <div className="machine__window">
            <Reel pool={pool} target={gacha.target} results={gacha.results} />
          </div>
          <Lever disabled={gacha.spinning || pool.length === 0} onPull={() => gacha.spin(1)} />
        </div>
        {pool.length === 0 ? (
          <p className="machine__empty" role="alert">
            {vi.machine.empty}
          </p>
        ) : (
          <PullControls
            pity={gacha.pity}
            collectedCount={gacha.collected.length}
            totalCount={FOODS.length}
            disabled={gacha.spinning}
            onSpin={gacha.spin}
          />
        )}
      </section>

      <ResultGrid results={gacha.results} />
      {/* key = thời điểm lượt quay → mỗi lượt mới bắn lại; món thường không có pháo. */}
      {best && <ConfettiBurst key={gacha.history[0]?.at} rarity={best.food.rarity} />}
      <HistoryPanel history={gacha.history} onReset={gacha.reset} />
    </div>
  )
}
