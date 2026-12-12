import type { Metadata } from 'next'
import { getAllPosts } from '@/lib/blog'
import { PageHeading, SectionLabel, BodyText } from '@/components/typography'
import { SectionBreak } from '@/components/SectionBreak'
import { BlogList } from './components/BlogList'

export const metadata: Metadata = {
    title: 'Blog — Nandan Patel',
    description:
        'Writing on systems design, Go, TypeScript, Kubernetes, and web development.'
}

export default async function BlogPage() {
    const posts = await getAllPosts()

    return (
        <div className="page-container">
            <section className="pt-16 pb-10">
                <SectionLabel className="mb-4">[blog] — thoughts &amp; writing</SectionLabel>
                <PageHeading className="mb-3">
                    Writing.
                    <br />
                    Sometimes.
                </PageHeading>
                <BodyText>
                    On software, systems, and whatever else I find interesting
                    enough to write down.
                </BodyText>
            </section>
            <SectionBreak className="mb-10" />
            <BlogList posts={posts} />
        </div>
    )
}
