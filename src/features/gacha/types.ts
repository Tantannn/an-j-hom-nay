export type Region = 'bac' | 'trung' | 'nam' | 'toan-quoc'

export type Category =
  | 'bun-pho'
  | 'mi-y'
  | 'com-chao'
  | 'banh'
  | 'mon-com'
  | 'lau'
  | 'mon-man'
  | 'an-vat'
  | 'trang-mieng'
  | 'do-uong'

export type Rarity = 'thuong' | 'hiem' | 'su-thi' | 'huyen-thoai'

export type ForeignCountry =
  | 'han-quoc'
  | 'nhat-ban'
  | 'trung-quoc'
  | 'dai-loan'
  | 'thai-lan'
  | 'an-do'
  | 'singapore'
  | 'malaysia'
  | 'indonesia'
  | 'philippines'
  | 'campuchia'
  | 'lao'
  | 'myanmar'
  | 'phap'
  | 'y'
  | 'tay-ban-nha'
  | 'duc'
  | 'anh'
  | 'hy-lap'
  | 'nga'
  | 'tho-nhi-ky'
  | 'my'
  | 'mexico'
  | 'brazil'
  | 'peru'
  | 'argentina'

export type Country = 'viet-nam' | ForeignCountry

/** Châu lục — Việt Nam thuộc châu Á. */
export type Continent = 'chau-a' | 'chau-au' | 'chau-my'

interface FoodBase {
  id: string
  name: string
  emoji: string
  category: Category
  rarity: Rarity
  desc: string
  /** Dễ tự nấu ở nhà. */
  homeCook: boolean
}

/** Món Việt có vùng miền; món nước ngoài chỉ có quốc gia. */
export interface VietFood extends FoodBase {
  country: 'viet-nam'
  region: Region
}

export interface ForeignFood extends FoodBase {
  country: ForeignCountry
}

export type Food = VietFood | ForeignFood

export const ALL = 'tat-ca'
export type All = typeof ALL

export interface FoodFilter {
  /** Chỉ thu hẹp món Việt (món nước ngoài không bị ảnh hưởng). Rỗng = mọi miền. */
  regions: Region[]
  /** Rỗng = tất cả loại món. */
  categories: Category[]
  /** Châu lục. Rỗng = tất cả. */
  cuisines: Continent[]
  /** Quốc gia (thuộc các châu lục đã chọn). Chọn thì chỉ còn đúng các quốc gia đó. Rỗng = tất cả. */
  countries: Country[]
  /** Chỉ món tự nấu được. */
  homeCookOnly: boolean
}

/** Ảnh món từ Wikimedia Commons, tải sẵn vào `public/dishes/`. */
export interface DishPhoto {
  file: string
  author: string
  license: string
  source: string
}

export interface PullOutcome {
  food: Food
  isNew: boolean
}

export interface HistoryEntry {
  foodId: string
  at: number
}

export interface SaveState {
  pity: number
  collected: string[]
  history: HistoryEntry[]
}
