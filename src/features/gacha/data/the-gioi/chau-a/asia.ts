import type { ForeignFood } from '@/features/gacha/types'
import { AN_DO } from './anDo'
import { DAI_LOAN } from './daiLoan'
import { CAMPUCHIA, INDONESIA, LAO, MALAYSIA, MYANMAR, PHILIPPINES, SINGAPORE } from './dongNamA'
import { HAN_QUOC } from './hanQuoc'
import { NHAT_BAN } from './nhatBan'
import { THAI_LAN } from './thaiLan'
import { TRUNG_QUOC } from './trungQuoc'

export const ASIA_FOODS: readonly ForeignFood[] = [
  ...HAN_QUOC,
  ...NHAT_BAN,
  ...TRUNG_QUOC,
  ...DAI_LOAN,
  ...THAI_LAN,
  ...AN_DO,
  ...SINGAPORE,
  ...MALAYSIA,
  ...INDONESIA,
  ...PHILIPPINES,
  ...CAMPUCHIA,
  ...LAO,
  ...MYANMAR,
]
