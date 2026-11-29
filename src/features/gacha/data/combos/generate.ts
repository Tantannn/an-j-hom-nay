import { slugify } from '@/lib/text'
import type { Category, Rarity, Region, VietFood } from '@/features/gacha/types'
import type { Method } from './methods'

export interface Ingredient<K extends string> {
  name: string
  emoji: string
  methods: readonly K[]
  region?: Region
  rarity?: Rarity
}

/** Ghép mỗi nguyên liệu với các cách chế biến hợp với nó thành món ăn. */
export function generateCombos<K extends string>(
  category: Category,
  ingredients: readonly Ingredient<K>[],
  methods: Record<K, Method>,
): VietFood[] {
  return ingredients.flatMap((ing) =>
    ing.methods.map((key) => {
      const name = methods[key].name(ing.name)
      return {
        id: `${category}/${slugify(name)}`,
        name,
        emoji: ing.emoji,
        country: 'viet-nam' as const,
        region: ing.region ?? 'toan-quoc',
        category,
        rarity: ing.rarity ?? 'thuong',
        desc: methods[key].desc(ing.name),
        homeCook: true,
      }
    }),
  )
}
