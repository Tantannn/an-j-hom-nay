import { useSyncExternalStore } from 'react'
import { locationStore } from '@/features/gacha/location/locationStore'

export const useLocationPref = () => useSyncExternalStore(locationStore.subscribe, locationStore.get)
