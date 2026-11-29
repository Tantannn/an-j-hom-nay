import { describe, expect, it } from 'vitest'
import { slugify } from '@/lib/text'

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
