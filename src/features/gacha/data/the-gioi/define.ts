import { slugify } from '@/lib/text'
import type { Category, ForeignCountry, ForeignFood, Rarity } from '@/features/gacha/types'

type Row = readonly [name: string, emoji: string, category: Category, rarity: Rarity, desc: string, searchName?: string]

/** Độ hiếm của món nước ngoài = độ khó tìm ăn ở Việt Nam. */
export function defineForeign(country: ForeignCountry, rows: readonly Row[], homeCook = false): ForeignFood[] {
  return rows.map(([name, emoji, category, rarity, desc, searchName]) => ({
    id: `${country}/${slugify(name)}`,
    name,
    emoji,
    country,
    category,
    rarity,
    desc,
    ...(searchName && { searchName }),
    homeCook,
  }))
}
