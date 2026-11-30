import { useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { vi } from '@/i18n'

interface LeverProps {
  disabled: boolean
  onPull: () => void
}

/** Quãng kéo (px) và ngưỡng kích hoạt; nhỏ hơn CLICK_SLOP coi như bấm. */
const TRAVEL = 72
const TRIGGER = 0.6
const CLICK_SLOP = 6

/** Cần gạt: kéo xuống quá ngưỡng để quay; bấm / Enter / Space cũng quay. */
export const Lever = ({ disabled, onPull }: LeverProps) => {
  const startY = useRef<number | null>(null)
  const dragged = useRef(false)
  const [pull, setPull] = useState(0)

  const onPointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    if (disabled) return
    startY.current = e.clientY
    dragged.current = false
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (startY.current === null) return
    const dy = e.clientY - startY.current
    if (Math.abs(dy) > CLICK_SLOP) dragged.current = true
    setPull(Math.min(Math.max(dy / TRAVEL, 0), 1))
  }

  const onPointerUp = () => {
    if (startY.current === null) return
    startY.current = null
    if (dragged.current && pull >= TRIGGER) onPull()
    setPull(0)
  }

  // Kéo thả đã xử lý ở pointerup; click thuần (chuột, bàn phím) đi qua đây.
  const onClick = () => {
    if (dragged.current) {
      dragged.current = false
      return
    }
    onPull()
  }

  const style = { '--pull': disabled ? 1 : pull } as CSSProperties

  return (
    <button
      type="button"
      className={`lever ${pull > 0 ? 'lever--dragging' : ''}`}
      style={style}
      disabled={disabled}
      aria-label={vi.pull.lever}
      title={vi.pull.lever}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onClick={onClick}
    >
      <span className="lever__base" aria-hidden="true" />
      <span className="lever__rod" aria-hidden="true" />
      <span className="lever__knob" aria-hidden="true" />
    </button>
  )
}
