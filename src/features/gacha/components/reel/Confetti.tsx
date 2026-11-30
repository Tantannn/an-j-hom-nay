import type { CSSProperties } from 'react'

const PIECES = Array.from({ length: 36 }, (_, i) => i)

/** Pháo giấy CSS thuần; vị trí/độ trễ suy từ chỉ số nên không cần random lúc render. */
export const Confetti = () => (
  <div className="confetti" aria-hidden="true">
    {PIECES.map((i) => (
      <span key={i} className="confetti__piece" style={{ '--i': i } as CSSProperties} />
    ))}
  </div>
)
