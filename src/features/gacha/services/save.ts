import { HISTORY_LIMIT, PITY_LIMIT } from '@/features/gacha/constants'
import type { HistoryEntry, SaveState } from '@/features/gacha/types'

export const EMPTY_SAVE: SaveState = { pity: 0, collected: [], history: [] }

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null

function isHistoryEntry(v: unknown): v is HistoryEntry {
  return isRecord(v) && typeof v.foodId === 'string' && typeof v.at === 'number'
}

/** Boundary cho dữ liệu localStorage: chỉ giữ id còn tồn tại, mọi thứ hỏng thì về mặc định. */
export function parseSave(raw: unknown, knownIds: ReadonlySet<string>): SaveState {
  if (!isRecord(raw)) return EMPTY_SAVE
  const pity =
    typeof raw.pity === 'number' && Number.isInteger(raw.pity) && raw.pity >= 0 && raw.pity < PITY_LIMIT
      ? raw.pity
      : 0
  const collected = Array.isArray(raw.collected)
    ? raw.collected.filter((id): id is string => typeof id === 'string' && knownIds.has(id))
    : []
  const history = Array.isArray(raw.history)
    ? raw.history.filter(isHistoryEntry).filter((h) => knownIds.has(h.foodId)).slice(0, HISTORY_LIMIT)
    : []
  return { pity, collected: [...new Set(collected)], history }
}
