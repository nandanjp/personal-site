'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import {
    Avatar,
    EmptyState,
    ErrorState,
    Pagination,
    RankedList,
    Segmented,
    Skeleton
} from '@kujoforall/paper-ui'
import { ArrowUpRight, LayoutGrid, List, X } from 'lucide-react'
import { api } from '@/lib/api'
import { netlifyImageSrc } from '@/lib/netlify-image-loader'
import { SubLabel } from '@/components/typography'
import { AlbumArt } from './AlbumArt'
import { CoverGrid } from './CoverGrid'
import { TrackList } from './TrackList'
import { ExternalLink } from './TrackList'
import { listedArtists, rankArtists, totalDurationMs } from './music-stats'
import { usePreview } from './use-preview'
import { cn, formatTotalDuration } from '@/lib/utils'

const PER_PAGE = 25
const TOP_ARTISTS = 5

type View = 'list' | 'covers'

const VIEWS = [
    { value: 'list', label: 'List', icon: <List /> },
    { value: 'covers', label: 'Covers', icon: <LayoutGrid /> }
] as const

function MusicSkeleton() {
    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
                {Array.from({ length: 8 }).map((_, rowIndex) => (
                    <Skeleton key={rowIndex} className="rounded-control h-12" />
                ))}
            </div>
        </div>
    )
}

export function MusicContent() {
    const { data, isPending, isError } = useQuery({
        queryKey: ['music'],
        queryFn: () => api.music.list()
    })
    const [page, setPage] = useState(1)
    const [view, setView] = useState<View>('list')
    // The artist the list is narrowed to, or null for everyone.
    const [artist, setArtist] = useState<string | null>(null)
    const preview = usePreview()

    if (isPending) return <MusicSkeleton />

    // Distinct from the empty state below: a failed request is not an empty
    // catalogue, and saying so would hide an outage.
    if (isError) {
        return <ErrorState title="Couldn't load tracks." description="Try again shortly." />
    }

    const tracks = data.tracks
    if (tracks.length === 0) {
        return <EmptyState title="No tracks yet." description="Check back soon." />
    }

    const ranked = listedArtists(rankArtists(tracks))
    const topArtists = ranked.slice(0, TOP_ARTISTS)
    const everyArtist = [...ranked].sort((a, b) => a.artist.localeCompare(b.artist))

    const shown = artist ? tracks.filter(track => track.artists.includes(artist)) : tracks

    const totalPages = Math.ceil(shown.length / PER_PAGE)
    const startIndex = (page - 1) * PER_PAGE
    const pageTracks = shown.slice(startIndex, startIndex + PER_PAGE)

    // Any change to what is listed goes back to its first page.
    function narrowTo(next: string | null) {
        setArtist(next)
        setPage(1)
    }

    const count = (n: number) => `${n} ${n === 1 ? 'track' : 'tracks'}`

    return (
        // Wide screens put the artists beside the list; below lg it stacks.
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[20rem_minmax(0,1fr)]">
            <div className="flex flex-col gap-10">
                <section className="flex flex-col gap-3">
                    <SubLabel>most on the list</SubLabel>
                    <RankedList
                        label="Artists with the most tracks"
                        numbered
                        imageShape="square"
                        link={ExternalLink}
                        items={topArtists.map(({ artist: name, count: tracksBy, imageUrl, url }) => ({
                            key: name,
                            href: url,
                            title: name,
                            image: <AlbumArt url={imageUrl} alt="" size={48} />,
                            trailing: count(tracksBy)
                        }))}
                    />
                </section>

                <section className="flex flex-col gap-3">
                    <SubLabel>all artists · {everyArtist.length}</SubLabel>
                    {/* A name narrows the list to that artist; the arrow opens Spotify. */}
                    <ul className="flex flex-col">
                        {everyArtist.map(({ artist: name, count: tracksBy, imageUrl, url }) => {
                            const active = artist === name
                            return (
                                <li
                                    key={name}
                                    className={cn(
                                        'group rounded-control -mx-2 flex items-center transition-colors',
                                        active ? 'bg-accent/12' : 'hover:bg-tint-hover'
                                    )}
                                >
                                    <button
                                        type="button"
                                        aria-pressed={active}
                                        onClick={() => narrowTo(active ? null : name)}
                                        className="rounded-control flex min-w-0 flex-1 items-center gap-3 px-2 py-1.5 text-left text-sm"
                                    >
                                        <Avatar
                                            name={name}
                                            src={imageUrl ? netlifyImageSrc(imageUrl, 64, 60) : null}
                                            size="sm"
                                            decorative
                                        />
                                        <span className={cn('min-w-0 flex-1 truncate', active && 'text-accent-text')}>
                                            {name}
                                        </span>
                                        <span className="text-ink-tertiary text-caption shrink-0 tabular-nums">
                                            {tracksBy}
                                        </span>
                                    </button>
                                    <ExternalLink
                                        href={url}
                                        aria-label={`${name} on Spotify`}
                                        className="text-ink-tertiary hover:text-ink rounded-control mr-1 flex size-7 shrink-0 items-center justify-center opacity-0 transition-[opacity,color] group-hover:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
                                    >
                                        <ArrowUpRight className="size-3.5" />
                                    </ExternalLink>
                                </li>
                            )
                        })}
                    </ul>
                </section>
            </div>

            <section className="flex min-w-0 flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2">
                        <SubLabel className="truncate">
                            {artist
                                ? `${count(shown.length)} by ${artist}`
                                : `${count(tracks.length)} · ${ranked.length} artists · ${formatTotalDuration(totalDurationMs(tracks))}`}
                        </SubLabel>
                        {artist && (
                            <button
                                type="button"
                                onClick={() => narrowTo(null)}
                                aria-label="Show every artist"
                                className="text-ink-tertiary hover:bg-tint-hover hover:text-ink rounded-control flex size-6 shrink-0 items-center justify-center transition-colors"
                            >
                                <X className="size-3.5" />
                            </button>
                        )}
                    </div>
                    <Segmented label="Track layout" size="sm" options={VIEWS} value={view} onChange={setView} />
                </div>

                {/* Keyed so a new page, layout or artist replays the entrance. */}
                <div key={`${view}-${artist}-${page}`}>
                    {view === 'list' ? (
                        <TrackList tracks={pageTracks} startIndex={startIndex} preview={preview} />
                    ) : (
                        <CoverGrid tracks={pageTracks} preview={preview} />
                    )}
                </div>
                <Pagination
                    page={page}
                    count={totalPages}
                    onChange={setPage}
                    label="Track pages"
                    className="justify-center"
                />
            </section>
        </div>
    )
}
