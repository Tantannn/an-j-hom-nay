import { describe, expect, it } from 'vitest'
import {
  imageSearchUrl,
  mapsUrl,
  recipeVerbOf,
  searchTermOf,
  shopeeFoodUrl,
  youtubeSearchUrl,
} from '@/features/gacha/services/links'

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
    expect(shopeeFoodUrl('Phở bò')).toBe(
      'https://shopeefood.vn/ho-chi-minh/food/danh-sach-dia-diem-giao-tan-noi?q=Ph%E1%BB%9F%20b%C3%B2',
    )
    expect(shopeeFoodUrl('Bún chả', 'ha-noi')).toContain('shopeefood.vn/ha-noi/food/')
    expect(imageSearchUrl('Phở bò')).toBe('https://www.google.com/search?tbm=isch&q=Ph%E1%BB%9F%20b%C3%B2')
    expect(youtubeSearchUrl('cách làm chè')).toBe(
      'https://www.youtube.com/results?search_query=c%C3%A1ch%20l%C3%A0m%20ch%C3%A8',
    )
  })
})

describe('searchTermOf', () => {
  it('ưu tiên searchName, không có thì dùng tên', () => {
    expect(searchTermOf({ name: 'Cơm Biryani', searchName: 'Biryani' })).toBe('Biryani')
    expect(searchTermOf({ name: 'Huevos Rotos' })).toBe('Huevos Rotos')
  })
})
