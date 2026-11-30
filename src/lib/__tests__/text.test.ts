import { describe, expect, it } from 'vitest'
import { matchesQuery, slugify } from '@/lib/text'

describe('slugify', () => {
  it('bỏ dấu và đ', () => {
    expect(slugify('Bánh đa cua Hải Phòng')).toBe('banh-da-cua-hai-phong')
  })
  it('gộp ký tự đặc biệt', () => {
    expect(slugify('  Bún • Phở & Mì!! ')).toBe('bun-pho-mi')
  })
  it('xử lý Đ hoa', () => {
    expect(slugify('Đậu phụ')).toBe('dau-phu')
  })
})

describe('matchesQuery', () => {
  it('bỏ qua dấu và hoa thường', () => {
    expect(matchesQuery('Nhật Bản', 'nhat')).toBe(true)
    expect(matchesQuery('Đài Loan', 'dai')).toBe(true)
    expect(matchesQuery('Việt Nam', 'VIỆT')).toBe(true)
  })
  it('rỗng khớp tất cả, không khớp thì false', () => {
    expect(matchesQuery('Pháp', '  ')).toBe(true)
    expect(matchesQuery('Pháp', 'y')).toBe(false)
  })
})
