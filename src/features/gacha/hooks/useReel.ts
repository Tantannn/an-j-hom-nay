import { useEffect, useState } from 'react'
import { REEL_TICK_MS, SPIN_MS } from '@/features/gacha/constants'
import { reelFrame, type ReelFrame } from '@/features/gacha/services/reel'
import type { Food } from '@/features/gacha/types'

/** Trong lúc quay: lần lượt đảo châu lục → quốc gia → món, chốt dần về món đích. */
export const useReel = (pool: readonly Food[], target: Food | null): ReelFrame | null => {
  const [frame, setFrame] = useState<ReelFrame | null>(null)

  useEffect(() => {
    if (!target || pool.length === 0) return
    const start = performance.now()
    const id = window.setInterval(() => {
      setFrame(reelFrame(pool, target, performance.now() - start, SPIN_MS, Math.random))
    }, REEL_TICK_MS)
    return () => window.clearInterval(id)
  }, [pool, target])

  return target ? frame : null
}
