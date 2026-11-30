import type { ReactNode } from 'react'
import { MultiSelect } from '@/components'
import { vi } from '@/i18n'
import { CATEGORIES, CONTINENTS, REGION_CHOICES } from '@/features/gacha/constants'
import {
  includesVietnam,
  toggleMulti,
  visibleCountries,
  withCountries,
  withCuisines,
} from '@/features/gacha/services/filter'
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
      <div className="filter-bar__selects">
        <MultiSelect
          label={vi.filter.continent}
          options={CONTINENTS}
          selected={filter.cuisines}
          labels={vi.cuisine}
          allLabel={vi.cuisine['tat-ca']}
          disabled={disabled}
          onToggle={(c) => onChange(withCuisines(filter, toggleMulti(filter.cuisines, c, CONTINENTS)))}
          onClear={() => onChange(withCuisines(filter, []))}
        />
        {countryOptions.length > 0 && (
          <MultiSelect
            label={vi.filter.cuisine}
            options={countryOptions}
            selected={filter.countries}
            labels={countryLabels}
            allLabel={vi.cuisine['tat-ca']}
            disabled={disabled}
            onToggle={(c) => onChange(withCountries(filter, toggleMulti(filter.countries, c, countryOptions)))}
            onClear={() => onChange(withCountries(filter, []))}
          />
        )}
        <MultiSelect
          label={vi.filter.region}
          options={REGION_CHOICES}
          selected={filter.regions}
          labels={vi.region}
          allLabel={vi.region['tat-ca']}
          disabled={disabled || !includesVietnam(filter)}
          disabledHint={vi.filter.regionHint}
          onToggle={(r) =>
            onChange({
              ...filter,
              regions: toggleMulti(filter.regions, r, REGION_CHOICES),
            })
          }
          onClear={() => onChange({ ...filter, regions: [] })}
        />
        <MultiSelect
          label={vi.filter.category}
          options={categoryOptions}
          selected={filter.categories}
          labels={vi.category}
          allLabel={vi.category['tat-ca']}
          disabled={disabled}
          onToggle={(c) =>
            onChange({
              ...filter,
              categories: toggleMulti(filter.categories, c, categoryOptions),
            })
          }
          onClear={() => onChange({ ...filter, categories: [] })}
        />
      </div>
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
      <div className="filter-bar__footer">
        <p className="filter-bar__count">{vi.filter.poolSize(poolSize)}</p>
        {children}
      </div>
    </section>
  )
}
