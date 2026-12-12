import type { Metadata } from 'next'
import { SITE } from '@/content/site'
import { SectionBreak } from '@/components/SectionBreak'
import { PageHeading, SectionLabel, BodyText } from '@/components/typography'
import { WorkContent } from './components/WorkContent'

export const metadata: Metadata = {
    title: 'Work — Nandan Patel',
    description: 'Work experience and projects.'
}

export default function WorkPage() {
    return (
        <div className="page-container">
            <section className="pt-16 pb-10">
                <SectionLabel className="mb-4">{SITE.work.label}</SectionLabel>
                <PageHeading className="mb-3">{SITE.work.heading}</PageHeading>
                <BodyText>{SITE.work.sub}</BodyText>
            </section>
            <SectionBreak className="mb-10" />
            <div className="pb-16">
                <WorkContent />
            </div>
        </div>
    )
}
