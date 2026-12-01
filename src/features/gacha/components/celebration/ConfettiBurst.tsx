import { useEffect, useState, type CSSProperties } from 'react'
import {
  confettiLifetimeMs,
  confettiTierOf,
  makeConfetti,
  type ConfettiPiece,
} from '@/features/gacha/services/confetti'
import type { Rarity } from '@/features/gacha/types'
import '@/features/gacha/components/celebration/celebration.css'

interface ConfettiBurstProps {
  rarity: Rarity
}

const styleOf = (p: ConfettiPiece) =>
  ({
    '--ox': `${p.originX}vw`,
    '--oy': `${p.originY}vh`,
    '--bx': `${p.burstX}vw`,
    '--by': `${p.burstY}vh`,
    '--dx': `${p.driftX}vw`,
    '--spin': `${p.spinDeg}deg`,
    '--delay': `${p.delayMs}ms`,
    '--dur': `${p.durationMs}ms`,
    '--size': `${p.sizePx}px`,
  }) as CSSProperties

/** Pháo giấy toàn màn hình khi quay xong; độ hiếm càng cao càng hoành tráng. Tự gỡ khi rơi hết. */
export const ConfettiBurst = ({ rarity }: ConfettiBurstProps) => {
  const tier = confettiTierOf(rarity)
  const [pieces] = useState(() => (tier ? makeConfetti(tier, Math.random) : []))
  const [done, setDone] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setDone(true), confettiLifetimeMs(pieces))
    return () => window.clearTimeout(timer)
  }, [pieces])

  if (!tier || done) return null

  return (
    <div className={`confetti-burst rarity--${rarity}`} aria-hidden="true">
      {tier.flash !== 'none' && <div className={`confetti-burst__flash confetti-burst__flash--${tier.flash}`} />}
      {pieces.map((p, i) => (
        <span
          key={i}
          className={`confetti-burst__piece confetti-burst__piece--${p.shape} confetti-burst__piece--${p.color}`}
          style={styleOf(p)}
        />
      ))}
    </div>
  )
}
