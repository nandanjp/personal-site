import { MacCard } from '@kujoforall/paper-ui'
import { cn } from '@/lib/utils'
import type { BlogPost } from '@/lib/blog'
import { formatDate } from '@/lib/utils'

function Command({ children }: React.PropsWithChildren) {
    return (
        <div className="flex items-center gap-1.5 font-mono text-sm">
            <span aria-hidden="true" className="text-emerald-500 select-none">
                $
            </span>
            <span className="text-ink">{children}</span>
        </div>
    )
}

// A plain toggle: the kit's FilterChip is a dropdown trigger and draws a chevron.
function TopicButton({ active, className, ...props }: React.ComponentProps<'button'> & { active: boolean }) {
    return (
        <button
            type="button"
            aria-pressed={active}
            className={cn(
                'rounded-control border px-2 py-0.5 font-mono text-xs transition-colors',
                active
                    ? 'border-accent/40 bg-accent/15 text-accent-text'
                    : 'border-hairline text-ink-secondary hover:bg-tint-hover hover:text-ink',
                className
            )}
            {...props}
        />
    )
}

function Output({ children }: React.PropsWithChildren) {
    return <div className="border-ink/8 text-ink-secondary border-l pl-4 font-mono text-xs">{children}</div>
}

// Topics with how many posts carry each, most used first.
function countTopics(posts: BlogPost[]): [string, number][] {
    const counts = new Map<string, number>()
    for (const post of posts) {
        for (const tag of post.meta.tags ?? []) counts.set(tag, (counts.get(tag) ?? 0) + 1)
    }
    return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
}

// The blog at a glance, written as a short shell session: how much there is,
// when it last changed, and the topics, which filter the list.
export function BlogIndex({
    posts,
    topic,
    onTopicChange
}: {
    posts: BlogPost[]
    topic: string | null
    onTopicChange: (topic: string | null) => void
}) {
    const topics = countTopics(posts)
    const minutes = posts.reduce((sum, post) => sum + post.readingTime, 0)

    return (
        <MacCard title="index.sh" className="bg-surface-raised/40 rounded-surface border">
            <div className="flex flex-col gap-4 p-5">
                <div className="flex flex-col gap-1">
                    <Command>wc posts/</Command>
                    <Output>
                        {posts.length} {posts.length === 1 ? 'post' : 'posts'} · {minutes} min of reading
                    </Output>
                </div>

                <div className="flex flex-col gap-1">
                    <Command>stat --latest</Command>
                    <Output>{formatDate(posts[0].meta.date)}</Output>
                </div>

                {topics.length > 0 && (
                    <div className="flex flex-col gap-2">
                        <Command>ls topics/</Command>
                        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter posts by topic">
                            <TopicButton active={topic === null} onClick={() => onTopicChange(null)}>
                                all
                            </TopicButton>
                            {topics.map(([name, count]) => (
                                <TopicButton
                                    key={name}
                                    active={topic === name}
                                    onClick={() => onTopicChange(topic === name ? null : name)}
                                >
                                    #{name}
                                    <span className="text-ink-tertiary ml-1">{count}</span>
                                </TopicButton>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </MacCard>
    )
}
