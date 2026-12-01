# Dish photos

Free-licensed dish photos, credited (author + license) on the result card. Three sources, in priority order:

1. **Wikipedia page images** (`fetchPhotos.mjs`) — 120px WebP.
2. **Openverse → Flickr** (`fetchOpenverse.mjs`) — 150px square JPEG. Anonymous quota ~200 requests/day;
   exits on quota, rerun next day to resume. Writes into the same `dishPhotos.json`.
3. **Wikimedia Commons file search** (`fetchCommons.mjs`) — 120px WebP, written to its own `commons.json`.

```sh
mkdir -p tmp
# Dump the catalog
OUT=tmp/foods.json npx vitest run scripts/photos/exportFoods.test.ts

# Fetch (all resumable; existing images are skipped). 2 and 3 can run in parallel.
node scripts/photos/fetchPhotos.mjs    tmp/foods.json public/dishes tmp/dishPhotos.json
node scripts/photos/fetchOpenverse.mjs tmp/foods.json public/dishes tmp/dishPhotos.json tmp/commons.json
node scripts/photos/fetchCommons.mjs   tmp/foods.json public/dishes tmp/dishPhotos.json tmp/commons.json

# Regenerate the TS map (earlier inputs win)
node scripts/photos/genPhotoMap.mjs src/features/gacha/data/dishPhotos.ts tmp/dishPhotos.json tmp/commons.json
```

A match requires (accents kept) at least 2 and ≥60% of the dish-name words in the photo title (and tags, for Openverse).
Images without a free license are skipped. Keep the contact URL in the User-Agent — Wikimedia throttles
anonymous clients hard.
