import { useSyncExternalStore } from 'react'
import { vi } from '@/i18n'
import { sfx } from '@/features/gacha/services/sfx'

/** Bật/tắt âm thanh + rung; lựa chọn được nhớ giữa các lần mở. */
export const SoundToggle = () => {
  const muted = useSyncExternalStore(sfx.subscribe, sfx.isMuted)

  return (
    <button
      type="button"
      className="sound-toggle"
      aria-pressed={!muted}
      aria-label={vi.sound.label}
      title={muted ? vi.sound.off : vi.sound.on}
      onClick={() => sfx.setMuted(!muted)}
    >
      <span aria-hidden="true">{muted ? '🔇' : '🔊'}</span>
    </button>
  )
}
