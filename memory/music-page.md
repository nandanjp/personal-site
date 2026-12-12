---
name: music-page
description: Music page structure — artist lists on the left, one track list with an artist filter, list/covers toggle and previews
metadata:
  type: project
---

`MusicContent` is two columns on wide screens, stacked below `lg`:

1. Left: "most on the list", a `RankedList` of the five artists with the most
   tracks (each row opens Spotify), then "all artists", A to Z with a track
   count. Clicking a name narrows the track list to that artist; the arrow at
   the end of the row opens Spotify.
2. Right: a summary line ("25 tracks · 14 artists · 1h 36m", or the filter in
   effect), then the track list as `TrackList` (a `RankedList`) or `CoverGrid`,
   paginated at 25.

Each track has a play button for a 30-second preview. `usePreview` owns one
audio element, so only one clip plays at a time.

Nothing is wrapped in a `MacCard`; the lists sit on the page under their labels.

**Why one list with two views:** nearly every track is on its own album, so a separate
album strip above the track list showed the same covers twice.

**Only artists with a Spotify page are listed** (`listedArtists`): the owner
supplies ids for the artists the list is about and none for featured guests.
The ids live in `../personal-api/scripts/artist-spotify-ids.json`.

**Artist pictures and links come from the API's `artist_details`**, with
fallbacks in `rankArtists` (`music-stats.ts`): the album cover for a missing
picture, a Spotify search for a missing link. See [[personal-api-changes]].

`AlbumArt` handles a track with no cover (the API sends an empty URL) by drawing
the kit's empty tile.
