import type { Rarity } from '@/features/gacha/types'

export type ConfettiWave = 'burst' | 'rain' | 'cannon-left' | 'cannon-right'
export type ConfettiShape = 'rect' | 'circle' | 'strip' | 'star'
export type ConfettiColor = 'red' | 'gold' | 'hiem' | 'su-thi' | 'huyen-thoai'

export interface ConfettiPiece {
  /** Điểm xuất phát, % theo khung nhìn. */
  originX: number
  originY: number
  /** Độ văng ra (vw/vh) trước khi rơi. */
  burstX: number
  burstY: number
  driftX: number
  spinDeg: number
  delayMs: number
  durationMs: number
  sizePx: number
  color: ConfettiColor
  shape: ConfettiShape
}

export interface WavePlan {
  wave: ConfettiWave
  count: number
  atMs: number
}

export interface ConfettiTier {
  waves: readonly WavePlan[]
  colors: readonly ConfettiColor[]
  shapes: readonly ConfettiShape[]
  /** Loé sáng toàn màn hình: không / một lần / nhấp nháy nhiều lần. */
  flash: 'none' | 'once' | 'pulse'
}

/** Hiếm hơn → nhiều đợt hơn, nhiều kiểu bắn hơn. Món thường không có pháo. */
const TIERS: Record<Rarity, ConfettiTier | null> = {
  thuong: null,
  hiem: {
    waves: [{ wave: 'burst', count: 90, atMs: 0 }],
    colors: ['hiem', 'gold'],
    shapes: ['rect', 'circle'],
    flash: 'none',
  },
  'su-thi': {
    waves: [
      { wave: 'cannon-left', count: 60, atMs: 0 },
      { wave: 'cannon-right', count: 60, atMs: 0 },
      { wave: 'burst', count: 90, atMs: 250 },
    ],
    colors: ['su-thi', 'hiem', 'gold', 'red'],
    shapes: ['rect', 'circle', 'strip'],
    flash: 'once',
  },
  'huyen-thoai': {
    waves: [
      { wave: 'cannon-left', count: 70, atMs: 0 },
      { wave: 'cannon-right', count: 70, atMs: 0 },
      { wave: 'burst', count: 100, atMs: 300 },
      { wave: 'rain', count: 140, atMs: 700 },
      { wave: 'burst', count: 90, atMs: 1600 },
    ],
    colors: ['huyen-thoai', 'gold', 'red', 'su-thi'],
    shapes: ['rect', 'circle', 'strip', 'star'],
    flash: 'pulse',
  },
}

export const confettiTierOf = (rarity: Rarity): ConfettiTier | null => TIERS[rarity]

const between = (rng: () => number, min: number, max: number) => min + rng() * (max - min)
const pick = <T,>(rng: () => number, items: readonly T[]): T => items[Math.floor(rng() * items.length)]

type Launch = Pick<ConfettiPiece, 'originX' | 'originY' | 'burstX' | 'burstY' | 'delayMs' | 'durationMs'>

const launchOf = (wave: ConfettiWave, rng: () => number): Launch => {
  switch (wave) {
    case 'burst':
      return {
        originX: 50,
        originY: 45,
        burstX: between(rng, -55, 55),
        burstY: between(rng, -45, -5),
        delayMs: between(rng, 0, 150),
        durationMs: between(rng, 2200, 3800),
      }
    case 'rain':
      return {
        originX: between(rng, 0, 100),
        originY: -5,
        burstX: 0,
        burstY: between(rng, 0, 10),
        delayMs: between(rng, 0, 1400),
        durationMs: between(rng, 2600, 4200),
      }
    case 'cannon-left':
    case 'cannon-right': {
      const left = wave === 'cannon-left'
      return {
        originX: left ? 0 : 100,
        originY: 100,
        burstX: (left ? 1 : -1) * between(rng, 10, 60),
        burstY: between(rng, -95, -55),
        delayMs: between(rng, 0, 200),
        durationMs: between(rng, 2800, 4200),
      }
    }
  }
}

export const makeConfetti = (tier: ConfettiTier, rng: () => number): ConfettiPiece[] =>
  tier.waves.flatMap(({ wave, count, atMs }) =>
    Array.from({ length: count }, () => {
      const launch = launchOf(wave, rng)
      return {
        ...launch,
        delayMs: atMs + launch.delayMs,
        driftX: between(rng, -12, 12),
        spinDeg: between(rng, 360, 1440) * (rng() < 0.5 ? -1 : 1),
        sizePx: between(rng, 9, 18),
        color: pick(rng, tier.colors),
        shape: pick(rng, tier.shapes),
      }
    }),
  )

/** Thời điểm mảnh cuối cùng rơi xong. */
export const confettiLifetimeMs = (pieces: readonly ConfettiPiece[]): number =>
  Math.max(0, ...pieces.map((p) => p.delayMs + p.durationMs))
