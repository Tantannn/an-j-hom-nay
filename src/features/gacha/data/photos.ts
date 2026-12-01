import type { DishPhoto } from '@/features/gacha/types'
import { DISH_PHOTO_KEYS, PHOTO_CREDITS } from './dishPhotos'

const COMMONS_FILE = 'https://commons.wikimedia.org/wiki/File:'

export const photoOf = (foodId: string): DishPhoto | undefined => {
  const key = DISH_PHOTO_KEYS[foodId]
  const credit = key ? PHOTO_CREDITS[key] : undefined
  if (!key || !credit) return undefined
  const [author, license, src] = credit
  return {
    file: `${key}.webp`,
    author,
    license,
    source: src.startsWith('https://') ? src : COMMONS_FILE + src,
  }
}
