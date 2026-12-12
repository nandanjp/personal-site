import { useEffect, useRef, useState } from 'react'

// Plays one 30-second preview at a time through a single audio element.
// `playing` is the id of the track sounding now, or null.
export function usePreview() {
    const audio = useRef<HTMLAudioElement | null>(null)
    const [playing, setPlaying] = useState<string | null>(null)

    // Leaving the page stops the music.
    useEffect(() => () => audio.current?.pause(), [])

    function toggle(id: string, url: string) {
        if (!audio.current) {
            audio.current = new Audio()
            // The clip ending, or failing to load, returns the button to "play".
            audio.current.addEventListener('ended', () => setPlaying(null))
            audio.current.addEventListener('error', () => setPlaying(null))
        }
        const player = audio.current

        if (playing === id) {
            player.pause()
            setPlaying(null)
            return
        }
        player.src = url
        // Rejects when the browser blocks playback or the clip is missing.
        player.play().catch(() => setPlaying(null))
        setPlaying(id)
    }

    return { playing, toggle }
}

export type Preview = ReturnType<typeof usePreview>
