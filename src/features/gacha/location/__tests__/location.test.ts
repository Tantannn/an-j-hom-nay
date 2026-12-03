import { describe, expect, it } from 'vitest'
import { DEFAULT_LOCATION, parseLocationPref } from '@/features/gacha/location/location'

describe('parseLocationPref', () => {
  it('rác hoặc null thì về mặc định', () => {
    expect(parseLocationPref(null)).toEqual(DEFAULT_LOCATION)
    expect(parseLocationPref('ha-noi')).toEqual(DEFAULT_LOCATION)
    expect(parseLocationPref({ city: 'paris' })).toEqual(DEFAULT_LOCATION)
  })

  it('giữ thành phố hợp lệ, bỏ trường lạ (vd area cũ)', () => {
    expect(parseLocationPref({ city: 'ha-noi', area: 'Cầu Giấy' })).toEqual({ city: 'ha-noi' })
  })
})
