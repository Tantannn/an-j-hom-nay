// Dumps the dish catalog for fetchPhotos.mjs. Skipped unless OUT is set (see README.md).
import { writeFileSync } from 'node:fs'
import { test } from 'vitest'
import { FOODS } from '@/features/gacha/data/catalog'
import { COMBO_FOODS } from '@/features/gacha/data/combos'

const out = process.env.OUT

test.skipIf(!out)('export foods', () => {
  const combo = new Set(COMBO_FOODS.map((f) => f.id))
  const rows = FOODS.map((f) => ({ id: f.id, name: f.name, country: f.country, combo: combo.has(f.id) }))
  writeFileSync(out!, JSON.stringify(rows))
})
