'use client'

import { useState } from 'react'
import { flushSync } from 'react-dom'
import { useQuery } from '@tanstack/react-query'
import {
    EmptyState,
    ErrorState,
    Image,
    ImageCard,
    ImageViewer,
    Skeleton
} from '@kujoforall/paper-ui'
import { netlifyImageSrc, netlifyThumbnailSrc } from '@/lib/netlify-image-loader'
import { MonoText } from '@/components/typography'
import { api, type Photo } from '@/lib/api'

// Every photo gets the same portrait crop, so the grid stays even.
const GRID = 'grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4'
const FRAME_ASPECT = 2 / 3
// Longest wait before a frame's entrance, so a long sheet does not trickle in.
const MAX_STAGGER = 12

// The grid draws from the API's 400px copy where there is one, so Netlify's CDN
// resizes a small file. Without one it falls back to the display copy.
const gridSrc = (photo: Photo) => netlifyImageSrc(photo.thumb_url ?? photo.url, 480, 60)

// Runs a state change as a view transition where the browser has them, so the
// viewer grows out of the pressed frame and shrinks back into it.
function withTransition(update: () => void) {
    if (typeof document.startViewTransition !== 'function') return update()
    document.startViewTransition(() => flushSync(update))
}

function PhotoGallerySkeleton() {
    return (
        <div className={GRID} aria-hidden="true">
            {Array.from({ length: 8 }, (_, tile) => (
                <Skeleton key={tile} className="rounded-overlay aspect-2/3 w-full" />
            ))}
        </div>
    )
}

export function PhotoGallery() {
    const { data, isPending, isError } = useQuery({
        queryKey: ['photos'],
        queryFn: () => api.photos.list(),
        refetchOnWindowFocus: false
    })
    const [openKey, setOpenKey] = useState<string | null>(null)
    // The frame the viewer grows out of and shrinks back into. Only one element
    // may hold the transition name at a time, so only this frame carries it.
    // (The kit's useActiveItem does the same job but cannot be prerendered.)
    const [activeKey, setActiveKey] = useState<string | null>(null)

    if (isPending) return <PhotoGallerySkeleton />

    // Distinct from the empty state below: a failed request is not an empty
    // gallery, and saying so would hide an outage.
    if (isError) {
        return <ErrorState title="Couldn't load photos." description="Try again shortly." />
    }

    const photos = data.photos
    if (photos.length === 0) {
        return <EmptyState title="No photos yet." description="Check back soon." />
    }

    const viewerItems = photos.map((photo, photoIndex) => ({
        id: photo.key,
        src: netlifyImageSrc(photo.url, 1600, 80),
        // The grid's own picture, so it is already in the cache.
        placeholder: gridSrc(photo),
        alt: `Photo ${photoIndex + 1} of ${photos.length}`,
        // An API that predates dimensions sends none; assume the grid's crop.
        aspect: photo.width && photo.height ? photo.width / photo.height : FRAME_ASPECT
    }))

    function open(key: string) {
        setActiveKey(key)
        withTransition(() => setOpenKey(key))
    }

    return (
        <>
            <MonoText className="mb-6 block">
                {photos.length} {photos.length === 1 ? 'photo' : 'photos'}
            </MonoText>

            <ul className={GRID}>
                {photos.map((photo, photoIndex) => (
                    <li
                        key={photo.key}
                        style={{ animationDelay: `${Math.min(photoIndex, MAX_STAGGER) * 45}ms` }}
                        className="animate-[frame-in_0.5s_cubic-bezier(0.22,1,0.36,1)_both] motion-reduce:animate-none"
                    >
                        <ImageCard
                            style={{
                                viewTransitionName: activeKey === photo.key && !openKey ? 'shared' : undefined
                            }}
                        >
                            <button
                                type="button"
                                onClick={() => open(photo.key)}
                                aria-label={`Open photo ${photoIndex + 1} of ${photos.length}`}
                                className="block w-full cursor-zoom-in"
                            >
                                <Image
                                    src={gridSrc(photo)}
                                    placeholder={netlifyThumbnailSrc(photo.thumb_url ?? photo.url)}
                                    alt=""
                                    aspect={FRAME_ASPECT}
                                    loading={photoIndex < 8 ? 'eager' : 'lazy'}
                                    draggable={false}
                                />
                            </button>
                        </ImageCard>
                    </li>
                ))}
            </ul>

            {openKey && (
                <ImageViewer
                    items={viewerItems}
                    id={openKey}
                    onShow={key => {
                        // Follow the viewer, so closing shrinks into the frame now showing.
                        setActiveKey(key)
                        setOpenKey(key)
                    }}
                    onClose={() => withTransition(() => setOpenKey(null))}
                    title="Photos"
                    transitionName="shared"
                />
            )}
        </>
    )
}
