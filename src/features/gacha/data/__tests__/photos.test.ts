import { describe, expect, it } from 'vitest'
import { FOOD_BY_ID } from '@/features/gacha/data/catalog'
import { DISH_PHOTO_KEYS, PHOTO_CREDITS } from '@/features/gacha/data/dishPhotos'
import { photoOf } from '@/features/gacha/data/photos'

describe('photoOf', () => {
  it('trả về ảnh kèm nguồn Commons đầy đủ', () => {
    const photo = photoOf('do-uong/ca-phe-trung')
    expect(photo?.file).toBe('5e0c5d632a.webp')
    expect(photo?.source.startsWith('https://commons.wikimedia.org/wiki/File:')).toBe(true)
    expect(photo?.license).toBeTruthy()
  })

  it('món không có ảnh trả về undefined', () => {
    expect(photoOf('khong-ton-tai/mon-gi-do')).toBeUndefined()
  })

  it('mọi món có ảnh đều tồn tại trong catalog, có credit và có file', () => {
    const files = new Set(Object.keys(import.meta.glob('/public/dishes/*.webp')))
    for (const [id, key] of Object.entries(DISH_PHOTO_KEYS)) {
      expect(FOOD_BY_ID.has(id), id).toBe(true)
      expect(PHOTO_CREDITS[key], id).toBeDefined()
      expect(files.has(`/public/dishes/${key}.webp`), key).toBe(true)
    }
  })
})
