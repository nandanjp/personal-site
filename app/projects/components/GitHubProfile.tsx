import { ArrowUpRight } from 'lucide-react'
import { Avatar, Button, StatTile } from '@kujoforall/paper-ui'
import { formatCompactNumber } from '@/lib/utils'
import { CardHeading, MonoText, BodyText } from '@/components/typography'
import { LanguageMix } from './LanguageMix'
import type { GitHubStats } from '@/lib/api'

// Who the account is, its numbers, and what it is written in. `contributions`
// is the last year's total, when the API could supply it.
export function GitHubProfile({ stats, contributions }: { stats: GitHubStats; contributions?: number }) {
    const since = stats.created_at ? new Date(stats.created_at).getUTCFullYear() : null

    return (
        <section className="flex flex-col gap-6" aria-label="GitHub profile">
            <div className="flex items-center gap-4">
                <Avatar name={stats.name} src={stats.avatar_url} size="lg" decorative className="size-14 shrink-0" />
                <div className="min-w-0 flex-1">
                    <CardHeading className="text-2xl leading-tight">{stats.name}</CardHeading>
                    <MonoText>
                        @{stats.username}
                        {since && ` · on GitHub since ${since}`}
                    </MonoText>
                    {stats.bio && <BodyText className="mt-1 line-clamp-2">{stats.bio}</BodyText>}
                </div>
                <Button asChild variant="secondary" size="sm" className="shrink-0">
                    <a href={`https://github.com/${stats.username}`} target="_blank" rel="noopener noreferrer">
                        GitHub
                        <ArrowUpRight />
                    </a>
                </Button>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <StatTile label="Stars" value={formatCompactNumber(stats.total_stars)} />
                <StatTile label="Public repos" value={formatCompactNumber(stats.public_repos)} />
                <StatTile label="Followers" value={formatCompactNumber(stats.followers)} />
                {contributions === undefined ? (
                    <StatTile label="Following" value={formatCompactNumber(stats.following)} />
                ) : (
                    <StatTile label="Contributions" value={formatCompactNumber(contributions)} note="last 12 months" />
                )}
            </div>

            <LanguageMix languages={stats.languages} />
        </section>
    )
}
