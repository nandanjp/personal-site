import { ArrowUpRight, Circle, CircleDot, Clock, GitFork, Globe, Star } from 'lucide-react'
import { SITE } from '@/content/site'
import { Badge } from '@kujoforall/paper-ui'
import { formatCompactNumber, relativeTime } from '@/lib/utils'
import { LANGUAGE_COLORS } from './language-colors'
import type { CSSProperties } from 'react'
import type { GitHubRepo } from '@/lib/api'

interface RepoCardProps {
    repo: GitHubRepo
    index: number
}

// Where the project runs. The repository's own homepage wins; a project listed
// on the work page lends its address to a repository of the same name.
function liveUrl(repo: GitHubRepo): string | null {
    if (repo.homepage) return repo.homepage
    const project = SITE.work.projects.find(entry => entry.name.toLowerCase() === repo.name.toLowerCase())
    return project?.url ?? null
}

export function RepoCard({ repo, index }: RepoCardProps) {
    const langColor = LANGUAGE_COLORS[repo.language ?? ''] ?? '#8b949e'
    const live = liveUrl(repo)

    return (
        // The title's link is stretched over the whole card; the live-site link sits
        // above it, so the card has two destinations without nesting one in the other.
        <article
            // The repository's language colours a soft wash in the corner and the hover glow.
            style={
                {
                    '--lang': langColor,
                    animationDelay: `${Math.min(index, 8) * 60}ms`,
                    backgroundImage: `radial-gradient(ellipse at top left, ${langColor}24 0%, transparent 65%)`
                } as CSSProperties
            }
            className="group border-hairline bg-surface-raised rounded-surface hover:border-hairline-strong relative flex animate-[frame-in_0.45s_cubic-bezier(0.22,1,0.36,1)_both] flex-col gap-3 border p-5 transition-[translate,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:shadow-[0_8px_28px_0_color-mix(in_srgb,var(--lang)_16%,transparent)] motion-reduce:animate-none"
        >
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="text-ink-tertiary text-caption font-mono">~/repos/</p>
                    <h3 className="group-hover:text-accent-text truncate font-mono text-xl leading-tight font-bold transition-colors">
                        <a
                            href={repo.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-surface after:absolute after:inset-0"
                        >
                            {repo.name}
                        </a>
                    </h3>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                    {repo.archived && (
                        <Badge color="gray" size="sm">
                            archived
                        </Badge>
                    )}
                    <ArrowUpRight className="text-ink-tertiary group-hover:text-ink size-4 transition-[color,translate] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
            </div>

            {repo.description && (
                <p className="text-ink-secondary line-clamp-2 text-sm leading-relaxed">{repo.description}</p>
            )}

            {repo.topics.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                    {repo.topics.slice(0, 4).map(topic => (
                        <Badge key={topic} color="gray" size="sm">
                            #{topic}
                        </Badge>
                    ))}
                </div>
            )}

            <div className="text-ink-secondary text-caption mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 font-mono">
                {repo.language && (
                    <span className="flex items-center gap-1.5">
                        <Circle className="size-2.5 fill-current" style={{ color: langColor }} />
                        {repo.language}
                    </span>
                )}
                <span className="flex items-center gap-1">
                    <Star className="size-3" />
                    {formatCompactNumber(repo.stars)}
                </span>
                <span className="flex items-center gap-1">
                    <GitFork className="size-3" />
                    {formatCompactNumber(repo.forks)}
                </span>
                {repo.open_issues > 0 && (
                    <span className="flex items-center gap-1">
                        <CircleDot className="size-3" />
                        {repo.open_issues}
                    </span>
                )}
                <span className="ml-auto flex items-center gap-1">
                    <Clock className="size-3" />
                    {relativeTime(repo.pushed_at ?? repo.updated_at)}
                </span>
            </div>

            {live && (
                <a
                    href={live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent-text text-caption relative z-10 inline-flex items-center gap-1.5 self-start font-mono hover:underline"
                >
                    <Globe className="size-3" />
                    {live.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                </a>
            )}
        </article>
    )
}
