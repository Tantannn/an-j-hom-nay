# Dish photos

Fetches free-licensed dish photos from Wikipedia / Wikimedia Commons as 120px WebP into
`public/dishes/`, then regenerates `src/features/gacha/data/dishPhotos.ts` (credits + dish → photo map).

```sh
# 1. Dump the catalog
OUT=tmp/foods.json npx vitest run scripts/photos/exportFoods.test.ts

# 2. Look up + download (resumable: lookup progress is checkpointed in tmp/dishPhotos.json.lookup.json,
#    existing images are skipped). Throttled to ~1 request / 2s; takes ~1h for the full catalog.
node scripts/photos/fetchPhotos.mjs tmp/foods.json public/dishes tmp/dishPhotos.json

# 3. Regenerate the TS map
node scripts/photos/genPhotoMap.mjs tmp/dishPhotos.json src/features/gacha/data/dishPhotos.ts
```

Matching: exact page title (vi, then en, with redirects), then a Vietnamese search whose result
title must only contain words from the dish name. Images without a free license are skipped.
Wikimedia throttles anonymous clients hard — keep the contact URL in the User-Agent.
