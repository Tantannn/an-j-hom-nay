import { useEffect } from 'react'
import { vibrate } from '@/lib/haptics'
import { TICK_MIN_GAP_MS } from '@/features/gacha/constants'
import type { ReelState } from '@/features/gacha/hooks/useReel'
import { tickTones, LOCK_TONES, REVEAL_TONES, REVEAL_VIBRATION, sfx } from '@/features/gacha/services/sfx'
import { tickOffsets } from '@/features/gacha/services/reel'
import type { Food } from '@/features/gacha/types'

/** Âm thanh + rung theo vòng quay: tick mỗi hàng qua khung, "chốt" mỗi bước, nhạc báo theo độ hiếm. */
export const useSpinFx = (reel: ReelState | null, revealed: Food | null) => {
  useEffect(() => {
    if (!reel) return
    const strip = reel.strips[reel.current]
    if (reel.current > 0 && !sfx.isMuted()) {
      sfx.play(LOCK_TONES)
      vibrate(15)
    }
    return sfx.play(tickTones(tickOffsets(strip.items.length - 2, reel.stripMs, TICK_MIN_GAP_MS)))
  }, [reel])

  useEffect(() => {
    if (!revealed || sfx.isMuted()) return
    sfx.play(REVEAL_TONES[revealed.rarity])
    vibrate(REVEAL_VIBRATION[revealed.rarity])
  }, [revealed])
}
