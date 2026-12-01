// usage: node scripts/photos/genPhotoMap.mjs out.ts dishPhotos.json [commons.json ...] (see README.md)
// Earlier inputs win when several sources have a photo for the same dish.
import { readFileSync, writeFileSync } from 'node:fs'
const [, , out, ...inputs] = process.argv
const COMMONS = 'https://commons.wikimedia.org/wiki/File:'
const data = {}
for (const f of inputs) {
  const j = JSON.parse(readFileSync(f, 'utf8'))
  for (const [id, p] of Object.entries(j.photos ?? j)) data[id] ??= p
}
const credits = {}
const byDish = {}
for (const [id, p] of Object.entries(data).sort(([a], [b]) => a.localeCompare(b))) {
  const key = p.file
  const src = p.source.startsWith(COMMONS) ? p.source.slice(COMMONS.length) : p.source
  credits[key] = [p.author || 'Wikimedia Commons', p.license, src]
  byDish[id] = key
}
const lines = (o) => Object.entries(o).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`).join('\n')
writeFileSync(out, `// Generated from Wikimedia Commons — do not edit by hand.

/** Photo file in public/dishes → [author, license, Commons file title or full URL]. */
export const PHOTO_CREDITS: Readonly<Record<string, readonly [string, string, string]>> = {
${lines(credits)}
}

/** Dish id → photo file. */
export const DISH_PHOTO_KEYS: Readonly<Record<string, string>> = {
${lines(byDish)}
}
`)
console.log('photos', Object.keys(credits).length, 'dishes', Object.keys(byDish).length)
