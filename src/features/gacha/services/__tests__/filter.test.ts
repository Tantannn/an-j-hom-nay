import { describe, expect, it } from 'vitest'
import { CATEGORIES } from '@/features/gacha/constants'
import {
  countByCategory,
  filterFoods,
  includesVietnam,
  normalizeFilter,
  readFilter,
  toggleMulti,
  visibleCountries,
  withCountries,
  withCuisines,
  writeFilter,
} from '@/features/gacha/services/filter'
import type { Food, FoodFilter } from '@/features/gacha/types'

const base = { emoji: '🍜', rarity: 'thuong', desc: '', homeCook: false } as const
const FOODS: Food[] = [
  { ...base, id: '1', name: 'Phở', country: 'viet-nam', region: 'bac', category: 'bun-pho' },
  { ...base, id: '2', name: 'Cơm tấm', country: 'viet-nam', region: 'nam', category: 'com-chao' },
  { ...base, id: '3', name: 'Trà đá', country: 'viet-nam', region: 'toan-quoc', category: 'do-uong' },
  { ...base, id: '4', name: 'Ramen', country: 'nhat-ban', category: 'bun-pho' },
  { ...base, id: '5', name: 'Pizza', country: 'y', category: 'banh' },
]
const NONE: FoodFilter = { regions: [], categories: [], cuisines: [], countries: [], homeCookOnly: false }
const ids = (foods: Food[]) => foods.map((f) => f.id)

describe('filterFoods', () => {
  it('không chọn gì trả hết', () => {
    expect(filterFoods(FOODS, NONE)).toHaveLength(5)
  })
  it('vùng miền chỉ thu hẹp món Việt, món khắp ba miền khớp mọi vùng', () => {
    expect(ids(filterFoods(FOODS, { ...NONE, regions: ['nam'] }))).toEqual(['2', '3', '4', '5'])
    expect(ids(filterFoods(FOODS, { ...NONE, regions: ['bac', 'nam'] }))).toEqual(['1', '2', '3', '4', '5'])
  })
  it('chọn nhiều loại', () => {
    expect(ids(filterFoods(FOODS, { ...NONE, categories: ['bun-pho', 'do-uong'] }))).toEqual(['1', '3', '4'])
  })
  it('chỉ món tự nấu được', () => {
    const foods = [{ ...FOODS[0], homeCook: true }, FOODS[1]]
    expect(filterFoods(foods, { ...NONE, homeCookOnly: true })).toEqual([foods[0]])
  })
  it('lọc theo châu lục — Việt Nam thuộc châu Á', () => {
    expect(ids(filterFoods(FOODS, { ...NONE, cuisines: ['chau-a'] }))).toEqual(['1', '2', '3', '4'])
    expect(ids(filterFoods(FOODS, { ...NONE, cuisines: ['chau-au'] }))).toEqual(['5'])
  })
  it('chọn quốc gia thì chỉ còn đúng quốc gia đó, kể cả khi chọn mọi châu lục', () => {
    expect(ids(filterFoods(FOODS, { ...NONE, countries: ['nhat-ban'] }))).toEqual(['4'])
    expect(ids(filterFoods(FOODS, { ...NONE, countries: ['viet-nam'] }))).toEqual(['1', '2', '3'])
  })
})

describe('visibleCountries / includesVietnam', () => {
  it('chỉ quốc gia của châu đang chọn, Việt Nam đứng đầu châu Á', () => {
    expect(visibleCountries(['chau-a'])[0]).toBe('viet-nam')
    expect(visibleCountries(['chau-my'])).toContain('mexico')
    expect(visibleCountries(['chau-my'])).not.toContain('viet-nam')
  })
  it('món Việt còn trong máy khi châu Á được chọn và Việt Nam không bị loại bởi quốc gia', () => {
    expect(includesVietnam({ cuisines: [], countries: [] })).toBe(true)
    expect(includesVietnam({ cuisines: ['chau-au'], countries: [] })).toBe(false)
    expect(includesVietnam({ cuisines: [], countries: ['nhat-ban'] })).toBe(false)
    expect(includesVietnam({ cuisines: [], countries: ['viet-nam', 'phap'] })).toBe(true)
  })
})

describe('countByCategory / normalizeFilter', () => {
  it('đếm theo bộ lọc khác, bỏ qua bộ lọc loại', () => {
    expect(countByCategory(FOODS, { ...NONE, categories: ['do-uong'], cuisines: ['chau-au'] })).toEqual({ banh: 1 })
  })
  it('bỏ loại đã chọn không còn món khi đổi châu lục', () => {
    expect(normalizeFilter(FOODS, { ...NONE, categories: ['com-chao', 'do-uong'], cuisines: ['chau-au'] }).categories).toEqual([])
  })
  it('giữ loại còn món', () => {
    expect(normalizeFilter(FOODS, { ...NONE, categories: ['bun-pho'] }).categories).toEqual(['bun-pho'])
  })
})

describe('toggleMulti', () => {
  it('bật, tắt và giữ thứ tự chuẩn', () => {
    expect(toggleMulti(['do-uong'], 'bun-pho', CATEGORIES)).toEqual(['bun-pho', 'do-uong'])
    expect(toggleMulti(['bun-pho', 'do-uong'], 'bun-pho', CATEGORIES)).toEqual(['do-uong'])
  })
  it('chọn đủ mọi mục thì về tất cả', () => {
    expect(toggleMulti(CATEGORIES.slice(0, -1), CATEGORIES[CATEGORIES.length - 1], CATEGORIES)).toEqual([])
  })
})

describe('withCuisines / withCountries', () => {
  it('bỏ châu Á thì reset vùng miền', () => {
    expect(withCuisines({ ...NONE, regions: ['bac'] }, ['chau-au']).regions).toEqual([])
  })
  it('bỏ châu thì bỏ quốc gia của châu đó', () => {
    expect(withCuisines({ ...NONE, countries: ['nhat-ban', 'phap'] }, ['chau-au']).countries).toEqual(['phap'])
  })
  it('còn châu Á thì giữ vùng miền', () => {
    expect(withCuisines({ ...NONE, regions: ['bac'] }, ['chau-a', 'chau-au']).regions).toEqual(['bac'])
  })
  it('chọn quốc gia châu Á khác mà bỏ Việt Nam thì reset vùng miền', () => {
    expect(withCountries({ ...NONE, regions: ['bac'] }, ['nhat-ban']).regions).toEqual([])
    expect(withCountries({ ...NONE, regions: ['bac'] }, ['viet-nam']).regions).toEqual(['bac'])
  })
})

describe('readFilter / writeFilter', () => {
  it('đọc danh sách, bỏ giá trị lạ và trùng', () => {
    expect(readFilter('?mien=trung,nam&loai=banh,an-vat,banh,xyz&chau=chau-a,sao-hoa&nuoc=viet-nam')).toEqual({
      regions: ['trung', 'nam'],
      categories: ['banh', 'an-vat'],
      cuisines: ['chau-a'],
      countries: ['viet-nam'],
      homeCookOnly: false,
    })
    expect(readFilter('?mien=sao-hoa')).toEqual(NONE)
  })
  it('vùng miền bị bỏ khi URL không có món Việt', () => {
    expect(readFilter('?mien=bac&chau=chau-au').regions).toEqual([])
  })
  it('ghi và xoá param', () => {
    const p = new URLSearchParams('mien=bac&khac=1')
    writeFilter(p, { regions: ['bac', 'trung'], categories: ['an-vat'], cuisines: ['chau-a'], countries: ['nhat-ban'], homeCookOnly: true })
    expect(decodeURIComponent(p.toString())).toBe('mien=bac,trung&khac=1&loai=an-vat&chau=chau-a&nuoc=nhat-ban&tu-nau=1')
    writeFilter(p, NONE)
    expect(p.toString()).toBe('khac=1')
  })
})
