import { readJson, writeJson } from '@/lib/storage'
import { LOCATION_KEY } from '@/features/gacha/constants'
import { parseLocationPref, type LocationPref } from '@/features/gacha/location/location'

export const createLocationStore = (storageKey: string) => {
  let pref = parseLocationPref(readJson(storageKey))
  const listeners = new Set<() => void>()

  const get = () => pref

  const set = (next: LocationPref) => {
    pref = parseLocationPref(next)
    writeJson(storageKey, pref)
    listeners.forEach((l) => l())
  }

  const subscribe = (listener: () => void) => {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  }

  return { get, set, subscribe }
}

/** One instance for the whole app; remembered between visits. */
export const locationStore = createLocationStore(LOCATION_KEY)
