import { CircleDot, GitCommitHorizontal, GitPullRequest, Rocket, Tag, type LucideIcon } from 'lucide-react'
import { relativeTime } from '@/lib/utils'
import type { GitHubEvent } from '@/lib/api'

const ICONS: Record<string, LucideIcon> = {
    push: GitCommitHorizontal,
    pull_request: GitPullRequest,
    issue: CircleDot,
    create: Tag,
    release: Rocket
}

// Recent public pushes, pull requests and releases, newest first.
export function ActivityFeed({ events }: { events: GitHubEvent[] }) {
    return (
        <ul className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
            {events.map((event, row) => {
                const Icon = ICONS[event.type] ?? GitCommitHorizontal
                return (
                    <li
                        key={`${event.created_at}-${event.repo}-${event.summary}`}
                        style={{ animationDelay: `${Math.min(row, 12) * 30}ms` }}
                        className="animate-[track-in_0.3s_cubic-bezier(0.22,1,0.36,1)_both] motion-reduce:animate-none"
                    >
                        <a
                            href={event.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group hover:bg-tint-hover rounded-control -mx-2 flex items-center gap-3 px-2 py-2 transition-colors"
                        >
                            <Icon className="text-ink-tertiary group-hover:text-accent-text size-4 shrink-0 transition-colors" />
                            <span className="min-w-0 flex-1">
                                <span className="block truncate text-sm">{event.summary}</span>
                                <span className="text-ink-secondary text-caption block truncate font-mono">
                                    {/* The owner is always the same; the name is what differs. */}
                                    {event.repo.split('/').pop()}
                                </span>
                            </span>
                            <span className="text-ink-tertiary text-caption shrink-0 font-mono tabular-nums">
                                {relativeTime(event.created_at)}
                            </span>
                        </a>
                    </li>
                )
            })}
        </ul>
    )
}
