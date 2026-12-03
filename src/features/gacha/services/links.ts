import type { Category, Food } from '@/features/gacha/types'

export type RecipeVerb = 'nau' | 'lam'

/** Drinks, desserts, snacks, cakes are "made" (làm), not "cooked" (nấu) in Vietnamese. */
const MADE_CATEGORIES: ReadonlySet<Category> = new Set(['do-uong', 'trang-mieng', 'an-vat', 'banh'])

export const recipeVerbOf = (category: Category): RecipeVerb =>
  MADE_CATEGORIES.has(category) ? 'lam' : 'nau'

/** What search links use: the dedicated search name when the display name carries a Vietnamese prefix. */
export const searchTermOf = (food: Pick<Food, 'name' | 'searchName'>) => food.searchName ?? food.name

export const mapsUrl = (name: string) => `https://www.google.com/maps/search/${encodeURIComponent(name)}`

export const shopeeFoodUrl = (name: string, city = 'ho-chi-minh') =>
  `https://shopeefood.vn/${city}/food/danh-sach-dia-diem-giao-tan-noi?q=${encodeURIComponent(name)}`

export const imageSearchUrl = (name: string) =>
  `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(name)}`

export const youtubeSearchUrl = (query: string) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`
