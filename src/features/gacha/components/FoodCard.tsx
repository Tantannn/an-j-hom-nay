import type { CSSProperties } from 'react'
import { vi } from '@/i18n'
import { rankOf } from '@/features/gacha/services/gachaMath'
import {
  imageSearchUrl,
  mapsUrl,
  recipeVerbOf,
  searchTermOf,
  youtubeSearchUrl,
} from '@/features/gacha/services/links'
import { ShopeeFoodLink } from '@/features/gacha/location'
import type { Food } from '@/features/gacha/types'

interface FoodCardProps {
  food: Food
  isNew: boolean
  size: 'lg' | 'sm'
  index?: number
}

interface CardLink {
  key: string
  icon: string
  label: string
  href: string
}

const renderLink = (l: CardLink) => (
  <a key={l.key} className="food-card__link" href={l.href} target="_blank" rel="noreferrer">
    <span className="food-card__link-icon" aria-hidden="true">
      {l.icon}
    </span>
    {l.label}
  </a>
)

export const FoodCard = ({ food, isNew, size, index = 0 }: FoodCardProps) => {
  const stars = rankOf(food.rarity) + 1
  const verb = vi.result.recipeVerb[recipeVerbOf(food.category)]
  const style = { '--i': index } as CSSProperties
  const term = searchTermOf(food)
  const maps = { key: 'maps', icon: '📍', label: vi.result.findNearby, href: mapsUrl(term) }
  const recipe = {
    key: 'recipe',
    icon: '👩‍🍳',
    label: vi.result.recipe(verb),
    href: youtubeSearchUrl(vi.result.recipeQuery(verb, term)),
  }
  const images = { key: 'images', icon: '🖼️', label: vi.result.viewImages, href: imageSearchUrl(term) }
  // Thứ tự cố định cho mọi thẻ để nút luôn nằm cùng chỗ: maps, ShopeeFood, recipe, images.
  const after = [recipe, images]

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
        {food.country === 'viet-nam' ? vi.region[food.region] : vi.country[food.country]} · {vi.category[food.category]}
      </p>
      {food.homeCook && <span className="food-card__home-cook">🍳 {vi.result.homeCook}</span>}
      <p className="food-card__desc">{food.desc}</p>
      <div className="food-card__links">
        {renderLink(maps)}
        <ShopeeFoodLink foodName={food.name} searchTerm={term} className="food-card__link" />
        {after.map(renderLink)}
      </div>
    </article>
  )
}
