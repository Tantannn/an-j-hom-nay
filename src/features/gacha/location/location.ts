/** ShopeeFood city slugs — the URL path segment shopeefood.vn/<slug>/food/… */
export const CITIES = ['ho-chi-minh', 'ha-noi', 'da-nang', 'hai-phong', 'can-tho'] as const
export type CitySlug = (typeof CITIES)[number]

export interface LocationPref {
  city: CitySlug
}

export const DEFAULT_LOCATION: LocationPref = { city: 'ho-chi-minh' }

export const isCitySlug = (value: unknown): value is CitySlug =>
  typeof value === 'string' && (CITIES as readonly string[]).includes(value)

/** Storage boundary: anything malformed falls back to the default; unknown keys are dropped. */
export const parseLocationPref = (raw: unknown): LocationPref => {
  if (typeof raw !== 'object' || raw === null) return DEFAULT_LOCATION
  const { city } = raw as Record<string, unknown>
  return { city: isCitySlug(city) ? city : DEFAULT_LOCATION.city }
}
