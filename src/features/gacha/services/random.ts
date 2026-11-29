/** Trả về số trong [0, 1). Inject được để test ổn định. */
export type Rng = () => number

export const pickOne = <T,>(items: readonly T[], rng: Rng): T =>
  items[Math.min(items.length - 1, Math.floor(rng() * items.length))]

export const uniq = <T,>(items: readonly T[]): T[] => [...new Set(items)]
