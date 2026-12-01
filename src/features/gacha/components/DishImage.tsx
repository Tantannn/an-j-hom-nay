import { useState } from 'react'
import type { DishPhoto, Food } from '@/features/gacha/types'

interface DishImageProps {
  food: Food
  photo: DishPhoto | undefined
}

/** Ảnh thật nếu có, không thì (hoặc tải lỗi) dùng emoji. */
export const DishImage = ({ food, photo }: DishImageProps) => {
  const [failed, setFailed] = useState(false)

  if (!photo || failed) {
    return (
      <span className="food-card__emoji" aria-hidden="true">
        {food.emoji}
      </span>
    )
  }

  return (
    <img
      className="food-card__photo"
      src={`${import.meta.env.BASE_URL}dishes/${photo.file}`}
      alt={food.name}
      width={120}
      height={120}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  )
}
