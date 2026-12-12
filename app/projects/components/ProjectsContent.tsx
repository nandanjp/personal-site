'use client'

import { useQuery } from '@tanstack/react-query'
import { EmptyState, ErrorState, Skeleton } from '@kujoforall/paper-ui'
import { SectionLabel, SectionHeading } from '@/components/typography'
import { GitHubProfile } from './GitHubProfile'
import { ContributionGraph } from './ContributionGraph'
import { ActivityFeed } from './ActivityFeed'
import { RepoCard } from './RepoCard'
import { api } from '@/lib/api'

function ProjectsContentSkeleton() {
    return (
        <div className="flex flex-col gap-12 pb-16">
            <div className="flex flex-col gap-6">
                <Skeleton className="rounded-control h-14 w-64" />
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {Array.from({ length: 4 }).map((_, tileIndex) => (
                        <Skeleton key={tileIndex} className="rounded-surface h-20" />
                    ))}
                </div>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {Array.from({ length: 4 }).map((_, skeletonIndex) => (
                    <Skeleton key={skeletonIndex} className="h-44 rounded-xl" />
                ))}
            </div>
        </div>
    )
}

export function ProjectsContent() {
    const { data: stats, isPending: statsPending, isError: statsError } = useQuery({
        queryKey: ['github-stats'],
        queryFn: () => api.github.stats()
    })
    const { data: reposData, isPending: reposPending, isError: reposError } = useQuery({
        queryKey: ['github-repos'],
        queryFn: () => api.github.repos()
    })

    // Extras: the page stands without them, so a failure hides the section
    // rather than the page. No retry, since an API that predates these endpoints
    // answers 404 every time.
    const { data: contributions } = useQuery({
        queryKey: ['github-contributions'],
        queryFn: () => api.github.contributions(),
        retry: false
    })
    const { data: activity } = useQuery({
        queryKey: ['github-activity'],
        queryFn: () => api.github.activity(),
        retry: false
    })
    const events = activity?.events ?? []

    if (statsPending || reposPending) return <ProjectsContentSkeleton />

    const repos = reposData?.repos ?? []

    // Either failing means the page would be partly blank with no explanation,
    // so both are reported rather than rendering half of it.
    if (statsError || reposError) {
        return (
            <ErrorState title="Couldn't load GitHub data." description="Try again shortly." />
        )
    }

    if (!stats && repos.length === 0) {
        return (
            <EmptyState title="No projects yet." description="Check back soon." />
        )
    }

    return (
        <div className="flex flex-col gap-14 pb-16">
            {stats && (
                <div className="animate-[frame-in_0.5s_cubic-bezier(0.22,1,0.36,1)_both] motion-reduce:animate-none">
                    <GitHubProfile stats={stats} contributions={contributions?.total} />
                </div>
            )}

            {(contributions || events.length > 0) && (
                <section className="flex flex-col gap-6">
                    <div>
                        <SectionLabel className="mb-2">github activity</SectionLabel>
                        <SectionHeading className="text-3xl sm:text-4xl">Lately.</SectionHeading>
                    </div>
                    {contributions && <ContributionGraph contributions={contributions} />}
                    {events.length > 0 && <ActivityFeed events={events} />}
                </section>
            )}

            {repos.length > 0 && (
                <section className="flex flex-col gap-5">
                    <div>
                        <SectionLabel className="mb-2">featured repositories</SectionLabel>
                        <SectionHeading className="text-3xl sm:text-4xl">Recent Work.</SectionHeading>
                    </div>
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        {repos.map((repo, repoIndex) => (
                            <RepoCard key={repo.name} repo={repo} index={repoIndex} />
                        ))}
                    </div>
                </section>
            )}
        </div>
    )
}
