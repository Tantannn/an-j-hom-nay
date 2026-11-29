import { slugify } from '@/lib/text'
import type { Category, Rarity, Region, VietFood } from '@/features/gacha/types'

type Row = readonly [name: string, emoji: string, region: Region, rarity: Rarity, desc: string]

export function defineFoods(category: Category, rows: readonly Row[]): VietFood[] {
  return rows.map(([name, emoji, region, rarity, desc]) => ({
    id: `${category}/${slugify(name)}`,
    name,
    emoji,
    country: 'viet-nam',
    region,
    category,
    rarity,
    desc,
    homeCook: false,
  }))
}
