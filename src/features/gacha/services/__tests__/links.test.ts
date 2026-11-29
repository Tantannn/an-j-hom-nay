import { describe, expect, it } from 'vitest'
import { mapsUrl, recipeVerbOf, youtubeSearchUrl } from '@/features/gacha/services/links'

describe('recipeVerbOf', () => {
  it('đồ uống, tráng miệng, ăn vặt, bánh dùng "làm"', () => {
    expect(recipeVerbOf('do-uong')).toBe('lam')
    expect(recipeVerbOf('trang-mieng')).toBe('lam')
    expect(recipeVerbOf('an-vat')).toBe('lam')
    expect(recipeVerbOf('banh')).toBe('lam')
  })

  it('món chính dùng "nấu"', () => {
    expect(recipeVerbOf('bun-pho')).toBe('nau')
    expect(recipeVerbOf('lau')).toBe('nau')
    expect(recipeVerbOf('mon-com')).toBe('nau')
  })
})

describe('urls', () => {
  it('mã hoá tên món có dấu', () => {
    expect(mapsUrl('Phở bò')).toBe('https://www.google.com/maps/search/Ph%E1%BB%9F%20b%C3%B2')
    expect(youtubeSearchUrl('cách làm chè')).toBe(
      'https://www.youtube.com/results?search_query=c%C3%A1ch%20l%C3%A0m%20ch%C3%A8',
    )
  })
})
