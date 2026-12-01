import type { CSSProperties } from 'react'
import { vi } from '@/i18n'
import { rankOf } from '@/features/gacha/services/gachaMath'
import {
  imageSearchUrl,
  mapsUrl,
  recipeVerbOf,
  shopeeFoodUrl,
  youtubeSearchUrl,
} from '@/features/gacha/services/links'
import { useDishPhoto } from '@/features/gacha/hooks/useDishPhoto'
import type { Food } from '@/features/gacha/types'
import { DishImage } from './DishImage'

interface FoodCardProps {
  food: Food
  isNew: boolean
  size: 'lg' | 'sm'
  index?: number
}

export const FoodCard = ({ food, isNew, size, index = 0 }: FoodCardProps) => {
  const stars = rankOf(food.rarity) + 1
  const verb = vi.result.recipeVerb[recipeVerbOf(food.category)]
  const style = { '--i': index } as CSSProperties
  const photo = useDishPhoto(food.id)

  return (
    <article className={`food-card food-card--${size} rarity--${food.rarity}`} style={style}>
      {isNew && <span className="food-card__new">{vi.result.isNew}</span>}
      <DishImage food={food} photo={photo} />
      <p className="food-card__rarity">
        <span aria-label={vi.result.stars(stars)}>{'★'.repeat(stars)}</span> {vi.rarity[food.rarity]}
      </p>
      <h3 className="food-card__name">{food.name}</h3>
      <p className="food-card__meta">
        {food.country === 'viet-nam' ? vi.region[food.region] : vi.country[food.country]} · {vi.category[food.category]}
      </p>
      {food.homeCook && <span className="food-card__home-cook">🍳 {vi.result.homeCook}</span>}
      {size === 'lg' && <p className="food-card__desc">{food.desc}</p>}
      {size === 'lg' && photo && (
        <a className="food-card__credit" href={photo.source} target="_blank" rel="noreferrer">
          {vi.result.photoCredit(photo.author, photo.license)}
        </a>
      )}
      <div className={`food-card__links ${food.homeCook ? 'food-card__links--cook-first' : ''}`}>
        <a className="food-card__link food-card__link--maps" href={mapsUrl(food.name)} target="_blank" rel="noreferrer">
          📍 {vi.result.findNearby}
        </a>
        <a
          className="food-card__link food-card__link--shopee"
          href={shopeeFoodUrl(food.name)}
          target="_blank"
          rel="noreferrer"
        >
          🛵 {vi.result.orderShopeeFood}
        </a>
        <a
          className="food-card__link food-card__link--recipe"
          href={youtubeSearchUrl(vi.result.recipeQuery(verb, food.name))}
          target="_blank"
          rel="noreferrer"
        >
          👩‍🍳 {vi.result.recipe(verb)}
        </a>
        <a
          className="food-card__link food-card__link--images"
          href={imageSearchUrl(food.name)}
          target="_blank"
          rel="noreferrer"
        >
          🖼️ {vi.result.viewImages}
        </a>
      </div>
    </article>
  )
}
