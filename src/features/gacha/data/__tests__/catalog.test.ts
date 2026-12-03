import { describe, expect, it } from 'vitest'
import { FOOD_BY_ID, FOODS, LEGACY_IDS } from '@/features/gacha/data'
import { HOME_COOK_NAMES } from '@/features/gacha/data/homeCook'

describe('danh sách món', () => {
  it('không có id trùng', () => {
    const ids = FOODS.map((f) => f.id)
    expect(ids.length).toBe(new Set(ids).size)
  })
  it('không có tên món trùng giữa các loại', () => {
    // So tên có dấu: "Bò kho" và "Bò khô" là hai món khác nhau dù trùng slug.
    const names = FOODS.map((f) => f.name.toLocaleLowerCase('vi'))
    const dupes = names.filter((n, i) => names.indexOf(n) !== i)
    expect(dupes).toEqual([])
  })
  it('mọi món đều có mô tả và emoji', () => {
    expect(FOODS.filter((f) => !f.desc || !f.emoji)).toEqual([])
  })
  it('mọi tên trong danh sách tự nấu đều có thật (bắt lỗi gõ sai)', () => {
    const names = new Set(FOODS.map((f) => f.name))
    expect([...HOME_COOK_NAMES].filter((n) => !names.has(n))).toEqual([])
  })
})

describe('LEGACY_IDS', () => {
  it('id cũ không còn trong catalog, id mới phải tồn tại', () => {
    expect([...LEGACY_IDS.keys()].filter((id) => FOOD_BY_ID.has(id))).toEqual([])
    expect([...LEGACY_IDS.values()].filter((id) => !FOOD_BY_ID.has(id))).toEqual([])
  })
})
