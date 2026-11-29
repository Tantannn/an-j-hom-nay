interface CheckChipGroupProps<T extends string> {
  label: string
  hint?: string
  options: readonly T[]
  selected: readonly T[]
  labels: Record<T, string>
  /** Nhãn của ô "tất cả" — được tick khi không chọn ô nào. */
  allLabel: string
  disabled?: boolean
  onToggle: (v: T) => void
  onClear: () => void
}

/** Nhóm checkbox dạng chip, chọn nhiều. Checkbox thật (ẩn trực quan) để giữ bàn phím + trình đọc màn hình. */
export function CheckChipGroup<T extends string>({
  label,
  hint,
  options,
  selected,
  labels,
  allLabel,
  disabled,
  onToggle,
  onClear,
}: CheckChipGroupProps<T>) {
  const noneSelected = selected.length === 0

  return (
    <fieldset className="chip-group" disabled={disabled}>
      <legend className="chip-group__label">
        {label}
        {hint && <span className="chip-group__hint"> — {hint}</span>}
      </legend>
      <div className="chip-group__chips">
        <label className="chip">
          <input type="checkbox" className="visually-hidden" checked={noneSelected} onChange={onClear} />
          {allLabel}
        </label>
        {options.map((opt) => (
          <label key={opt} className="chip">
            <input
              type="checkbox"
              className="visually-hidden"
              checked={selected.includes(opt)}
              onChange={() => onToggle(opt)}
            />
            {labels[opt]}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
