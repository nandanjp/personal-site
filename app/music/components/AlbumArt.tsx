import { Image } from '@kujoforall/paper-ui'
import { Disc3 } from 'lucide-react'
import { netlifyImageSrc, netlifyThumbnailSrc } from '@/lib/netlify-image-loader'

interface AlbumArtProps {
    url: string
    alt: string
    // Rendered width in CSS pixels; the request asks for twice that for dense screens.
    size: number
    className?: string
}

// A track can resolve without cover art, in which case the URL is empty and the
// kit draws its empty tile instead of a broken picture.
export function AlbumArt({ url, alt, size, className }: AlbumArtProps) {
    if (!url) {
        return <Image src={null} alt={alt} ratio="square" icon={<Disc3 />} className={className} />
    }
    return (
        <Image
            src={netlifyImageSrc(url, size * 2, 60)}
            placeholder={netlifyThumbnailSrc(url)}
            alt={alt}
            ratio="square"
            loading="lazy"
            draggable={false}
            className={className}
        />
    )
}
