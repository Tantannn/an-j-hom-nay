import { useEffect, useState } from 'react'
import { loadPhotoLookup } from '@/features/gacha/data/photos'
import type { DishPhoto } from '@/features/gacha/types'

/** Photo for a dish, or undefined while the credits chunk loads / when the dish has none. */
export const useDishPhoto = (foodId: string): DishPhoto | undefined => {
  const [state, setState] = useState<{ id: string; photo: DishPhoto | undefined } | null>(null)

  useEffect(() => {
    let alive = true
    loadPhotoLookup()
      .then((lookup) => alive && setState({ id: foodId, photo: lookup(foodId) }))
      .catch((err: unknown) => console.error('Không tải được ảnh món', err))
    return () => {
      alive = false
    }
  }, [foodId])

  return state?.id === foodId ? state.photo : undefined
}
