interface ChipGroupProps<T extends string> {
  label: string
  options: readonly T[]
  value: T
  labels: Record<T, string>
  disabled?: boolean
  onSelect: (v: T) => void
}

/** Nhóm nút chọn một (toggle chips) có aria-pressed. */
export function ChipGroup<T extends string>({ label, options, value, labels, disabled, onSelect }: ChipGroupProps<T>) {
  return (
    <div className="chip-group" role="group" aria-label={label}>
      <span className="chip-group__label">{label}</span>
      <div className="chip-group__chips">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            className="chip"
            aria-pressed={opt === value}
            disabled={disabled}
            onClick={() => onSelect(opt)}
          >
            {labels[opt]}
          </button>
        ))}
      </div>
    </div>
  )
}
