import { createSynth, type Tone } from '@/lib/sound'
import { SOUND_MUTED_KEY } from '@/features/gacha/constants'
import type { Rarity } from '@/features/gacha/types'

/** Âm thanh của máy quay — một instance cho cả app. */
export const sfx = createSynth(SOUND_MUTED_KEY)

export const tickTones = (offsetsMs: readonly number[]): Tone[] =>
  offsetsMs.map((ms) => ({ freq: 1800, dur: 0.025, at: ms / 1000, gain: 0.04 }))

/** Chốt một bước. */
export const LOCK_TONES: Tone[] = [{ freq: 520, dur: 0.12, type: 'triangle', gain: 0.12, slideTo: 780 }]

const DING: Tone[] = [
  { freq: 880, dur: 0.25, type: 'triangle', gain: 0.12 },
  { freq: 1320, dur: 0.4, at: 0.08, type: 'triangle', gain: 0.1 },
]

const arpeggio = (freqs: number[], step: number): Tone[] =>
  freqs.map((freq, i) => ({ freq, dur: 0.35, at: i * step, type: 'square', gain: 0.07 }))

/** Nhạc báo kết quả theo độ hiếm. */
export const REVEAL_TONES: Record<Rarity, Tone[]> = {
  thuong: DING,
  hiem: arpeggio([660, 880, 1320], 0.08),
  'su-thi': arpeggio([523, 659, 784, 1047], 0.09),
  'huyen-thoai': [...arpeggio([523, 659, 784, 1047, 1319, 1568], 0.08), { freq: 2093, dur: 0.8, at: 0.5, gain: 0.08 }],
}

export const REVEAL_VIBRATION: Record<Rarity, number | number[]> = {
  thuong: 30,
  hiem: [30, 40, 30],
  'su-thi': [40, 50, 40, 50, 80],
  'huyen-thoai': [60, 40, 60, 40, 60, 40, 200],
}
