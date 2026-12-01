import { useState } from 'react'
import { vi } from '@/i18n'
import type { DishPhoto, Food } from '@/features/gacha/types'

interface DishImageProps {
  food: Food
  photo: DishPhoto | undefined
}

/** Emoji by default; when a photo exists, a button flips to it (downloaded only on flip). */
export const DishImage = ({ food, photo }: DishImageProps) => {
  const [showPhoto, setShowPhoto] = useState(false)
  const [failed, setFailed] = useState(false)

  const emoji = (
    <span className="food-card__emoji" aria-hidden="true">
      {food.emoji}
    </span>
  )

  if (!photo || failed) return emoji

  return (
    <div className="dish-image">
      <button
        type="button"
        className="dish-image__flip"
        aria-pressed={showPhoto}
        onClick={() => setShowPhoto((v) => !v)}
      >
        {showPhoto ? (
          <img
            className="food-card__photo"
            src={`${import.meta.env.BASE_URL}dishes/${photo.file}`}
            alt={food.name}
            width={120}
            height={120}
            decoding="async"
            onError={() => setFailed(true)}
          />
        ) : (
          emoji
        )}
        <span className="dish-image__hint">{showPhoto ? vi.result.showEmoji : vi.result.showPhoto}</span>
      </button>
      {showPhoto && (
        <a className="food-card__credit" href={photo.source} target="_blank" rel="noreferrer">
          {vi.result.photoCredit(photo.author, photo.license)}
        </a>
      )}
    </div>
  )
}
