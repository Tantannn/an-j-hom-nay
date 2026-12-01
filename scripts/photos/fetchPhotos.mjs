// usage: node scripts/photos/fetchPhotos.mjs foods.json outImgDir outJson (see README.md)
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'
import { createHash } from 'node:crypto'

const [, , foodsPath, imgDir, outJson] = process.argv
const foods = JSON.parse(readFileSync(foodsPath, 'utf8'))
mkdirSync(imgDir, { recursive: true })
const H = { headers: { 'User-Agent': 'an-j-hom-nay-photo-fetcher/0.1 (https://github.com/Tantannn/an-j-hom-nay)' } }
const SIZE = 120
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const get = async (url, as = 'json') => {
  for (let i = 0; i < 12; i++) {
    let r
    try { r = await fetch(url, H) } catch { await sleep(10000); continue }
    if (r.status === 429 || r.status >= 500) {
      const wait = Number(r.headers.get('retry-after')) * 1000 || Math.min(15000 * (i + 1), 120000)
      console.log('throttled', r.status, 'wait', wait / 1000, 's')
      await sleep(wait)
      continue
    }
    if (!r.ok) return null
    await sleep(2000)
    return as === 'json' ? r.json() : Buffer.from(await r.arrayBuffer())
  }
  return null
}
const api = (lang, params) =>
  `https://${lang}.wikipedia.org/w/api.php?format=json&formatversion=2&${new URLSearchParams(params)}`

const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase()
const tokens = (s) => norm(s).replace(/\(.*?\)/g, '').split(/[^a-z0-9]+/).filter(Boolean)
const GENERIC = /am thuc|cuisine|danh sach|list of/
// Search hit accepted only if every title word appears in the dish name (avoids unrelated pages).
const titleFits = (title, name) => {
  const t = tokens(title), n = new Set(tokens(name))
  return !GENERIC.test(norm(title)) && t.length > 0 && t.every((w) => n.has(w)) && t.length >= Math.min(2, n.size)
}

const pageImage = {} // dish name -> file title (e.g. "Summer_roll.jpg")
const exactBatch = async (lang, names) => {
  for (let i = 0; i < names.length; i += 50) {
    const chunk = names.slice(i, i + 50)
    const j = await get(api(lang, { action: 'query', redirects: 1, prop: 'pageimages', piprop: 'name', titles: chunk.join('|') }))
    if (!j?.query) continue
    const back = new Map() // resolved title -> original name
    for (const n of chunk) back.set(n, n)
    for (const m of [...(j.query.normalized ?? []), ...(j.query.redirects ?? [])]) back.set(m.to, back.get(m.from) ?? m.from)
    for (const p of j.query.pages) if (p.pageimage) pageImage[back.get(p.title) ?? p.title] ??= p.pageimage
  }
}

const names = [...new Set(foods.map((f) => f.name))]
// Checkpoint: { exactDone, searched: [names], pageImage } — rerun resumes where it stopped.
const CKPT = `${outJson}.lookup.json`
const ck = existsSync(CKPT) ? JSON.parse(readFileSync(CKPT, 'utf8')) : { exactDone: false, searched: [], pageImage: {} }
Object.assign(pageImage, ck.pageImage)
const save = () => writeFileSync(CKPT, JSON.stringify({ ...ck, pageImage }))
if (!ck.exactDone) {
  await exactBatch('vi', names)
  console.log('exact vi', Object.keys(pageImage).length)
  await exactBatch('en', names.filter((n) => !pageImage[n]))
  console.log('exact vi+en', Object.keys(pageImage).length)
  ck.exactDone = true
  save()
}

const searched = new Set(ck.searched)
const todo = names.filter((n) => !pageImage[n] && !searched.has(n))
console.log('search todo', todo.length)
for (const n of todo) {
  const j = await get(api('vi', { action: 'query', generator: 'search', gsrsearch: n, gsrlimit: 1, prop: 'pageimages', piprop: 'name' }))
  const p = j?.query?.pages?.[0]
  if (p?.pageimage && titleFits(p.title, n)) pageImage[n] = p.pageimage
  if (j) ck.searched.push(n)
  if (ck.searched.length % 25 === 0) { save(); console.log('searched', ck.searched.length, 'found', Object.keys(pageImage).length) }
}
save()
console.log('after search', Object.keys(pageImage).length)

// Credits + thumb URL per file (commons handles shared + local files via the wiki's imageinfo).
const files = [...new Set(Object.values(pageImage))]
const info = {}
for (let i = 0; i < files.length; i += 50) {
  const chunk = files.slice(i, i + 50)
  const j = await get(api('vi', { action: 'query', prop: 'imageinfo', iiprop: 'url|extmetadata', iiurlwidth: SIZE, titles: chunk.map((f) => `File:${f}`).join('|') }))
  for (const p of j?.query?.pages ?? []) {
    const ii = p.imageinfo?.[0]
    if (!ii) continue
    const m = ii.extmetadata ?? {}
    const license = m.LicenseShortName?.value ?? ''
    const free = /^(cc|public domain|pd|gfdl|attribution)/i.test(license) || m.Copyrighted?.value === 'False'
    if (!free) continue
    const author = (m.Artist?.value ?? '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().slice(0, 80)
    info[p.title.replace(/^[^:]+:/, '').replace(/ /g, '_')] = { thumb: ii.thumburl, page: ii.descriptionurl, author, license }
  }
}

const out = {}
let dl = 0
for (const f of foods) {
  const meta = info[pageImage[f.name]?.replace(/ /g, '_')]
  if (!meta) continue
  const file = `${createHash('sha1').update(pageImage[f.name]).digest('hex').slice(0, 10)}.webp`
  const path = `${imgDir}/${file}`
  if (!existsSync(path)) {
    const thumb = meta.thumb.split('?')[0]
    const buf = await get(/\.(jpe?g|png|gif)$/i.test(thumb) ? `${thumb}.webp` : thumb, 'buf')
    if (!buf || buf.subarray(8, 12).toString() !== 'WEBP') continue
    writeFileSync(path, buf)
    if (++dl % 50 === 0) console.log('downloaded', dl)
  }
  out[f.id] = { file, author: meta.author, license: meta.license, source: meta.page }
}
writeFileSync(outJson, JSON.stringify(out, null, 1))
console.log('DONE dishes with photo:', Object.keys(out).length, '/', foods.length)
