'use client'

import { useState } from 'react'
import { BlogCard } from './BlogCard'
import { BlogIndex } from './BlogIndex'
import { EmptyState, Pagination } from '@kujoforall/paper-ui'
import type { BlogPost } from '@/lib/blog'

const PER_PAGE = 5

interface BlogListProps {
    posts: BlogPost[]
}

export function BlogList({ posts }: BlogListProps) {
    const [page, setPage] = useState(1)
    const [topic, setTopic] = useState<string | null>(null)

    if (posts.length === 0) {
        return (
            <EmptyState title="Nothing here yet." description="Check back soon." />
        )
    }

    const shown = topic ? posts.filter(post => post.meta.tags?.includes(topic)) : posts
    const totalPages = Math.ceil(shown.length / PER_PAGE)
    const pagePosts = shown.slice((page - 1) * PER_PAGE, page * PER_PAGE)

    function goTo(p: number) {
        setPage(Math.max(1, Math.min(totalPages, p)))
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    function changeTopic(next: string | null) {
        setTopic(next)
        setPage(1)
    }

    return (
        <div className="grid grid-cols-1 items-start gap-10 pb-16 lg:grid-cols-[minmax(0,1fr)_20rem]">
            <div className="flex min-w-0 flex-col gap-8">
                <div className="flex flex-col gap-8">
                    {pagePosts.map((post, i) => (
                        <BlogCard key={post.slug} post={post} index={i} />
                    ))}
                </div>

                <Pagination
                    page={page}
                    count={totalPages}
                    onChange={goTo}
                    label="Blog pages"
                    className="justify-center sm:justify-end"
                />
            </div>

            {/* Above the posts on small screens, pinned beside them on wide ones. */}
            <aside className="order-first lg:sticky lg:top-20 lg:order-none">
                <BlogIndex posts={posts} topic={topic} onTopicChange={changeTopic} />
            </aside>
        </div>
    )
}
