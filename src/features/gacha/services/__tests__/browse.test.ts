import { describe, expect, it } from 'vitest'
import { groupDishes } from '@/features/gacha/services/browse'
import type { Food } from '@/features/gacha/types'

const base = { emoji: '🍜', country: 'viet-nam', region: 'bac', desc: '', homeCook: false } as const
const FOODS: Food[] = [
  { ...base, id: '1', name: 'Rau muống luộc', category: 'mon-com', rarity: 'thuong' },
  { ...base, id: '2', name: 'Cá kho làng Vũ Đại', category: 'mon-com', rarity: 'huyen-thoai' },
  { ...base, id: '3', name: 'Bún bò Huế', category: 'bun-pho', rarity: 'hiem' },
  { ...base, id: '4', name: 'Bánh mì thịt', category: 'banh', rarity: 'thuong' },
]

describe('groupDishes', () => {
  it('nhóm theo thứ tự loại, món hiếm lên đầu', () => {
    const groups = groupDishes(FOODS, '')
    expect(groups.map((g) => g.category)).toEqual(['bun-pho', 'banh', 'mon-com'])
    expect(groups[2].foods.map((f) => f.id)).toEqual(['2', '1'])
  })
  it('tìm không dấu, bỏ nhóm rỗng', () => {
    const groups = groupDishes(FOODS, 'rau muong')
    expect(groups).toEqual([{ category: 'mon-com', foods: [FOODS[0]] }])
  })
  it('không khớp thì rỗng', () => {
    expect(groupDishes(FOODS, 'pizza')).toEqual([])
  })
})
