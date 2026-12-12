import { Pause, Play } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Track } from '@/lib/api'
import type { Preview } from './use-preview'

// Plays or stops a track's 30-second preview. Draws nothing for a track the API
// sent no preview address for.
export function PreviewButton({
    track,
    preview,
    className
}: {
    track: Track
    preview: Preview
    className?: string
}) {
    if (!track.preview_url) return null
    const url = track.preview_url
    const playing = preview.playing === track.id

    return (
        <button
            type="button"
            aria-label={playing ? `Stop the preview of ${track.name}` : `Play a preview of ${track.name}`}
            aria-pressed={playing}
            onClick={event => {
                // The button sits inside a link in the covers layout.
                event.preventDefault()
                event.stopPropagation()
                preview.toggle(track.id, url)
            }}
            className={cn(
                'flex size-7 shrink-0 items-center justify-center rounded-full transition-[background-color,color,scale] duration-150 active:scale-90',
                playing ? 'bg-accent text-accent-ink' : 'text-ink-secondary hover:bg-tint-hover hover:text-ink',
                className
            )}
        >
            {playing ? <Pause className="size-3.5 fill-current" /> : <Play className="size-3.5 fill-current" />}
        </button>
    )
}
