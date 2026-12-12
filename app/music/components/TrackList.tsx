import type { ComponentProps } from 'react'
import { RankedList } from '@kujoforall/paper-ui'
import { formatDuration } from '@/lib/utils'
import { AlbumArt } from './AlbumArt'
import type { Track } from '@/lib/api'
import { PreviewButton } from './PreviewButton'
import type { Preview } from './use-preview'

// Opens Spotify in a new tab, away from the site.
export function ExternalLink(props: ComponentProps<'a'>) {
    return <a target="_blank" rel="noopener noreferrer" {...props} />
}

interface TrackListProps {
    tracks: Track[]
    startIndex: number
    preview: Preview
}

export function TrackList({ tracks, startIndex, preview }: TrackListProps) {
    return (
        <RankedList
            label="Tracks"
            numbered
            start={startIndex + 1}
            imageShape="square"
            link={ExternalLink}
            // Each row slides in a beat after the one above it.
            className="[&>*]:animate-[track-in_0.3s_cubic-bezier(0.22,1,0.36,1)_both] [&>*:nth-child(n+2)]:[animation-delay:30ms] [&>*:nth-child(n+4)]:[animation-delay:60ms] [&>*:nth-child(n+7)]:[animation-delay:90ms] [&>*:nth-child(n+11)]:[animation-delay:120ms] motion-reduce:[&>*]:animate-none"
            items={tracks.map(track => ({
                key: track.id,
                href: track.external_url,
                title: track.name,
                image: <AlbumArt url={track.album_art_url} alt="" size={48} />,
                meta: `${track.artists.join(', ')} · ${track.album_name}`,
                trailing: (
                    <span className="flex items-center gap-2">
                        <PreviewButton track={track} preview={preview} />
                        <span className="w-10 text-right tabular-nums">{formatDuration(track.duration_ms)}</span>
                    </span>
                )
            }))}
        />
    )
}
