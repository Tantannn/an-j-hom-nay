import { useId, useRef, type MouseEvent } from 'react'
import { vi } from '@/i18n'
import { shopeeFoodUrl } from '@/features/gacha/services/links'
import { CITIES, isCitySlug } from '@/features/gacha/location/location'
import { locationStore } from '@/features/gacha/location/locationStore'
import { useLocationPref } from '@/features/gacha/location/useLocationPref'
import '@/features/gacha/location/location.css'

interface ShopeeFoodLinkProps {
  foodName: string
  searchTerm: string
  className: string
}

/** Button → native <dialog> (focus trap, Esc, focus return) to confirm the city, then open ShopeeFood. */
export const ShopeeFoodLink = ({ foodName, searchTerm, className }: ShopeeFoodLinkProps) => {
  const pref = useLocationPref()
  const titleId = useId()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const cityLabel = vi.city[pref.city]

  const close = () => dialogRef.current?.close()

  const handleBackdropClick = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) close()
  }

  return (
    <>
      <button type="button" className={`${className} shopee-link`} onClick={() => dialogRef.current?.showModal()}>
        <span className="food-card__link-icon" aria-hidden="true">
          🛵
        </span>
        {vi.result.orderShopeeFood}
      </button>
      <dialog ref={dialogRef} className="shopee-dialog" aria-labelledby={titleId} onClick={handleBackdropClick}>
        <div className="shopee-dialog__panel">
          <header className="shopee-dialog__header">
            <h2 id={titleId} className="shopee-dialog__title">
              {vi.shopee.title(foodName)}
            </h2>
            <button type="button" className="shopee-dialog__close" aria-label={vi.shopee.close} onClick={close}>
              ✕
            </button>
          </header>
          <label className="shopee-dialog__field">
            {vi.shopee.cityLabel}
            <select
              value={pref.city}
              onChange={(e) => {
                if (isCitySlug(e.target.value)) locationStore.set({ ...pref, city: e.target.value })
              }}
            >
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  {vi.city[c]}
                </option>
              ))}
            </select>
          </label>
          <p className="shopee-dialog__hint">{vi.shopee.hint}</p>
          <a
            className="btn btn--primary shopee-dialog__go"
            href={shopeeFoodUrl(searchTerm, pref.city)}
            target="_blank"
            rel="noreferrer"
            onClick={close}
          >
            {vi.shopee.open(cityLabel)}
          </a>
        </div>
      </dialog>
    </>
  )
}
