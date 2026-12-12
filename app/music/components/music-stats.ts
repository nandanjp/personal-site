import type { Track } from '@/lib/api'

export interface ArtistCount {
    artist: string
    count: number
    // The artist's own picture where the API has one, else the cover of the
    // first track they appear on.
    imageUrl: string
    // Their Spotify page where the API knows it, else a Spotify search for the name.
    url: string
    // Whether `url` is their own page. The owner supplies a page for the artists
    // the list is about, and not for those who only feature on a track.
    hasPage: boolean
}

function spotifySearchUrl(artist: string): string {
    return `https://open.spotify.com/search/${encodeURIComponent(artist)}/artists`
}

// The artists the page lists: those with a Spotify page of their own, which
// leaves out featured guests. An API that sends no pages at all (one that
// predates them) lists everyone rather than no one.
export function listedArtists(ranked: ArtistCount[]): ArtistCount[] {
    const withPage = ranked.filter(artist => artist.hasPage)
    return withPage.length > 0 ? withPage : ranked
}

// Every credited artist counts, so a collaboration scores for both names.
// Most tracks first.
export function rankArtists(tracks: Track[]): ArtistCount[] {
    const counts = new Map<string, ArtistCount & { hasPicture: boolean }>()
    for (const track of tracks) {
        track.artists.forEach((artist, position) => {
            // Details line up with the names by position.
            const detail = track.artist_details?.[position]
            const entry = counts.get(artist)
            if (!entry) {
                counts.set(artist, {
                    artist,
                    count: 1,
                    imageUrl: detail?.picture_url || track.album_art_url,
                    hasPicture: Boolean(detail?.picture_url),
                    url: detail?.url || spotifySearchUrl(artist),
                    hasPage: Boolean(detail?.url)
                })
                return
            }
            entry.count += 1
            if (!entry.hasPicture && detail?.picture_url) {
                entry.imageUrl = detail.picture_url
                entry.hasPicture = true
            }
            if (detail?.url) {
                entry.url = detail.url
                entry.hasPage = true
            }
        })
    }
    // Map iteration is insertion order and the sort is stable, so artists tied on
    // count keep the order they first appear in the list.
    return [...counts.values()].sort((a, b) => b.count - a.count)
}

export function totalDurationMs(tracks: Track[]): number {
    return tracks.reduce((sum, track) => sum + track.duration_ms, 0)
}
