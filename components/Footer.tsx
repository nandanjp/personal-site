import Link from 'next/link'
import { Mail } from 'lucide-react'
import { Icon } from '@/components/Icon'
import { SITE } from '@/content/site'

export function Footer() {
    return (
        <footer className="bg-surface/80 mt-auto border-t">
            <div className="page-container py-10">
                <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
                    {/* Brand */}
                    <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-2.5">
                            <Icon.Ghibli className="text-accent size-6" />
                            <span className="font-semibold tracking-tight">
                                {SITE.identity.name}
                            </span>
                        </div>
                        <p className="text-ink-secondary whitespace-nowrap text-xs">
                            {SITE.footer.tagline}
                        </p>
                    </div>

                    {/* Nav + Socials */}
                    <div className="flex flex-col gap-4 sm:items-end">
                        <nav className="flex flex-wrap gap-x-4 gap-y-0">
                            {SITE.nav.links.map(link => (
                                <Link
                                    key={link.path}
                                    href={link.path}
                                    className="text-ink-secondary hover:text-ink inline-flex min-h-[48px] items-center text-sm transition-colors"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                        <div className="flex items-center">
                            {SITE.identity.githubUrl && (
                                <a
                                    href={SITE.identity.githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="GitHub"
                                    className="text-ink-secondary hover:text-ink inline-flex size-12 items-center justify-center rounded-md transition-colors"
                                >
                                    <Icon.GitHub className="size-4" />
                                </a>
                            )}
                            <a
                                href={`mailto:${SITE.identity.email}`}
                                aria-label="Email"
                                className="text-ink-secondary hover:text-ink inline-flex size-12 items-center justify-center rounded-md transition-colors"
                            >
                                <Mail className="size-4" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
