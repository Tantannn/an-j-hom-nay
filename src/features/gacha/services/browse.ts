import { slugify } from '@/lib/text'
import { CATEGORIES } from '@/features/gacha/constants'
import { rankOf } from '@/features/gacha/services/gachaMath'
import type { Category, Food } from '@/features/gacha/types'

export interface DishGroup {
  category: Category
  foods: Food[]
}

/** Lọc theo từ khoá (không dấu) và nhóm theo loại; trong nhóm: hiếm trước, rồi theo tên. */
export function groupDishes(foods: readonly Food[], query: string): DishGroup[] {
  const q = slugify(query)
  const matched = q ? foods.filter((f) => slugify(f.name).includes(q)) : foods
  return CATEGORIES.map((category) => ({
    category,
    foods: matched
      .filter((f) => f.category === category)
      .sort((a, b) => rankOf(b.rarity) - rankOf(a.rarity) || a.name.localeCompare(b.name, 'vi')),
  })).filter((g) => g.foods.length > 0)
}
