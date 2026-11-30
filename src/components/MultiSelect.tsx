import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { vi } from '@/i18n'
import { matchesQuery } from '@/lib/text'

/** Chỉ hiện ô tìm khi danh sách đủ dài để cần tìm. */
const SEARCH_MIN_OPTIONS = 7

interface MultiSelectProps<T extends string> {
  label: string
  options: readonly T[]
  selected: readonly T[]
  labels: Record<T, string>
  /** Nhãn "tất cả" — được tick khi không chọn mục nào. */
  allLabel: string
  disabled?: boolean
  /** Lý do bị khoá — hiện thành tooltip khi disabled. */
  disabledHint?: string
  onToggle: (v: T) => void
  onClear: () => void
}

/** Dropdown chọn nhiều: nút tóm tắt + popover checkbox. Đóng khi bấm ra ngoài hoặc Esc. */
export const MultiSelect = <T extends string>({
  label,
  options,
  selected,
  labels,
  allLabel,
  disabled,
  disabledHint,
  onToggle,
  onClear,
}: MultiSelectProps<T>) => {
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const panelId = useId()
  const hintId = useId()
  const hint = disabled ? disabledHint : undefined

  const summary =
    selected.length === 0
      ? allLabel
      : selected.length <= 2
        ? selected.map((v) => labels[v]).join(', ')
        : vi.filter.selectedCount(selected.length)
  const searchable = options.length >= SEARCH_MIN_OPTIONS
  const visible = options.filter((opt) => matchesQuery(labels[opt], query))

  const close = () => {
    setOpen(false)
    setQuery('')
  }

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close()
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'Escape' || !open) return
    e.stopPropagation()
    close()
    buttonRef.current?.focus()
  }

  return (
    <div className="multi-select" ref={rootRef} title={hint} onKeyDown={onKeyDown}>
      <button
        ref={buttonRef}
        type="button"
        className="multi-select__button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-pressed={selected.length > 0}
        disabled={disabled}
        aria-describedby={hint ? hintId : undefined}
        onClick={() => (open ? close() : setOpen(true))}
      >
        <span className="multi-select__label">{label}</span>
        <span className="multi-select__value">{summary}</span>
        <span aria-hidden="true">▾</span>
      </button>
      {hint && (
        <span id={hintId} className="visually-hidden">
          {hint}
        </span>
      )}
      {open && !disabled && (
        <fieldset id={panelId} className="multi-select__panel">
          <legend className="visually-hidden">{label}</legend>
          {searchable && (
            <input
              type="search"
              className="multi-select__search"
              placeholder={vi.filter.search}
              aria-label={vi.filter.searchIn(label)}
              value={query}
              autoFocus
              onChange={(e) => setQuery(e.target.value)}
            />
          )}
          {!query && (
            <label className="multi-select__option">
              <input type="checkbox" checked={selected.length === 0} onChange={onClear} />
              {allLabel}
            </label>
          )}
          {visible.length === 0 && <p className="multi-select__empty">{vi.filter.noMatch}</p>}
          {visible.map((opt) => (
            <label key={opt} className="multi-select__option">
              <input type="checkbox" checked={selected.includes(opt)} onChange={() => onToggle(opt)} />
              {labels[opt]}
            </label>
          ))}
        </fieldset>
      )}
    </div>
  )
}
