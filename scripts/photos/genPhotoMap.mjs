// usage: node scripts/photos/genPhotoMap.mjs out.ts dishPhotos.json [commons.json ...] (see README.md)
// Earlier inputs win when several sources have a photo for the same dish.
// Photos listed in blocked.json (wrong/unrecognisable) are skipped, letting a later source fill in.
// REVIEW=path.html also writes a contact sheet (photo + dish + key) for manual checking.
import { readFileSync, writeFileSync } from 'node:fs'
const [, , out, ...inputs] = process.argv
const COMMONS = 'https://commons.wikimedia.org/wiki/File:'
const blocked = JSON.parse(readFileSync(new URL('./blocked.json', import.meta.url), 'utf8'))
const isBlocked = (file) => blocked.some((b) => file.startsWith(b))
const data = {}
for (const f of inputs) {
  const j = JSON.parse(readFileSync(f, 'utf8'))
  for (const [id, p] of Object.entries(j.photos ?? j)) if (!isBlocked(p.file)) data[id] ??= p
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

if (process.env.REVIEW) {
  const esc = (s) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`)
  const byFile = {}
  for (const [id, key] of Object.entries(byDish)) (byFile[key] ??= []).push(id)
  const cards = Object.entries(byFile)
    .map(([key, ids]) => `<figure><img src="../public/dishes/${key}" loading="lazy"><figcaption><b>${esc(key.slice(0, 10))}</b> ${esc(ids.join(', '))}</figcaption></figure>`)
    .join('\n')
  writeFileSync(process.env.REVIEW, `<!doctype html><meta charset="utf-8"><title>Dish photo review</title>
<style>body{font:12px system-ui;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin:8px}
figure{margin:0}img{width:150px;height:150px;object-fit:cover;display:block}figcaption{word-break:break-all}</style>
${cards}`)
  console.log('review page', process.env.REVIEW)
}
