import { readJson, writeJson } from '@/lib/storage'

export interface Tone {
  freq: number
  /** Giây. */
  dur: number
  /** Giây tính từ lúc gọi play. */
  at?: number
  type?: OscillatorType
  gain?: number
  /** Trượt tần số về giá trị này trong suốt nốt. */
  slideTo?: number
}

export interface Synth {
  /** Phát các nốt; trả về hàm dừng ngay mọi nốt chưa phát xong. */
  play: (tones: readonly Tone[]) => () => void
  isMuted: () => boolean
  setMuted: (muted: boolean) => void
  subscribe: (listener: () => void) => () => void
}

const noop = () => {}

/** Bộ tổng hợp âm thanh Web Audio (không cần file). Trạng thái tắt tiếng lưu ở localStorage. */
export const createSynth = (storageKey: string): Synth => {
  let ctx: AudioContext | null = null
  let muted = readJson(storageKey) === true
  const listeners = new Set<() => void>()

  const audio = (): AudioContext | null => {
    if (muted || typeof AudioContext === 'undefined') return null
    ctx ??= new AudioContext()
    if (ctx.state === 'suspended') void ctx.resume()
    return ctx
  }

  const play = (tones: readonly Tone[]) => {
    const c = audio()
    if (!c) return noop
    const t0 = c.currentTime
    const oscs = tones.map(({ freq, dur, at = 0, type = 'square', gain = 0.08, slideTo }) => {
      const osc = c.createOscillator()
      const amp = c.createGain()
      const start = t0 + at
      osc.type = type
      osc.frequency.setValueAtTime(freq, start)
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, start + dur)
      // Envelope ngắn để tránh tiếng "bụp" khi bật/tắt.
      amp.gain.setValueAtTime(0, start)
      amp.gain.linearRampToValueAtTime(gain, start + 0.005)
      amp.gain.exponentialRampToValueAtTime(0.0001, start + dur)
      osc.connect(amp).connect(c.destination)
      osc.start(start)
      osc.stop(start + dur + 0.02)
      return osc
    })
    return () =>
      oscs.forEach((o) => {
        try {
          o.stop()
        } catch {
          /* đã dừng */
        }
      })
  }

  return {
    play,
    isMuted: () => muted,
    setMuted: (next) => {
      muted = next
      writeJson(storageKey, next)
      listeners.forEach((l) => l())
    },
    subscribe: (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
  }
}
