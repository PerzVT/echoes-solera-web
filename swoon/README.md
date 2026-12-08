# Swoon

The web app for Swoon, vertical romance drama in short episodes. It holds the
home page, a filterable library, series pages, a full-screen player for the three Season 1 series
and a merch store with a 3D product viewer and a bag.

Stack: Next.js 16 (App Router, static generation), React 19, TypeScript in strict mode,
Tailwind CSS 4, three.js for the product viewer, lucide-react icons, Vitest.

## Run it

```sh
npm install
SWOON_MEDIA_SOURCE=/path/to/optimized npm run media:sync
npm run dev
```

Open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build. Every series, product and watch page is generated at build time |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint, failing on any warning |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Vitest: library filters, WebVTT parsing, media integrity |
| `npm run media:sync` | Copy the episode `.mp4` and poster `.webp` files from `SWOON_MEDIA_SOURCE` into `public/media/episodes` |

## Environment

Copy `.env.example` to `.env.local` to set either value.

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_MEDIA_BASE_URL` | unset | Origin that serves `/media/...`. Unset, media comes from `public/`. Set it to a CDN or bucket origin to stream from there; `next.config.ts` adds the host to the image allow list |
| `SWOON_MEDIA_SOURCE` | none, required by `media:sync` | Folder holding `gray-winter/`, `second-chance/` and `moonflower/` for `media:sync` |

## Media

The 48 episode videos are not in git: `.gitignore` excludes `public/media/episodes/**/*.mp4`.
Posters, captions, series art and product photos are committed under
`public/media`. `media:sync` skips files whose size already matches, so it is safe to rerun. The
media integrity test fails if any path the app references is missing or empty. Until the videos
are synced it skips the `.mp4` paths and says so in the test name.

## Routes

| Route | Page |
| --- | --- |
| `/` | Featured series, playable series, latest episodes, genre shelves, coming soon and store picks |
| `/library` | Library with genre, "Watch now" and sort filters kept in the query string |
| `/series/[slug]` | Series details, episode grid and related series |
| `/watch/[slug]/[ep]` | Player with captions, transcript and episode list |
| `/store` | Merch grid |
| `/store/[slug]` | Product page with photos, a 3D viewer where a model exists, and the bag |

## Layout

```
src/
  app/          routes: (site) with the main header, (player) for /watch
  components/   UI grouped by area: home, library, series, watch, store, layout, ui
  context/      the store bag
  data/         catalogue and products (JSON plus typed loaders)
  lib/          formatting, media URLs, library filters, WebVTT parsing
scripts/        media sync
tests/          Vitest suites
```
