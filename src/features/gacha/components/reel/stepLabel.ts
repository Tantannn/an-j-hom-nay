import { vi } from '@/i18n'
import { CONTINENT_EMOJI } from '@/features/gacha/constants'
import type { Step } from '@/features/gacha/services/stages'

/** Emoji + chữ hiển thị cho một bước của vòng quay. */
export const stepLabel = (step: Step): { emoji: string; text: string } => {
  switch (step.kind) {
    case 'continent':
      return { emoji: CONTINENT_EMOJI[step.value], text: vi.cuisine[step.value] }
    case 'country':
      return { emoji: '📍', text: step.value === 'viet-nam' ? vi.filter.homeCountry : vi.country[step.value] }
    case 'region':
      return { emoji: '🗺️', text: vi.region[step.value] }
    case 'category':
      return { emoji: '🍽️', text: vi.category[step.value] }
  }
}
