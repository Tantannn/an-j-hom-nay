import { describe, expect, it } from 'vitest'
import { PITY_LIMIT } from '@/features/gacha/constants'
import { EMPTY_SAVE, parseSave } from '@/features/gacha/services/save'

const KNOWN = new Set(['a', 'b'])

describe('parseSave', () => {
  it('dữ liệu rác về mặc định', () => {
    expect(parseSave(null, KNOWN)).toEqual(EMPTY_SAVE)
    expect(parseSave('hỏng', KNOWN)).toEqual(EMPTY_SAVE)
  })
  it('giữ dữ liệu hợp lệ, bỏ id không tồn tại và trùng', () => {
    const raw = {
      pity: 5,
      collected: ['a', 'a', 'zzz', 3],
      history: [{ foodId: 'b', at: 1 }, { foodId: 'zzz', at: 2 }, { bad: true }],
    }
    expect(parseSave(raw, KNOWN)).toEqual({ pity: 5, collected: ['a'], history: [{ foodId: 'b', at: 1 }] })
  })
  it('đổi id cũ (món đã đổi tên) sang id mới, kể cả khi trùng sau khi đổi', () => {
    const legacy = new Map([['old-a', 'a']])
    const raw = { pity: 0, collected: ['old-a', 'a'], history: [{ foodId: 'old-a', at: 2 }] }
    expect(parseSave(raw, KNOWN, legacy)).toEqual({ pity: 0, collected: ['a'], history: [{ foodId: 'a', at: 2 }] })
  })
  it('pity ngoài khoảng về 0', () => {
    expect(parseSave({ pity: PITY_LIMIT }, KNOWN).pity).toBe(0)
    expect(parseSave({ pity: -1 }, KNOWN).pity).toBe(0)
  })
})
