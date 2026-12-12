import { Image } from '@kujoforall/paper-ui'
import { MonoText } from '@/components/typography'

interface MdxImageProps {
    src?: string
    alt?: string
    className?: string
}

export function MdxImage({ src, alt }: MdxImageProps) {
    if (!src) return null

    return (
        <figure className="not-prose my-8">
            <div className="border-hairline bg-surface-sunken relative overflow-hidden rounded-xl border">
                <Image
                    src={src}
                    alt={alt ?? ''}
                    ratio="wide"
                    className="w-full"
                    loading="lazy"
                />
            </div>
            {alt && (
                <figcaption className="mt-2.5 text-center">
                    <MonoText>{alt}</MonoText>
                </figcaption>
            )}
        </figure>
    )
}
