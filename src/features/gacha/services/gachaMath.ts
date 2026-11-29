import { MULTI_GUARANTEE, MULTI_PULL, PITY_LIMIT, RARITY_ORDER, RARITY_WEIGHTS } from '@/features/gacha/constants'
import { pickOne, type Rng } from '@/features/gacha/services/random'
import { pickPath } from '@/features/gacha/services/stages'
import type { Food, PullOutcome, Rarity } from '@/features/gacha/types'

export interface PullResult {
  foods: Food[]
  pity: number
}

export const rankOf = (r: Rarity): number => RARITY_ORDER.indexOf(r)

export const availableRarities = (pool: readonly Food[]): Rarity[] =>
  RARITY_ORDER.filter((r) => pool.some((f) => f.rarity === r))

/** Weights are renormalised over rarities actually present in the filtered pool. */
export const rollRarity = (available: readonly Rarity[], rng: Rng): Rarity => {
  const total = available.reduce((sum, r) => sum + RARITY_WEIGHTS[r], 0)
  let x = rng() * total
  for (const r of available) {
    x -= RARITY_WEIGHTS[r]
    if (x < 0) return r
  }
  return available[available.length - 1]
}

/**
 * Quay `count` lần: châu lục → quốc gia → vùng miền → loại món → độ hiếm → món. Pity tăng mỗi lần
 * không ra độ hiếm cao nhất của máy, chạm PITY_LIMIT thì chắc chắn ra. Quay ≥ MULTI_PULL: lần cuối chắc
 * chắn ≥ MULTI_GUARANTEE nếu cả lượt toàn đồ thường. Khi bị ép độ hiếm, các bước chỉ chọn trong món đủ hiếm.
 * Không lặp món trong một lượt; chỉ cho trùng khi nguồn đã hết món chưa ra.
 */
export const pull = (pool: readonly Food[], count: number, pity: number, rng: Rng): PullResult | null => {
  const available = availableRarities(pool)
  if (available.length === 0 || count < 1) return null
  const top = available[available.length - 1]
  const guaranteeFloor = available.find((r) => rankOf(r) >= rankOf(MULTI_GUARANTEE))

  const foods: Food[] = []
  let bestRank = -1
  let currentPity = pity
  for (let i = 0; i < count; i++) {
    const forced = currentPity + 1 >= PITY_LIMIT
    const isLastOfMulti = count >= MULTI_PULL && i === count - 1
    const needFloor = isLastOfMulti && guaranteeFloor !== undefined && bestRank < rankOf(guaranteeFloor)
    const source = forced
      ? pool.filter((f) => f.rarity === top)
      : needFloor
        ? pool.filter((f) => rankOf(f.rarity) >= rankOf(guaranteeFloor))
        : pool
    const unseen = source.filter((f) => !foods.includes(f))
    const candidates = pickPath(unseen.length > 0 ? unseen : source, rng)
    const rarity = forced ? top : rollRarity(availableRarities(candidates), rng)
    foods.push(pickOne(candidates.filter((f) => f.rarity === rarity), rng))
    bestRank = Math.max(bestRank, rankOf(rarity))
    currentPity = rarity === top ? 0 : currentPity + 1
  }
  return { foods, pity: currentPity }
}

/** Đánh dấu món lần đầu xuất hiện (so với bộ sưu tập + các món trước đó trong cùng lượt). */
export const markNew = (foods: readonly Food[], collected: Iterable<string>): PullOutcome[] => {
  const seen = new Set(collected)
  return foods.map((food) => {
    const isNew = !seen.has(food.id)
    seen.add(food.id)
    return { food, isNew }
  })
}

export const bestOf = (outcomes: readonly PullOutcome[]): PullOutcome | undefined =>
  outcomes.reduce<PullOutcome | undefined>(
    (best, o) => (!best || rankOf(o.food.rarity) > rankOf(best.food.rarity) ? o : best),
    undefined,
  )
