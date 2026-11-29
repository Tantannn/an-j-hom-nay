import { CONTINENT_OF, HOME_COUNTRY_SHARE } from '@/features/gacha/constants'
import { pickOne, uniq, type Rng } from '@/features/gacha/services/random'
import type { Category, Continent, Country, Food, Region } from '@/features/gacha/types'

/** Thứ tự các bước của vòng quay — giống thứ tự bộ lọc. */
export const STAGE_ORDER = ['continent', 'country', 'region', 'category'] as const
export type StageKind = (typeof STAGE_ORDER)[number]

export type Step =
  | { kind: 'continent'; value: Continent }
  | { kind: 'country'; value: Country }
  | { kind: 'region'; value: Region }
  | { kind: 'category'; value: Category }

/** Giá trị của món ở một bước; null = bước không áp dụng (món nước ngoài không có vùng miền). */
export const stepOf = (kind: StageKind, f: Food): Step | null => {
  switch (kind) {
    case 'continent':
      return { kind, value: CONTINENT_OF[f.country] }
    case 'country':
      return { kind, value: f.country }
    case 'region':
      return f.country === 'viet-nam' ? { kind, value: f.region } : null
    case 'category':
      return { kind, value: f.category }
  }
}

const valueOf = (kind: StageKind, f: Food): string | null => stepOf(kind, f)?.value ?? null

/** Các lựa chọn của một bước trong tập món hiện tại (bỏ món không áp dụng bước này). */
export const optionsOf = (kind: StageKind, foods: readonly Food[]): string[] =>
  uniq(foods.map((f) => valueOf(kind, f)).filter((v): v is string => v !== null))

export const narrow = (kind: StageKind, foods: readonly Food[], value: string): Food[] =>
  foods.filter((f) => valueOf(kind, f) === value)

/** Việt Nam được HOME_COUNTRY_SHARE cơ hội ở bước quốc gia; các nước khác chia đều phần còn lại. */
const pickValue = (kind: StageKind, options: readonly string[], rng: Rng): string => {
  if (kind !== 'country' || !options.includes('viet-nam') || options.length === 1) return pickOne(options, rng)
  return rng() < HOME_COUNTRY_SHARE ? 'viet-nam' : pickOne(options.filter((c) => c !== 'viet-nam'), rng)
}

/**
 * Đi lần lượt châu lục → quốc gia → vùng miền → loại món, mỗi bước chọn đều trong các lựa chọn
 * còn lại (bước chỉ có 1 lựa chọn thì coi như bỏ qua). Trả về các món còn lại sau bước cuối.
 */
export const pickPath = (source: readonly Food[], rng: Rng): Food[] => {
  let foods: readonly Food[] = source
  for (const kind of STAGE_ORDER) {
    const options = optionsOf(kind, foods)
    if (options.length === 0) continue
    foods = narrow(kind, foods, options.length === 1 ? options[0] : pickValue(kind, options, rng))
  }
  return [...foods]
}

/** Các bước thật sự cần quay (> 1 lựa chọn) trên đường dẫn tới món đích. */
export const activeStages = (pool: readonly Food[], target: Food): { kind: StageKind; options: string[] }[] => {
  const stages: { kind: StageKind; options: string[] }[] = []
  let foods: readonly Food[] = pool
  for (const kind of STAGE_ORDER) {
    const value = valueOf(kind, target)
    if (value === null) continue
    const options = optionsOf(kind, foods)
    if (options.length > 1) stages.push({ kind, options })
    foods = narrow(kind, foods, value)
  }
  return stages
}
