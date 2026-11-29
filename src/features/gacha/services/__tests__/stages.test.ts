import { describe, expect, it } from 'vitest'
import { activeStages, pickPath } from '@/features/gacha/services/stages'
import type { Food } from '@/features/gacha/types'

const base = { emoji: '🍜', rarity: 'thuong', desc: '', homeCook: false } as const
const viet = (id: string, region: 'bac' | 'nam', category: Food['category'] = 'bun-pho'): Food => ({
  ...base, id, name: id, country: 'viet-nam', region, category,
})
const foreign = (id: string, country: 'nhat-ban' | 'han-quoc' | 'peru', category: Food['category'] = 'bun-pho'): Food => ({
  ...base, id, name: id, country, category,
})
const always = (x: number) => () => x

describe('pickPath', () => {
  it('châu lục có cơ hội ngang nhau dù số món chênh lệch', () => {
    const pool = [...Array.from({ length: 9 }, (_, i) => viet(`v${i}`, 'bac')), foreign('ceviche', 'peru')]
    expect(pickPath(pool, always(0.99))).toEqual([pool[9]])
  })
  it('Việt Nam được một nửa cơ hội ở bước quốc gia', () => {
    const pool = [viet('pho', 'bac'), foreign('ramen', 'nhat-ban'), foreign('kimchi', 'han-quoc')]
    expect(pickPath(pool, always(0.4)).map((f) => f.id)).toEqual(['pho'])
    expect(pickPath(pool, always(0.6)).map((f) => f.country)).not.toContain('viet-nam')
  })
  it('món Việt đi qua bước vùng miền rồi loại món', () => {
    const pool = [viet('pho', 'bac'), viet('com', 'nam', 'com-chao'), viet('hu-tieu', 'nam')]
    expect(pickPath(pool, always(0.99)).map((f) => f.id)).toEqual(['hu-tieu'])
  })
})

describe('activeStages', () => {
  it('bỏ qua bước chỉ có 1 lựa chọn', () => {
    const pool = [viet('pho', 'bac'), viet('com', 'bac', 'com-chao')]
    expect(activeStages(pool, pool[0]).map((s) => s.kind)).toEqual(['category'])
  })
  it('món nước ngoài không có bước vùng miền', () => {
    const pool = [viet('pho', 'bac'), viet('com', 'nam'), foreign('ramen', 'nhat-ban'), foreign('ceviche', 'peru')]
    expect(activeStages(pool, pool[2]).map((s) => s.kind)).toEqual(['continent', 'country'])
  })
  it('đủ 4 bước khi mỗi bước có nhiều lựa chọn', () => {
    const pool = [viet('pho', 'bac'), viet('com', 'nam', 'com-chao'), viet('bun', 'nam'), foreign('ramen', 'nhat-ban'), foreign('ceviche', 'peru')]
    expect(activeStages(pool, pool[2]).map((s) => s.kind)).toEqual(['continent', 'country', 'region', 'category'])
  })
})
