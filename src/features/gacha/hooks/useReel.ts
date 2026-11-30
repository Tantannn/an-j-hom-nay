import { useEffect, useState } from 'react'
import { REEL_STRIP_LENGTH, SPIN_MS } from '@/features/gacha/constants'
import { buildStrips, type ReelStrip } from '@/features/gacha/services/reel'
import type { Food } from '@/features/gacha/types'

export interface ReelState {
  strips: ReelStrip[]
  /** Dải đang cuộn; các dải trước đã chốt. */
  current: number
  /** Thời gian cuộn của mỗi dải. */
  stripMs: number
  target: Food
}

/** Trong lúc quay: lần lượt cuộn từng dải (châu lục → quốc gia → … → món), chia đều SPIN_MS. */
export const useReel = (pool: readonly Food[], target: Food | null): ReelState | null => {
  const [state, setState] = useState<ReelState | null>(null)

  useEffect(() => {
    if (!target || pool.length === 0) return
    const strips = buildStrips(pool, target, REEL_STRIP_LENGTH, Math.random)
    const stripMs = SPIN_MS / strips.length
    const timers = strips.map((_, i) =>
      window.setTimeout(() => setState({ strips, current: i, stripMs, target }), stripMs * i),
    )
    return () => timers.forEach((id) => window.clearTimeout(id))
  }, [pool, target])

  // Bỏ khung của lượt trước cho tới khi lượt mới bắt đầu.
  return target && state?.target === target ? state : null
}
