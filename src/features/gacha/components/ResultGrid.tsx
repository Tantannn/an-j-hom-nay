import { vi } from '@/i18n'
import { FoodCard } from '@/features/gacha/components/FoodCard'
import type { PullOutcome } from '@/features/gacha/types'

interface ResultGridProps {
  results: readonly PullOutcome[]
}

export function ResultGrid({ results }: ResultGridProps) {
  if (results.length === 0) return null
  const single = results.length === 1

  return (
    <section className="results" aria-live="polite">
      <h2 className="results__title">
        {single ? vi.result.heading : vi.result.headingMany(results.length)}
      </h2>
      {single ? (
        <FoodCard food={results[0].food} isNew={results[0].isNew} size="lg" />
      ) : (
        <div className="results__grid">
          {results.map((r, i) => (
            <FoodCard key={`${r.food.id}-${i}`} food={r.food} isNew={r.isNew} size="sm" index={i} />
          ))}
        </div>
      )}
    </section>
  )
}
