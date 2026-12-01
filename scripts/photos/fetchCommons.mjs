// usage: node scripts/photos/fetchCommons.mjs foods.json outImgDir dishPhotos.json commons.json (see README.md)
// Fills dishes missing from dishPhotos.json by searching Wikimedia Commons files directly (120px WebP).
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'
import { createHash } from 'node:crypto'

const [, , foodsPath, imgDir, basePath, outJson] = process.argv
const foods = JSON.parse(readFileSync(foodsPath, 'utf8'))
const base = existsSync(basePath) ? JSON.parse(readFileSync(basePath, 'utf8')) : {}
const out = existsSync(outJson) ? JSON.parse(readFileSync(outJson, 'utf8')) : { searched: {}, photos: {} }
mkdirSync(imgDir, { recursive: true })
const H = { headers: { 'User-Agent': 'an-j-hom-nay-photo-fetcher/0.1 (https://github.com/Tantannn/an-j-hom-nay)' } }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const save = () => writeFileSync(outJson, JSON.stringify(out))

const get = async (url, as = 'json') => {
  for (let i = 0; i < 8; i++) {
    let r
    try { r = await fetch(url, { ...H, signal: AbortSignal.timeout(20000) }) } catch { await sleep(5000); continue }
    if (r.status === 429 || r.status >= 500) { await sleep((Number(r.headers.get('retry-after')) || 10) * 1000); continue }
    if (!r.ok) return null
    return as === 'json' ? r.json() : Buffer.from(await r.arrayBuffer())
  }
  return null
}

// Diacritics kept: in Vietnamese they separate words (miến ≠ miễn).
const tokens = (s) => s.normalize('NFC').toLowerCase().replace(/_/g, ' ').split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 1)
const fits = (title, name) => {
  const hay = new Set(tokens(title))
  const want = tokens(name)
  return want.length > 0 && want.filter((w) => hay.has(w)).length >= Math.max(Math.min(want.length, 2), Math.ceil(want.length * 0.6))
}
const isFree = (m) => /^(cc|public domain|pd|gfdl|attribution)/i.test(m.LicenseShortName?.value ?? '') || m.Copyrighted?.value === 'False'
const clean = (html) => (html ?? '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().slice(0, 80)

// Foreign dish "Mì hải sản cay Jjamppong" → "Jjamppong": trailing capitalised ASCII words.
// Rejected when the word before is capitalised too ("Bắc Kinh") — that's a Vietnamese proper name.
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
const ALT = '~' // cache prefix for second-pass searches by original name

const lookup = async (name) => {
  const u = `https://commons.wikimedia.org/w/api.php?format=json&formatversion=2&${new URLSearchParams({
    action: 'query', generator: 'search', gsrnamespace: '6', gsrlimit: '8', gsrsearch: `${name} filetype:bitmap`,
    prop: 'imageinfo', iiprop: 'url|extmetadata|mime', iiurlwidth: '120',
  })}`
  const j = await get(u)
  const pages = (j?.query?.pages ?? []).sort((a, b) => a.index - b.index)
  for (const p of pages) {
    const ii = p.imageinfo?.[0]
    if (!ii || !/jpeg|png/.test(ii.mime) || !fits(p.title, name) || !isFree(ii.extmetadata ?? {})) continue
    const m = ii.extmetadata
    return { thumb: ii.thumburl, author: clean(m.Artist?.value) || 'Wikimedia Commons', license: m.LicenseShortName.value, source: ii.descriptionurl }
  }
  return null
}

const wanted = [...new Set(foods.filter((f) => !base[f.id]).map((f) => f.name))]
// Foreign dishes with an original name are searched by it (titles rarely carry the Vietnamese one);
// others by full name. An earlier full-name hit is kept.
const names = [
  ...new Set(wanted.filter((n) => !out.searched[n]).map((n) => (originalOf(n) ? ALT + originalOf(n) : n))),
].filter((n) => !(n in out.searched))
console.log('to search', names.length)
// 3 workers in parallel, each paced, to stay polite but fast.
let i = 0
let done = 0
const worker = async () => {
  while (i < names.length) {
    const name = names[i++]
    out.searched[name] = await lookup(name.replace(ALT, ''))
    if (++done % 50 === 0) { save(); console.log('searched', done, 'hits', Object.values(out.searched).filter(Boolean).length) }
    await sleep(400)
  }
}
await Promise.all([worker(), worker(), worker()])
save()

let dl = 0
for (const f of foods) {
  const alt = originalOf(f.name)
  const hit = out.searched[f.name] ?? (alt ? out.searched[ALT + alt] : null)
  if (base[f.id] || !hit) continue
  const file = `${createHash('sha1').update(hit.thumb).digest('hex').slice(0, 10)}.webp`
  const path = `${imgDir}/${file}`
  if (!existsSync(path)) {
    const t = hit.thumb.split('?')[0]
    const buf = await get(/\.(jpe?g|png)$/i.test(t) ? `${t}.webp` : t, 'buf')
    if (!buf || buf.subarray(8, 12).toString() !== 'WEBP') continue
    writeFileSync(path, buf)
    dl++
    await sleep(200)
  }
  out.photos[f.id] = { file, author: hit.author, license: hit.license, source: hit.source }
}
save()
console.log('DONE downloaded', dl, 'dishes with commons photo', Object.keys(out.photos).length)
