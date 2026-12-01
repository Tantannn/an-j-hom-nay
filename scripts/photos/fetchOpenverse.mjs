// usage: node scripts/photos/fetchOpenverse.mjs foods.json outImgDir dishPhotos.json [commons.json] (see README.md)
// Fills dishes still missing a photo with CC-licensed Flickr photos found via Openverse.
// Anonymous Openverse quota is ~200 requests/day: on 429 it saves and exits; rerun later to resume.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'
import { createHash } from 'node:crypto'

const [, , foodsPath, imgDir, outJson] = process.argv
const foods = JSON.parse(readFileSync(foodsPath, 'utf8'))
mkdirSync(imgDir, { recursive: true })
const UA = { 'User-Agent': 'an-j-hom-nay-photo-fetcher/0.1 (https://github.com/Tantannn/an-j-hom-nay)' }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const photos = existsSync(outJson) ? JSON.parse(readFileSync(outJson, 'utf8')) : {}
const CKPT = `${outJson}.openverse.json`
const ck = existsSync(CKPT) ? JSON.parse(readFileSync(CKPT, 'utf8')) : { searched: {} } // name -> hit | null
const save = () => {
  writeFileSync(outJson, JSON.stringify(photos, null, 1))
  writeFileSync(CKPT, JSON.stringify(ck))
}

// Diacritics kept: in Vietnamese they separate words (miến ≠ miễn).
const tokens = (s) => s.normalize('NFC').toLowerCase().replace(/_/g, ' ').split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 1)
// Title + tags must contain ≥2 and ≥60% of the dish-name words.
const fits = (r, name) => {
  const hay = new Set(tokens(`${r.title ?? ''} ${(r.tags ?? []).map((t) => t.name).join(' ')}`))
  const want = tokens(name)
  return want.length > 0 && want.filter((w) => hay.has(w)).length >= Math.max(Math.min(want.length, 2), Math.ceil(want.length * 0.6))
}
const licenseLabel = (r) =>
  r.license === 'cc0' ? 'CC0' : r.license === 'pdm' ? 'Public domain' : `CC ${r.license.toUpperCase()} ${r.license_version ?? ''}`.trim()
// Flickr static URLs take a size suffix; _q = 150px square crop.
const flickrSmall = (url) => url.replace(/(_[a-z0-9])?\.(jpe?g)$/i, '_q.$2')

// Foreign dish "Mì hải sản cay Jjamppong" → "Jjamppong" (same rule as fetchCommons.mjs).
const foreign = new Set(foods.filter((f) => f.country !== 'viet-nam').map((f) => f.name))
const originalOf = (name) => {
  if (!foreign.has(name)) return null
  const w = name.split(' ')
  let i = w.length
  const cap = (s) => /^[A-Z][A-Za-z'-]*$/.test(s ?? '')
  while (i > 1 && (cap(w[i - 1]) || (/^(de|del|la|le|al|di|da|con|y|e|au)$/.test(w[i - 1]) && cap(w[i - 2])))) i--
  if (i === w.length || /^\p{Lu}/u.test(w[i - 1])) return null
  return w.slice(i).join(' ')
}

const search = async (dish) => {
  const name = originalOf(dish) ?? dish
  const u = `https://api.openverse.org/v1/images/?${new URLSearchParams({ q: name, source: 'flickr', page_size: '5' })}`
  let r
  try { r = await fetch(u, { headers: UA, signal: AbortSignal.timeout(20000) }) } catch { return null }
  if (r.status === 429) return 'quota'
  if (!r.ok) return null
  const j = await r.json()
  return j.results.find((x) => fits(x, name)) ?? null
}

// Optional 4th arg: commons.json — dishes it already covers are skipped to save quota.
const skipPath = process.argv[5]
const skip = skipPath && existsSync(skipPath) ? JSON.parse(readFileSync(skipPath, 'utf8')).photos ?? {} : {}
const missing = [...new Set(foods.filter((f) => !photos[f.id] && !skip[f.id]).map((f) => f.name))]
const todo = missing.filter((n) => !(n in ck.searched))
console.log('missing', missing.length, 'to search', todo.length)

let found = 0
let n = 0
for (const name of todo) {
  const t0 = Date.now()
  const hit = await search(name)
  if (process.env.VERBOSE) console.log(name, hit === null ? '-' : hit === 'quota' ? 'quota' : 'HIT', Date.now() - t0, 'ms')
  if (hit === 'quota') { console.log('quota hit — rerun later'); break }
  ck.searched[name] = hit && {
    url: flickrSmall(hit.url),
    author: hit.creator || 'Flickr',
    license: licenseLabel(hit),
    source: hit.foreign_landing_url,
  }
  if (++n % 25 === 0) { save(); console.log('searched', n) }
  await sleep(3500)
}

// Download + assign every cached hit (idempotent).
for (const f of foods) {
  const hit = ck.searched[f.name]
  if (photos[f.id] || !hit) continue
  const file = `${createHash('sha1').update(hit.url).digest('hex').slice(0, 10)}.jpg`
  const path = `${imgDir}/${file}`
  if (!existsSync(path)) {
    const r = await fetch(hit.url, { headers: UA })
    const buf = r.ok ? Buffer.from(await r.arrayBuffer()) : null
    if (!buf || buf[0] !== 0xff || buf[1] !== 0xd8) continue
    writeFileSync(path, buf)
    await sleep(300)
  }
  photos[f.id] = { file, author: hit.author, license: hit.license, source: hit.source }
  found++
}
save()
console.log('DONE new photos', found, 'total dishes with photo', Object.keys(photos).length, '/', foods.length)
