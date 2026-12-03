import { useEffect, useRef, useState } from 'react'
import { readJson, writeJson } from '@/lib/storage'
import { HISTORY_LIMIT, SAVE_KEY, SPIN_MS } from '@/features/gacha/constants'
import { FOOD_BY_ID, LEGACY_IDS } from '@/features/gacha/data'
import { bestOf, markNew, pull } from '@/features/gacha/services/gachaMath'
import { EMPTY_SAVE, parseSave } from '@/features/gacha/services/save'
import type { Food, HistoryEntry, PullOutcome, SaveState } from '@/features/gacha/types'

const KNOWN_IDS: ReadonlySet<string> = new Set(FOOD_BY_ID.keys())
const loadSave = (): SaveState => parseSave(readJson(SAVE_KEY), KNOWN_IDS, LEGACY_IDS)

export function useGacha(pool: readonly Food[]) {
  const timer = useRef<number | null>(null)
  const [save, setSave] = useState<SaveState>(loadSave)
  const [results, setResults] = useState<PullOutcome[]>([])
  /** Món hiếm nhất của lượt đang quay — đích để vòng quay chốt về; null = không quay. */
  const [target, setTarget] = useState<Food | null>(null)
  const spinning = target !== null

  useEffect(() => writeJson(SAVE_KEY, save), [save])
  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current)
    },
    [],
  )

  function spin(count: number) {
    if (spinning) return
    const result = pull(pool, count, save.pity, Math.random)
    if (!result) return
    const outcomes = markNew(result.foods, save.collected)
    setTarget(bestOf(outcomes)?.food ?? null)
    setResults([])
    timer.current = window.setTimeout(() => {
      const now = Date.now()
      const entries: HistoryEntry[] = result.foods.map((f) => ({ foodId: f.id, at: now }))
      setSave((s) => ({
        pity: result.pity,
        collected: [...new Set([...s.collected, ...result.foods.map((f) => f.id)])],
        history: [...entries.reverse(), ...s.history].slice(0, HISTORY_LIMIT),
      }))
      setResults(outcomes)
      setTarget(null)
      timer.current = null
    }, SPIN_MS)
  }

  function reset() {
    setSave(EMPTY_SAVE)
    setResults([])
  }

  return { ...save, results, spinning, target, spin, reset }
}
