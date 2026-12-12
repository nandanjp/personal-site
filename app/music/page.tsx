import type { Metadata } from 'next'
import { SITE } from '@/content/site'
import { SectionBreak } from '@/components/SectionBreak'
import { SectionLabel, PageHeading, BodyText } from '@/components/typography'
import { MusicContent } from './components/MusicContent'

export const metadata: Metadata = {
    title: 'Music — Nandan Patel',
    description: SITE.music.sub
}

export default function MusicPage() {
    return (
        <div className="page-container pb-16">
            <section className="pt-16 pb-10">
                <SectionLabel className="mb-4">{SITE.music.label}</SectionLabel>
                <PageHeading className="mb-3">{SITE.music.heading}</PageHeading>
                <BodyText>{SITE.music.sub}</BodyText>
            </section>
            <SectionBreak className="mb-10" />
            <MusicContent />
        </div>
    )
}
