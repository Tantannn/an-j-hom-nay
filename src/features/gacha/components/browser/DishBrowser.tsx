import { useRef, useState, type MouseEvent } from 'react'
import { vi } from '@/i18n'
import { DishList } from '@/features/gacha/components/browser/DishList'
import { groupDishes } from '@/features/gacha/services/browse'
import type { Food } from '@/features/gacha/types'
import '@/features/gacha/components/browser/browser.css'

interface DishBrowserProps {
  pool: readonly Food[]
  collected: readonly string[]
}

/** Nút + hộp thoại (native <dialog>: tự giữ focus và đóng bằng Esc) xem các món trong máy. */
export function DishBrowser({ pool, collected }: DishBrowserProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [query, setQuery] = useState('')

  const groups = groupDishes(pool, query)
  const collectedSet = new Set(collected)
  const ownedCount = pool.filter((f) => collectedSet.has(f.id)).length

  function open() {
    dialogRef.current?.showModal()
  }

  function close() {
    dialogRef.current?.close()
  }

  function handleBackdropClick(e: MouseEvent<HTMLDialogElement>) {
    if (e.target === e.currentTarget) close()
  }

  return (
    <>
      <button type="button" className="btn btn--ghost" onClick={open} disabled={pool.length === 0}>
        📖 {vi.browser.open}
      </button>
      <dialog
        ref={dialogRef}
        className="dish-browser"
        aria-labelledby="dish-browser-title"
        onClick={handleBackdropClick}
        onClose={() => setQuery('')}
      >
        <div className="dish-browser__panel">
          <header className="dish-browser__header">
            <h2 id="dish-browser-title" className="dish-browser__title">
              {vi.browser.title}
            </h2>
            <button type="button" className="dish-browser__close" aria-label={vi.browser.close} onClick={close}>
              ✕
            </button>
          </header>
          <p className="dish-browser__stats">{vi.browser.stats(pool.length, ownedCount)}</p>
          <input
            type="search"
            className="dish-browser__search"
            placeholder={vi.browser.search}
            aria-label={vi.browser.search}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <DishList groups={groups} collected={collectedSet} expanded={query.trim() !== '' || groups.length === 1} />
        </div>
      </dialog>
    </>
  )
}
