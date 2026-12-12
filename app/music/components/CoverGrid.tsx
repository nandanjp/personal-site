import { CardGrid } from '@kujoforall/paper-ui'
import { ArrowUpRight } from 'lucide-react'
import { AlbumArt } from './AlbumArt'
import { PreviewButton } from './PreviewButton'
import type { Track } from '@/lib/api'
import type { Preview } from './use-preview'

export function CoverGrid({ tracks, preview }: { tracks: Track[]; preview: Preview }) {
    return (
        <CardGrid size="poster" className="gap-x-4 gap-y-5">
            {tracks.map((track, tile) => (
                <div
                    key={track.id}
                    // Covers settle in one after another, like the photo grid.
                    style={{ animationDelay: `${Math.min(tile, 12) * 35}ms` }}
                    className="group flex min-w-0 animate-[frame-in_0.45s_cubic-bezier(0.22,1,0.36,1)_both] flex-col gap-2 motion-reduce:animate-none"
                >
                    <div className="rounded-surface shadow-xs relative overflow-hidden transition-[translate,box-shadow] duration-200 ease-out group-hover:-translate-y-1 group-hover:shadow-md">
                        {/* The title below is the link a keyboard or screen reader uses;
                            this one only makes the cover clickable too. */}
                        <a
                            href={track.external_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={-1}
                            aria-hidden="true"
                            className="block"
                        >
                            <AlbumArt url={track.album_art_url} alt="" size={200} />
                        </a>
                        {/* Shown on hover, always on a touch screen, and kept in view while its preview plays. */}
                        <PreviewButton
                            track={track}
                            preview={preview}
                            className={
                                preview.playing === track.id
                                    ? 'absolute bottom-2 left-2'
                                    : 'bg-on-media-strong text-on-media-ink hover:bg-on-media-strong hover:text-on-media-ink absolute bottom-2 left-2 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100'
                            }
                        />
                        <span
                            aria-hidden
                            className="bg-on-media-strong text-on-media-ink pointer-events-none absolute right-2 bottom-2 flex size-7 items-center justify-center rounded-full opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                        >
                            <ArrowUpRight className="size-4" />
                        </span>
                    </div>
                    <a
                        href={track.external_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-control flex min-w-0 flex-col"
                    >
                        <span className="group-hover:text-accent-text truncate text-sm font-medium transition-colors">
                            {track.name}
                        </span>
                        <span className="text-ink-secondary text-caption truncate">{track.artists.join(', ')}</span>
                    </a>
                </div>
            ))}
        </CardGrid>
    )
}
