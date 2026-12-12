import type { Metadata } from 'next'
import { SITE } from '@/content/site'
import { SectionBreak } from '@/components/SectionBreak'
import { SectionLabel, PageHeading, BodyText } from '@/components/typography'
import { PhotoGallery } from './components/PhotoGallery'

export const metadata: Metadata = {
    title: 'Photos — Nandan Patel',
    description: SITE.photos.sub
}

export default function PhotosPage() {
    return (
        <div className="page-container pb-16">
            {/* Warm the API connection before useQuery fires; images come from
                the same host. */}
            <link rel="preconnect" href="https://personal-api.nandan-hl.dev" />
            <section className="pt-16 pb-10">
                <SectionLabel className="mb-4">{SITE.photos.label}</SectionLabel>
                <PageHeading className="mb-3">{SITE.photos.heading}</PageHeading>
                <BodyText>{SITE.photos.sub}</BodyText>
            </section>
            <SectionBreak className="mb-10" />
            <PhotoGallery />
        </div>
    )
}
