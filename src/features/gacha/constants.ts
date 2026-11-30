import type { Category, Continent, Country, Rarity, Region } from '@/features/gacha/types'

/** Thấp → cao. Thứ tự này quyết định "hiếm hơn". */
export const RARITY_ORDER: readonly Rarity[] = ['thuong', 'hiem', 'su-thi', 'huyen-thoai']

export const RARITY_WEIGHTS: Record<Rarity, number> = {
  thuong: 60,
  hiem: 28,
  'su-thi': 10,
  'huyen-thoai': 2,
}

/** Số lần quay tối đa trước khi chắc chắn ra độ hiếm cao nhất trong máy. */
export const PITY_LIMIT = 40
/** Quay nhiều lần: lần cuối chắc chắn từ độ hiếm này trở lên. */
export const MULTI_PULL = 10
export const MULTI_GUARANTEE: Rarity = 'hiem'

/** Tổng thời gian quay, chia đều cho các bước cần quay (châu lục → quốc gia → vùng miền → loại món) + món. */
export const SPIN_MS = 3600
/** Số mục trên mỗi dải cuộn (mục cuối là đích). */
export const REEL_STRIP_LENGTH = 16
export const HISTORY_LIMIT = 60
export const SAVE_KEY = 'an-gi-hom-nay:v1'
export const SOUND_MUTED_KEY = 'an-gi-hom-nay:muted'

/** Độ hiếm được "ăn mừng": máy rung + loé sáng; riêng CONFETTI_RARITY có thêm pháo giấy. */
export const CELEBRATE_RARITIES: readonly Rarity[] = ['su-thi', 'huyen-thoai']
export const CONFETTI_RARITY: Rarity = 'huyen-thoai'
/** Tiếng tick gần nhau hơn mức này bị gộp (đầu dải quay rất nhanh). */
export const TICK_MIN_GAP_MS = 35

/** Chip vùng miền; món "khắp ba miền" tự khớp mọi lựa chọn nên không có chip riêng. */
export const REGION_CHOICES: readonly Region[] = ['bac', 'trung', 'nam']
export const CATEGORIES: readonly Category[] = [
  'bun-pho',
  'mi-y',
  'com-chao',
  'banh',
  'mon-com',
  'lau',
  'mon-man',
  'an-vat',
  'trang-mieng',
  'do-uong',
]
export const CONTINENTS: readonly Continent[] = ['chau-a', 'chau-au', 'chau-my']

export const CONTINENT_OF: Record<Country, Continent> = {
  'viet-nam': 'chau-a',
  'han-quoc': 'chau-a',
  'nhat-ban': 'chau-a',
  'trung-quoc': 'chau-a',
  'dai-loan': 'chau-a',
  'thai-lan': 'chau-a',
  'an-do': 'chau-a',
  singapore: 'chau-a',
  malaysia: 'chau-a',
  indonesia: 'chau-a',
  philippines: 'chau-a',
  campuchia: 'chau-a',
  lao: 'chau-a',
  myanmar: 'chau-a',
  phap: 'chau-au',
  y: 'chau-au',
  'tay-ban-nha': 'chau-au',
  duc: 'chau-au',
  anh: 'chau-au',
  'hy-lap': 'chau-au',
  nga: 'chau-au',
  'tho-nhi-ky': 'chau-au',
  my: 'chau-my',
  mexico: 'chau-my',
  brazil: 'chau-my',
  peru: 'chau-my',
  argentina: 'chau-my',
}

export const CONTINENT_EMOJI: Record<Continent, string> = {
  'chau-a': '🌏',
  'chau-au': '🌍',
  'chau-my': '🌎',
}

/** Mọi quốc gia theo thứ tự hiển thị (Việt Nam đầu tiên, rồi nhóm theo châu lục). */
export const COUNTRIES = Object.keys(CONTINENT_OF) as Country[]

/** Khi vòng quay chọn trúng châu Á, Việt Nam chiếm phần này; các nước châu Á khác chia nhau phần còn lại. */
export const HOME_COUNTRY_SHARE = 0.5
