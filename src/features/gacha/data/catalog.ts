import type { Food } from '@/features/gacha/types'
import { AN_VAT } from './anVat'
import { BANH } from './banh'
import { BUN_PHO } from './bunPho'
import { COM_CHAO } from './comChao'
import { COMBO_FOODS } from './combos'
import { DO_UONG } from './doUong'
import { HOME_COOK_NAMES } from './homeCook'
import { LAU } from './lau'
import { MON_COM } from './monCom'
import { MON_MAN } from './monMan'
import { WORLD_FOODS } from './the-gioi'
import { TRANG_MIENG } from './trangMieng'

const HANDPICKED: readonly Food[] = [
  ...BUN_PHO,
  ...COM_CHAO,
  ...BANH,
  ...MON_COM,
  ...LAU,
  ...MON_MAN,
  ...AN_VAT,
  ...TRANG_MIENG,
  ...DO_UONG,
  ...WORLD_FOODS,
]

const nameKey = (f: Food) => f.name.toLocaleLowerCase('vi')
const handpickedNames = new Set(HANDPICKED.map(nameKey))

const isHomeCook = (f: Food) =>
  f.homeCook || (f.country === 'viet-nam' && f.category === 'mon-com') || HOME_COOK_NAMES.has(f.name)

/** Món viết tay có mô tả riêng nên được ưu tiên; món ghép trùng tên sẽ bị bỏ. */
export const FOODS: readonly Food[] = [
  ...HANDPICKED,
  ...COMBO_FOODS.filter((f) => !handpickedNames.has(nameKey(f))),
].map((f) => ({ ...f, homeCook: isHomeCook(f) }))

export const FOOD_BY_ID: ReadonlyMap<string, Food> = new Map(FOODS.map((f) => [f.id, f]))
