import { describe, expect, it } from 'vitest'
import { generateCombos } from '@/features/gacha/data/combos/generate'
import { METHODS } from '@/features/gacha/data/combos/methods'

describe('generateCombos', () => {
  it('ghép nguyên liệu × cách nấu thành tên món', () => {
    const foods = generateCombos(
      'mon-com',
      [
        { name: 'Rau muống', emoji: '🥬', methods: ['xaoToi', 'luoc'] },
        { name: 'Bí đao', emoji: '🍈', methods: ['canhThitBam'], region: 'bac', rarity: 'hiem' },
      ],
      METHODS,
    )
    expect(foods.map((f) => f.name)).toEqual(['Rau muống xào tỏi', 'Rau muống luộc', 'Canh bí đao thịt băm'])
    expect(foods[0]).toMatchObject({ id: 'mon-com/rau-muong-xao-toi', region: 'toan-quoc', rarity: 'thuong' })
    expect(foods[2]).toMatchObject({ region: 'bac', rarity: 'hiem' })
  })
})
