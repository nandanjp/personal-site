import type { Metadata } from 'next'
import { SITE } from '@/content/site'
import { SectionBreak } from '@/components/SectionBreak'
import { SectionLabel, PageHeading, BodyText } from '@/components/typography'
import { ProjectsContent } from './components/ProjectsContent'

export const metadata: Metadata = {
    title: 'Projects — Nandan Patel',
    description: SITE.projects.sub
}

export default function ProjectsPage() {
    return (
        <div className="page-container">
            <section className="pt-16 pb-10">
                <SectionLabel className="mb-4">{SITE.projects.label}</SectionLabel>
                <PageHeading className="mb-3">{SITE.projects.heading}</PageHeading>
                <BodyText>{SITE.projects.sub}</BodyText>
            </section>
            <SectionBreak className="mb-10" />
            <ProjectsContent />
        </div>
    )
}
