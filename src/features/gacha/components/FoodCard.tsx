import type { CSSProperties } from 'react'
import { vi } from '@/i18n'
import { rankOf } from '@/features/gacha/services/gachaMath'
import type { Food } from '@/features/gacha/types'

interface FoodCardProps {
  food: Food
  isNew: boolean
  size: 'lg' | 'sm'
  index?: number
}

const mapsUrl = (name: string) => `https://www.google.com/maps/search/${encodeURIComponent(name)}`
const recipeUrl = (name: string) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(`cách nấu ${name}`)}`

export const FoodCard = ({ food, isNew, size, index = 0 }: FoodCardProps) => {
  const stars = rankOf(food.rarity) + 1
  const style = { '--i': index } as CSSProperties

  return (
    <article className={`food-card food-card--${size} rarity--${food.rarity}`} style={style}>
      {isNew && <span className="food-card__new">{vi.result.isNew}</span>}
      <span className="food-card__emoji" aria-hidden="true">
        {food.emoji}
      </span>
      <p className="food-card__rarity">
        <span aria-label={vi.result.stars(stars)}>{'★'.repeat(stars)}</span> {vi.rarity[food.rarity]}
      </p>
      <h3 className="food-card__name">{food.name}</h3>
      <p className="food-card__meta">
        {food.country === 'viet-nam' ? vi.region[food.region] : vi.country[food.country]} ·{' '}
        {vi.category[food.category]}
      </p>
      {food.homeCook && <span className="food-card__home-cook">🍳 {vi.result.homeCook}</span>}
      {size === 'lg' && (
        <>
          <p className="food-card__desc">{food.desc}</p>
          <div className="food-card__links">
            <a className="food-card__link" href={mapsUrl(food.name)} target="_blank" rel="noreferrer">
              📍 {vi.result.findNearby}
            </a>
            {food.homeCook && (
              <a className="food-card__link" href={recipeUrl(food.name)} target="_blank" rel="noreferrer">
                👩‍🍳 {vi.result.recipe}
              </a>
            )}
          </div>
        </>
      )}
    </article>
  )
}
