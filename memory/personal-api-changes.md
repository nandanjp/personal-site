---
name: personal-api-changes
description: State of the personal-api changes the site depends on — built locally on 2026-12-12, not yet deployed; rollout steps and what is still open
metadata:
  type: project
---

On 2026-12-12 the API changes below were written in `../personal-api` and
checked against a local copy of the live data. They are **uncommitted and not
deployed**. The site already uses them and still works against the old API:
every new field in `lib/api.ts` is optional and the new sections hide when
their endpoint is missing.

**Built**

- **Photos** — an upload is stored as a display copy (1600 px long edge) and a
  thumbnail (400 px, `/photos/thumbs/{key}`); the upload itself is not kept.
  The list carries `thumb_url`, `width`, `height`. Uses `golang.org/x/image`:
  the owner confirmed "stdlib only" means standard library first, not no
  dependencies.
- **GitHub** — `/github/contributions` (real calendar, needs `GITHUB_TOKEN`),
  `/github/activity` (public events only), languages ranked by bytes, repos
  with `homepage`, `pushed_at`, `archived`, profile `created_at`.
- **Music** — `artist_details` (picture, Spotify URL), `preview_url`
  (`/music/preview/{id}` redirects to Deezer's 30-second clip). An added date
  was built and then dropped at the owner's request.
- **CORS** — `http://localhost:*` allows any local port.

**Rollout, in order** (the API repo's rules: the owner names the branch and the
commit message, and merging to `main` deploys)

1. Merge and deploy personal-api.
2. `POST /admin/photos/backfill` adds thumbnails to the 16 existing photos.
   Adding `?shrink=true` also replaces the 4 MB files with display copies
   under the same keys — irreversible, so it is the owner's call.
3. `POST /admin/music/refresh -d @scripts/artist-spotify-ids.json` fetches
   artist pictures for the existing tracks and records the ten Spotify artist
   ids the owner supplied.
4. Deploy the site.

**Still open**

- **Repo homepages** are unset on GitHub. The repo card falls back to the URL
  of the same-named project in `content/site.ts`.
- **Volume** — still a 1 Gi `local-path` claim, where triptrack, medialogue and
  vault use a static `local` PersistentVolume under `/mnt/drive1/<app>` with
  `Retain`. Moving it means copying data on the homelab.
- **Photo capture date or caption** — not built.
