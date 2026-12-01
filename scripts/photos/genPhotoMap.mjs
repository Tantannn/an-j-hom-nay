// usage: node scripts/photos/genPhotoMap.mjs dishPhotos.json out.ts (see README.md)
import { readFileSync, writeFileSync } from 'node:fs'
const [, , inp, out] = process.argv
const COMMONS = 'https://commons.wikimedia.org/wiki/File:'
const data = JSON.parse(readFileSync(inp, 'utf8'))
const credits = {}
const byDish = {}
for (const [id, p] of Object.entries(data).sort(([a], [b]) => a.localeCompare(b))) {
  const key = p.file.replace(/\.webp$/, '')
  const src = p.source.startsWith(COMMONS) ? p.source.slice(COMMONS.length) : p.source
  credits[key] = [p.author || 'Wikimedia Commons', p.license, src]
  byDish[id] = key
}
const lines = (o) => Object.entries(o).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`).join('\n')
writeFileSync(out, `// Generated from Wikimedia Commons — do not edit by hand.

/** Photo key (file name in public/dishes without .webp) → [author, license, Commons file title or full URL]. */
export const PHOTO_CREDITS: Readonly<Record<string, readonly [string, string, string]>> = {
${lines(credits)}
}

/** Dish id → photo key. */
export const DISH_PHOTO_KEYS: Readonly<Record<string, string>> = {
${lines(byDish)}
}
`)
console.log('photos', Object.keys(credits).length, 'dishes', Object.keys(byDish).length)
