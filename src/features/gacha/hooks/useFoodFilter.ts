import { useState } from 'react'
import { readFilter, writeFilter } from '@/features/gacha/services/filter'
import type { FoodFilter } from '@/features/gacha/types'

/** Bộ lọc sống trong URL (?mien=…&loai=…) để chia sẻ link và giữ khi tải lại trang. */
export function useFoodFilter() {
  const [filter, setFilterState] = useState<FoodFilter>(() => readFilter(window.location.search))

  function setFilter(next: FoodFilter) {
    setFilterState(next)
    const url = new URL(window.location.href)
    writeFilter(url.searchParams, next)
    window.history.replaceState(null, '', url)
  }

  return { filter, setFilter }
}
