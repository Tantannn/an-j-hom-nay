import { CATEGORIES, CONTINENT_OF, CONTINENTS, COUNTRIES, REGION_CHOICES } from '@/features/gacha/constants'
import type { Category, Continent, Country, Food, FoodFilter } from '@/features/gacha/types'

export const DEFAULT_FILTER: FoodFilter = { regions: [], categories: [], cuisines: [], countries: [], homeCookOnly: false }

const PARAM_REGION = 'mien'
const PARAM_CATEGORY = 'loai'
const PARAM_CUISINE = 'chau'
const PARAM_COUNTRY = 'nuoc'
const PARAM_HOME_COOK = 'tu-nau'

/** Quốc gia thuộc các châu lục đang chọn (Việt Nam đứng đầu, thuộc châu Á). */
export const visibleCountries = (cuisines: readonly Continent[]): Country[] =>
  COUNTRIES.filter((c) => cuisines.length === 0 || cuisines.includes(CONTINENT_OF[c]))

/** Đã chọn quốc gia thì chỉ còn đúng các quốc gia đó (mọi châu lục). */
const matchesCountry = (country: Country, countries: FoodFilter['countries']): boolean =>
  countries.length === 0 || countries.includes(country)

/** Vùng miền chỉ có nghĩa khi món Việt còn trong máy. */
export const includesVietnam = (filter: Pick<FoodFilter, 'cuisines' | 'countries'>): boolean =>
  visibleCountries(filter.cuisines).includes('viet-nam') && matchesCountry('viet-nam', filter.countries)

/** Vùng miền chỉ thu hẹp món Việt; món "khắp ba miền" khớp mọi vùng. */
const matchesRegion = (f: Food, regions: FoodFilter['regions']): boolean =>
  regions.length === 0 || f.country !== 'viet-nam' || f.region === 'toan-quoc' || regions.includes(f.region)

/** Danh sách rỗng = tất cả. */
export const filterFoods = (foods: readonly Food[], filter: FoodFilter): Food[] =>
  foods.filter(
    (f) =>
      matchesRegion(f, filter.regions) &&
      matchesCountry(f.country, filter.countries) &&
      (filter.categories.length === 0 || filter.categories.includes(f.category)) &&
      (filter.cuisines.length === 0 || filter.cuisines.includes(CONTINENT_OF[f.country])) &&
      (!filter.homeCookOnly || f.homeCook),
  )

/** Số món mỗi loại theo các bộ lọc còn lại (bỏ qua bộ lọc loại) — loại 0 món thì không hiện chip. */
export const countByCategory = (foods: readonly Food[], filter: FoodFilter): Partial<Record<Category, number>> => {
  const counts: Partial<Record<Category, number>> = {}
  for (const f of filterFoods(foods, { ...filter, categories: [] })) counts[f.category] = (counts[f.category] ?? 0) + 1
  return counts
}

/** Bỏ các loại đã chọn nhưng không còn món (vd. đổi sang châu Âu thì không có Lẩu). */
export const normalizeFilter = (foods: readonly Food[], filter: FoodFilter): FoodFilter => {
  const counts = countByCategory(foods, filter)
  const available = CATEGORIES.filter((c) => counts[c])
  const kept = filter.categories.filter((c) => counts[c])
  return { ...filter, categories: kept.length === available.length ? [] : kept }
}

/** Bật/tắt một mục; chọn đủ mọi mục thì quy về "tất cả" (mảng rỗng). Giữ thứ tự của `all`. */
export const toggleMulti = <T,>(selected: readonly T[], value: T, all: readonly T[]): T[] => {
  const next = selected.includes(value) ? selected.filter((v) => v !== value) : [...selected, value]
  if (next.length === all.length) return []
  return all.filter((v) => next.includes(v))
}

/** Đổi châu lục; bỏ châu nào thì bỏ quốc gia của châu đó. */
export const withCuisines = (filter: FoodFilter, cuisines: Continent[]): FoodFilter => {
  const visible = visibleCountries(cuisines)
  return withCountries({ ...filter, cuisines }, filter.countries.filter((c) => visible.includes(c)))
}

/** Đổi quốc gia; Việt Nam bị loại khỏi máy thì reset vùng miền. */
export const withCountries = (filter: FoodFilter, countries: Country[]): FoodFilter => {
  const next = { ...filter, countries }
  return includesVietnam(next) ? next : { ...next, regions: [] }
}

const readList = <T extends string>(params: URLSearchParams, key: string, all: readonly T[]): T[] => {
  const picked = (params.get(key) ?? '').split(',')
  const list = all.filter((v) => picked.includes(v))
  return list.length === all.length ? [] : list
}

const writeList = (params: URLSearchParams, key: string, list: readonly string[]): void => {
  if (list.length === 0) params.delete(key)
  else params.set(key, list.join(','))
}

export const readFilter = (search: string): FoodFilter => {
  const params = new URLSearchParams(search)
  const filter: FoodFilter = {
    regions: readList(params, PARAM_REGION, REGION_CHOICES),
    categories: readList(params, PARAM_CATEGORY, CATEGORIES),
    cuisines: readList(params, PARAM_CUISINE, CONTINENTS),
    countries: readList(params, PARAM_COUNTRY, COUNTRIES),
    homeCookOnly: params.get(PARAM_HOME_COOK) === '1',
  }
  return withCuisines(filter, filter.cuisines)
}

export const writeFilter = (params: URLSearchParams, filter: FoodFilter): void => {
  writeList(params, PARAM_REGION, filter.regions)
  writeList(params, PARAM_CATEGORY, filter.categories)
  writeList(params, PARAM_CUISINE, filter.cuisines)
  writeList(params, PARAM_COUNTRY, filter.countries)
  if (filter.homeCookOnly) params.set(PARAM_HOME_COOK, '1')
  else params.delete(PARAM_HOME_COOK)
}
