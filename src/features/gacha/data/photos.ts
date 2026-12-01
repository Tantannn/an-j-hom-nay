import type { DishPhoto } from '@/features/gacha/types'

const COMMONS_FILE = 'https://commons.wikimedia.org/wiki/File:'

export type PhotoLookup = (foodId: string) => DishPhoto | undefined

let pending: Promise<PhotoLookup> | null = null

/** Photo credits are ~80KB, so they load as a separate chunk on first use. */
export const loadPhotoLookup = (): Promise<PhotoLookup> => {
  pending ??= import('./dishPhotos').then(({ DISH_PHOTO_KEYS, PHOTO_CREDITS }) => (foodId) => {
    const key = DISH_PHOTO_KEYS[foodId]
    const credit = key ? PHOTO_CREDITS[key] : undefined
    if (!key || !credit) return undefined
    const [author, license, src] = credit
    return { file: key, author, license, source: src.startsWith('https://') ? src : COMMONS_FILE + src }
  })
  return pending
}
