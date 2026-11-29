import type { ReactNode } from 'react'
import { CheckChipGroup } from '@/components'
import { vi } from '@/i18n'
import { CATEGORIES, CONTINENTS, REGION_CHOICES } from '@/features/gacha/constants'
import { includesVietnam, toggleMulti, visibleCountries, withCountries, withCuisines } from '@/features/gacha/services/filter'
import type { Category, FoodFilter } from '@/features/gacha/types'

interface FilterBarProps {
  filter: FoodFilter
  /** Số món mỗi loại theo các bộ lọc khác — chỉ dùng để ẩn loại không có món. */
  categoryCounts: Partial<Record<Category, number>>
  poolSize: number
  disabled: boolean
  onChange: (next: FoodFilter) => void
  /** Hành động đặt cạnh số món (vd. nút xem danh sách). */
  children?: ReactNode
}


export const FilterBar = ({ filter, categoryCounts, poolSize, disabled, onChange, children }: FilterBarProps) => {
  const categoryOptions = CATEGORIES.filter((c) => categoryCounts[c])
  const countryOptions = visibleCountries(filter.cuisines)
  const countryLabels = { ...vi.country, 'viet-nam': vi.filter.homeCountry }

  return (
    <section className="filter-bar">
      <CheckChipGroup
        label={vi.filter.continent}
        hint={vi.filter.multiHint}
        options={CONTINENTS}
        selected={filter.cuisines}
        labels={vi.cuisine}
        allLabel={vi.cuisine['tat-ca']}
        disabled={disabled}
        onToggle={(c) => onChange(withCuisines(filter, toggleMulti(filter.cuisines, c, CONTINENTS)))}
        onClear={() => onChange(withCuisines(filter, []))}
      />
      {countryOptions.length > 0 && (
        <CheckChipGroup
          label={vi.filter.cuisine}
          hint={vi.filter.multiHint}
          options={countryOptions}
          selected={filter.countries}
          labels={countryLabels}
          allLabel={vi.cuisine['tat-ca']}
          disabled={disabled}
          onToggle={(c) => onChange(withCountries(filter, toggleMulti(filter.countries, c, countryOptions)))}
          onClear={() => onChange(withCountries(filter, []))}
        />
      )}
      {includesVietnam(filter) && (
        <CheckChipGroup
          label={vi.filter.region}
          hint={vi.filter.multiHint}
          options={REGION_CHOICES}
          selected={filter.regions}
          labels={vi.region}
          allLabel={vi.region['tat-ca']}
          disabled={disabled}
          onToggle={(r) => onChange({ ...filter, regions: toggleMulti(filter.regions, r, REGION_CHOICES) })}
          onClear={() => onChange({ ...filter, regions: [] })}
        />
      )}
      <div>
        <button
          type="button"
          className="chip"
          aria-pressed={filter.homeCookOnly}
          disabled={disabled}
          onClick={() => onChange({ ...filter, homeCookOnly: !filter.homeCookOnly })}
        >
          {vi.filter.homeCook}
        </button>
      </div>
      <CheckChipGroup
        label={vi.filter.category}
        hint={vi.filter.multiHint}
        options={categoryOptions}
        selected={filter.categories}
        labels={vi.category}
        allLabel={vi.category['tat-ca']}
        disabled={disabled}
        onToggle={(c) => onChange({ ...filter, categories: toggleMulti(filter.categories, c, categoryOptions) })}
        onClear={() => onChange({ ...filter, categories: [] })}
      />
      <div className="filter-bar__footer">
        <p className="filter-bar__count">{vi.filter.poolSize(poolSize)}</p>
        {children}
      </div>
    </section>
  )
}
