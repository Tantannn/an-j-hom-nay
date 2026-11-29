import type { ForeignFood } from '@/features/gacha/types'
import { ASIA_FOODS } from './chau-a'
import { ANH, DUC, HY_LAP, NGA, PHAP, TAY_BAN_NHA, THO_NHI_KY, Y } from './chauAu'
import { ARGENTINA, BRAZIL, MEXICO, MY, PERU } from './chauMy'
import { TU_NAU_CHAU_A, TU_NAU_CHAU_AU, TU_NAU_CHAU_MY } from './tu-nau'

export const WORLD_FOODS: readonly ForeignFood[] = [
  ...ASIA_FOODS,
  ...PHAP,
  ...Y,
  ...TAY_BAN_NHA,
  ...DUC,
  ...ANH,
  ...HY_LAP,
  ...NGA,
  ...THO_NHI_KY,
  ...MY,
  ...MEXICO,
  ...BRAZIL,
  ...PERU,
  ...ARGENTINA,
  ...TU_NAU_CHAU_A,
  ...TU_NAU_CHAU_AU,
  ...TU_NAU_CHAU_MY,
]
