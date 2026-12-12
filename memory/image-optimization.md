---
name: image-optimization
description: Netlify CDN image strategy — explicit URLs, paper-ui Image, progressive thumbnail loading, no srcset
metadata:
  type: project
---

## Strategy

All images go through `/.netlify/images` via helpers in `lib/netlify-image-loader.ts`:

- `netlifyImageSrc(url, width, quality)` — explicit display URL, no srcset generated
- `netlifyThumbnailSrc(url)` — w=20, q=5, always <1kb, used as CSS-blurred loading placeholder

## Image component

`Image` from `@kujoforall/paper-ui`: a plain `<img>` with no srcset. Its `placeholder`
prop takes the thumbnail URL and shows it blurred until the full picture has loaded.
`next/image` is not used anywhere, so `next.config.ts` has no `images` block.

## Per-component sizes

| Component | Width | Quality | Notes |
|---|---|---|---|
| Thumbnail placeholder | 20 | 5 | All images, blurred while loading |
| PhotoCard | 280 | 30 | Medium quality, small display, some blur fine |
| CollageCluster | 280 | 30 | Same as PhotoCard |
| Photo viewer (`ImageViewer`) | 800 | 75 | Only loads when a photo is opened |
| Music `AlbumArt` | 2x the rendered size | 60 | 40px in the table, 48px in top artists, 200px in the cover grid |
| HeroSection profile | 600 | 75 | |

## Photo viewer

The kit's `ImageViewer`, fed from `PhotoGallery`. The API reports no dimensions, so
every item is given `aspect: 2 / 3`; the photos are all portrait at about that ratio.
Images behind a click do not affect LCP or CLS, so the larger viewer size is fine.

## Local development

`netlifyImageSrc` returns the original URL when `NEXT_PUBLIC_NETLIFY` is not `true`,
so a local run loads the full 4000x6000 originals and the photos page is slow. That
is local only.
