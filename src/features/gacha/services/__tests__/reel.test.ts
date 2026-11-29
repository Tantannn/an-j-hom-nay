import { describe, expect, it } from 'vitest'
import { reelFrame } from '@/features/gacha/services/reel'
import type { Food } from '@/features/gacha/types'

const base = { emoji: '🍜', category: 'bun-pho', rarity: 'thuong', desc: '', homeCook: false } as const
const PHO: Food = { ...base, id: 'pho', name: 'Phở', country: 'viet-nam', region: 'bac' }
const RAMEN: Food = { ...base, id: 'ramen', name: 'Ramen', country: 'nhat-ban' }
const SUSHI: Food = { ...base, id: 'sushi', name: 'Sushi', country: 'nhat-ban', category: 'com-chao' }
const CEVICHE: Food = { ...base, id: 'ceviche', name: 'Ceviche', country: 'peru' }
const POOL = [PHO, RAMEN, SUSHI, CEVICHE]
const first = () => 0
// SUSHI: châu lục (Á/Mỹ), quốc gia (VN/Nhật), loại món (bún/cơm) → 3 bước + món = 4 khung giờ.

describe('reelFrame', () => {
  it('khung 1: quay châu lục', () => {
    expect(reelFrame(POOL, SUSHI, 0, 400, first)).toEqual({
      stage: 'step', locked: [], rolling: { kind: 'continent', value: 'chau-a' },
    })
  })
  it('khung 2: châu lục đã chốt, quay quốc gia', () => {
    expect(reelFrame(POOL, SUSHI, 150, 400, first)).toEqual({
      stage: 'step',
      locked: [{ kind: 'continent', value: 'chau-a' }],
      rolling: { kind: 'country', value: 'viet-nam' },
    })
  })
  it('khung 3: quay loại món trong quốc gia đã chốt (món nước ngoài không có vùng miền)', () => {
    const frame = reelFrame(POOL, SUSHI, 250, 400, first)
    expect(frame.stage === 'step' && frame.rolling.kind).toBe('category')
  })
  it('khung cuối: chỉ quay món khớp mọi bước đã chốt', () => {
    const frame = reelFrame(POOL, SUSHI, 390, 400, () => 0.99)
    expect(frame).toMatchObject({ stage: 'dish', food: SUSHI })
  })
  it('bỏ qua bước 1 lựa chọn: chỉ có món Việt thì không quay châu lục/quốc gia', () => {
    const pool = [PHO, { ...PHO, id: 'com', category: 'com-chao' as const }]
    const frame = reelFrame(pool, PHO, 0, 400, first)
    expect(frame.stage === 'step' && frame.rolling.kind).toBe('category')
  })
})
