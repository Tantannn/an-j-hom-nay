import { describe, expect, it } from 'vitest'
import { MULTI_PULL, PITY_LIMIT } from '@/features/gacha/constants'
import { availableRarities, bestOf, markNew, pull, rollRarity } from '@/features/gacha/services/gachaMath'
import type { Food, Rarity } from '@/features/gacha/types'

const food = (id: string, rarity: Rarity): Food => ({
  id,
  name: id,
  emoji: '🍜',
  country: 'viet-nam',
  region: 'bac',
  category: 'bun-pho',
  rarity,
  desc: '',
  homeCook: false,
})

const POOL = [food('a', 'thuong'), food('b', 'hiem'), food('c', 'su-thi'), food('d', 'huyen-thoai')]
const always = (x: number) => () => x

describe('rollRarity', () => {
  it('rng thấp ra thường, rng sát 1 ra huyền thoại', () => {
    const all = availableRarities(POOL)
    expect(rollRarity(all, always(0))).toBe('thuong')
    expect(rollRarity(all, always(0.999))).toBe('huyen-thoai')
  })
  it('chỉ chọn trong các độ hiếm có trong máy', () => {
    expect(rollRarity(['hiem', 'su-thi'], always(0))).toBe('hiem')
  })
})

describe('pull', () => {
  it('máy rỗng trả null', () => {
    expect(pull([], 1, 0, Math.random)).toBeNull()
  })
  it('trả đúng số món, không lặp trong lượt, tăng pity', () => {
    const r = pull(POOL, 3, 0, always(0))
    expect(r?.foods.map((f) => f.id)).toEqual(['a', 'b', 'c'])
    expect(r?.pity).toBe(3)
  })
  it('máy đủ món thì quay nhiều lần không trùng', () => {
    const pool = Array.from({ length: 30 }, (_, i) => food(`f${i}`, i % 2 ? 'hiem' : 'thuong'))
    for (let seed = 0; seed < 20; seed++) {
      let s = seed + 1
      const rng = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646
      const ids = pull(pool, MULTI_PULL, 0, rng)?.foods.map((f) => f.id) ?? []
      expect(new Set(ids).size).toBe(MULTI_PULL)
    }
  })
  it('máy ít món hơn số lần quay thì cho trùng', () => {
    const r = pull([food('a', 'thuong'), food('b', 'thuong')], 3, 0, always(0))
    expect(r?.foods.map((f) => f.id)).toEqual(['a', 'b', 'a'])
  })
  it('chạm PITY_LIMIT thì chắc chắn ra độ hiếm cao nhất và reset', () => {
    const r = pull(POOL, 1, PITY_LIMIT - 1, always(0))
    expect(r?.foods[0].rarity).toBe('huyen-thoai')
    expect(r?.pity).toBe(0)
  })
  it('pity dùng độ hiếm cao nhất của máy đã lọc', () => {
    const pool = [food('a', 'thuong'), food('b', 'hiem')]
    const r = pull(pool, 1, PITY_LIMIT - 1, always(0))
    expect(r?.foods[0].rarity).toBe('hiem')
  })
  it('quay nhiều lần: lần cuối được nâng lên hiếm', () => {
    const pool = [...Array.from({ length: MULTI_PULL }, (_, i) => food(`t${i}`, 'thuong')), food('h', 'hiem')]
    const r = pull(pool, MULTI_PULL, 0, always(0))
    expect(r?.foods.slice(0, -1).every((f) => f.rarity === 'thuong')).toBe(true)
    expect(r?.foods.at(-1)?.rarity).toBe('hiem')
  })
  it('máy toàn đồ thường thì không nâng', () => {
    const r = pull([food('a', 'thuong')], MULTI_PULL, 0, always(0))
    expect(r?.foods.every((f) => f.rarity === 'thuong')).toBe(true)
  })
})

describe('markNew / bestOf', () => {
  it('đánh dấu món mới, trùng trong cùng lượt chỉ mới lần đầu', () => {
    const out = markNew([POOL[0], POOL[0], POOL[1]], ['b'])
    expect(out.map((o) => o.isNew)).toEqual([true, false, false])
  })
  it('bestOf lấy món hiếm nhất', () => {
    const out = markNew([POOL[0], POOL[2], POOL[1]], [])
    expect(bestOf(out)?.food.id).toBe('c')
    expect(bestOf([])).toBeUndefined()
  })
})
