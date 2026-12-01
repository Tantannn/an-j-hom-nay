import { describe, expect, it } from 'vitest'
import { RARITY_ORDER } from '@/features/gacha/constants'
import { confettiLifetimeMs, confettiTierOf, makeConfetti } from '@/features/gacha/services/confetti'

const total = (rarity: Parameters<typeof confettiTierOf>[0]) =>
  confettiTierOf(rarity)?.waves.reduce((n, w) => n + w.count, 0) ?? 0

describe('confettiTierOf', () => {
  it('món thường không có pháo, từ hiếm trở lên mới có', () => {
    expect(confettiTierOf('thuong')).toBeNull()
    expect(confettiTierOf('hiem')).not.toBeNull()
  })

  it('bậc cao hơn: nhiều mảnh hơn, nhiều đợt và kiểu dáng hơn', () => {
    const [, ...tiers] = RARITY_ORDER
    for (let i = 1; i < tiers.length; i++) {
      const lower = confettiTierOf(tiers[i - 1])!
      const higher = confettiTierOf(tiers[i])!
      expect(total(tiers[i])).toBeGreaterThan(total(tiers[i - 1]))
      expect(higher.waves.length).toBeGreaterThan(lower.waves.length)
      expect(higher.shapes.length).toBeGreaterThan(lower.shapes.length)
    }
  })

  it('chỉ huyền thoại có sao và loé sáng nhấp nháy', () => {
    expect(confettiTierOf('huyen-thoai')!.shapes).toContain('star')
    expect(confettiTierOf('su-thi')!.shapes).not.toContain('star')
    expect(confettiTierOf('huyen-thoai')!.flash).toBe('pulse')
  })
})

describe('makeConfetti', () => {
  it('sinh đủ số mảnh của mọi đợt, màu/kiểu thuộc bậc đó', () => {
    const tier = confettiTierOf('su-thi')!
    const pieces = makeConfetti(tier, Math.random)
    expect(pieces).toHaveLength(total('su-thi'))
    expect(pieces.every((p) => tier.colors.includes(p.color) && tier.shapes.includes(p.shape))).toBe(true)
  })

  it('pháo góc trái bay sang phải, góc phải bay sang trái, đợt sau trễ hơn', () => {
    const tier = { waves: [
      { wave: 'cannon-left', count: 3, atMs: 0 },
      { wave: 'cannon-right', count: 3, atMs: 500 },
    ], colors: ['gold'], shapes: ['rect'], flash: 'none' } as const
    const pieces = makeConfetti(tier, () => 0.5)
    expect(pieces.slice(0, 3).every((p) => p.originX === 0 && p.burstX > 0)).toBe(true)
    expect(pieces.slice(3).every((p) => p.originX === 100 && p.burstX < 0 && p.delayMs >= 500)).toBe(true)
  })

  it('rng biên vẫn chọn được màu/kiểu hợp lệ', () => {
    const tier = confettiTierOf('huyen-thoai')!
    for (const rng of [() => 0, () => 0.999999]) {
      for (const p of makeConfetti(tier, rng)) {
        expect(tier.colors).toContain(p.color)
        expect(tier.shapes).toContain(p.shape)
      }
    }
  })
})

describe('confettiLifetimeMs', () => {
  it('lấy độ trễ + thời lượng lớn nhất', () => {
    const [a, b] = makeConfetti(confettiTierOf('hiem')!, Math.random)
    const pieces = [
      { ...a, delayMs: 100, durationMs: 2000 },
      { ...b, delayMs: 900, durationMs: 1500 },
    ]
    expect(confettiLifetimeMs(pieces)).toBe(2400)
  })

  it('rỗng → 0', () => {
    expect(confettiLifetimeMs([])).toBe(0)
  })
})
