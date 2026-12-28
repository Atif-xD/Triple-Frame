# Triple Frame

Next.js (App Router) site for Triple Frame, a photographer and videographer in Kuala Lumpur and Petaling Jaya.

## Run

```bash
npm install
npm run dev
```

## Where things live

- `src/data/services.ts` – services, areas, packages and FAQs. All page copy comes from here.
- `src/lib/site.ts` – WhatsApp number, Instagram and site URL.
- `src/data/media.ts` – set `heroVideo` to a file in `public/video/` to play a video in the home hero.
- `public/img/<service>/` – optimised gallery photos, listed in `src/data/images.json`.

## Adding photos or a new service gallery

Put the originals in a folder per service id (`corporate`, `wedding`, `birthday`, …) and run:

```bash
node scripts/images.mjs "/path/to/originals"
```

The wedding page (`/wedding-photographer-kl/`) is already written and appears automatically once a `wedding` folder has photos.

## Package prices

Each package in `src/data/services.ts` has `price: null`, which shows "Rate sent on WhatsApp". Set e.g. `price: "RM 600"` to show "From RM 600".

## Going live

Set `NEXT_PUBLIC_SITE_URL` to the final domain (defaults to `https://tripleframe.my`). It drives canonicals, the sitemap, robots.txt and schema. Then submit `/sitemap.xml` in Google Search Console and create a Google Business Profile (service-area business: KL & PJ).

## Deploying (Cloudflare)

`npm run deploy` builds the static site into `out/` and uploads it with Wrangler (`wrangler.jsonc`).
After adding photos with `scripts/images.mjs`, run `node scripts/variants.mjs` to make the smaller sizes.
