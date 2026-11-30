import { describe, expect, it } from 'vitest'
import { buildStrips, stripAt, tickOffsets } from '@/features/gacha/services/reel'
import type { Food } from '@/features/gacha/types'

const base = { emoji: '🍜', category: 'bun-pho', rarity: 'thuong', desc: '', homeCook: false } as const
const PHO: Food = { ...base, id: 'pho', name: 'Phở', country: 'viet-nam', region: 'bac' }
const RAMEN: Food = { ...base, id: 'ramen', name: 'Ramen', country: 'nhat-ban' }
const SUSHI: Food = { ...base, id: 'sushi', name: 'Sushi', country: 'nhat-ban', category: 'com-chao' }
const CEVICHE: Food = { ...base, id: 'ceviche', name: 'Ceviche', country: 'peru' }
const POOL = [PHO, RAMEN, SUSHI, CEVICHE]
const first = () => 0
// SUSHI: châu lục (Á/Mỹ), quốc gia (VN/Nhật), loại món (bún/cơm) → 3 dải bước + 1 dải món.

describe('buildStrips', () => {
  const strips = buildStrips(POOL, SUSHI, 6, first)

  it('một dải cho mỗi bước cần quay, cuối là dải món', () => {
    expect(strips.map((s) => (s.stage === 'step' ? s.items[0].kind : 'dish'))).toEqual([
      'continent',
      'country',
      'category',
      'dish',
    ])
  })
  it('mỗi dải đủ dài và dừng ở giá trị đích', () => {
    expect(strips.every((s) => s.items.length === 6)).toBe(true)
    expect(strips.map((s) => s.items.at(-1))).toEqual([
      { kind: 'continent', value: 'chau-a' },
      { kind: 'country', value: 'nhat-ban' },
      { kind: 'category', value: 'com-chao' },
      SUSHI,
    ])
  })
  it('dải món chỉ chứa món khớp mọi bước', () => {
    expect(strips[3].items).toEqual(Array(6).fill(SUSHI))
  })
  it('bỏ qua bước 1 lựa chọn: chỉ có món Việt thì không quay châu lục/quốc gia', () => {
    const pool = [PHO, { ...PHO, id: 'com', category: 'com-chao' as const }]
    const kinds = buildStrips(pool, PHO, 4, first).map((s) => (s.stage === 'step' ? s.items[0].kind : 'dish'))
    expect(kinds).toEqual(['category', 'dish'])
  })
})

describe('stripAt', () => {
  it('chia đều thời gian và không vượt dải cuối', () => {
    expect(stripAt(0, 400, 4)).toBe(0)
    expect(stripAt(150, 400, 4)).toBe(1)
    expect(stripAt(399, 400, 4)).toBe(3)
    expect(stripAt(9999, 400, 4)).toBe(3)
  })
})

describe('tickOffsets', () => {
  it('kết thúc đúng lúc dải dừng, tăng dần và chậm dần', () => {
    const t = tickOffsets(14, 900, 0)
    expect(t).toHaveLength(14)
    expect(t.at(-1)).toBeCloseTo(900)
    const gaps = t.slice(1).map((v, i) => v - t[i])
    expect(gaps.every((g, i) => i === 0 || g >= gaps[i - 1])).toBe(true)
  })
  it('gộp tick quá sát nhau', () => {
    const t = tickOffsets(14, 900, 35)
    expect(t.length).toBeLessThan(14)
    expect(t.slice(1).every((v, i) => v - t[i] >= 35)).toBe(true)
  })
})
