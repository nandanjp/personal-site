'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu } from 'lucide-react'
import { Button, Sheet, SheetContent, SheetTitle, SheetTrigger, ThemeToggle } from '@kujoforall/paper-ui'
import { Icon } from '@/components/Icon'
import { MonoText } from '@/components/typography'
import { SITE } from '@/content/site'
import { cn } from '@/lib/utils'

function isActivePath(linkPath: string, pathname: string): boolean {
    return linkPath === '/' ? pathname === '/' : pathname.startsWith(linkPath)
}

function HomeLink({ onClick }: { onClick?: () => void }) {
    return (
        <Link
            href="/"
            aria-label="Home"
            onClick={onClick}
            className="flex size-9 shrink-0 items-center justify-center rounded-[22%] bg-sky-400 transition-colors hover:bg-sky-500"
        >
            <Icon.Ghibli className="size-6" />
        </Link>
    )
}

// The phone menu: the kit's sheet, sliding in from the right over the whole
// screen, holding the site's own large numbered links.
function MobileNav() {
    const pathname = usePathname()
    const [open, setOpen] = useState(false)
    const close = () => setOpen(false)

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Menu">
                    <Menu />
                </Button>
            </SheetTrigger>
            {/* The sheet's own close button sits where the menu button was. */}
            <SheetContent side="right" aria-describedby={undefined} className="flex w-full flex-col sm:w-full">
                <SheetTitle className="sr-only">Menu</SheetTitle>

                {/* Mirrors the bar underneath, so the logo does not move. */}
                <div className="border-ink/8 flex h-14 shrink-0 items-center border-b px-5">
                    <HomeLink onClick={close} />
                </div>

                <nav aria-label="Main" className="flex flex-1 flex-col items-center justify-center gap-1">
                    {SITE.nav.links.map((link, linkIndex) => {
                        const active = isActivePath(link.path, pathname)
                        return (
                            <Link
                                key={link.path}
                                href={link.path}
                                onClick={close}
                                aria-current={active ? 'page' : undefined}
                                // Each link rises in a beat after the one above it.
                                style={{ animationDelay: `${120 + linkIndex * 60}ms` }}
                                className="group flex animate-[frame-in_0.35s_cubic-bezier(0.22,1,0.36,1)_both] flex-col items-center py-2 motion-reduce:animate-none"
                            >
                                <MonoText className="mb-0.5 tabular-nums">
                                    {String(linkIndex + 1).padStart(2, '0')}
                                </MonoText>
                                <span
                                    className={cn(
                                        'font-hand text-5xl font-bold tracking-tight transition-colors duration-200',
                                        active ? 'text-accent' : 'group-hover:text-accent'
                                    )}
                                >
                                    {link.label}
                                </span>
                            </Link>
                        )
                    })}
                </nav>

                <div className="border-ink/8 flex shrink-0 items-center justify-between border-t px-5 py-6">
                    <div className="flex flex-col gap-1">
                        <a
                            href={SITE.identity.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-ink-secondary hover:text-ink font-mono text-xs transition-colors"
                        >
                            github.com/{SITE.identity.github}
                        </a>
                        <a
                            href={`mailto:${SITE.identity.email}`}
                            className="text-ink-secondary hover:text-ink font-mono text-xs transition-colors"
                        >
                            {SITE.identity.email}
                        </a>
                    </div>
                    <MonoText>© {new Date().getFullYear()}</MonoText>
                </div>
            </SheetContent>
        </Sheet>
    )
}

export function Navbar() {
    const pathname = usePathname()

    return (
        <header className="bg-surface/80 border-ink/8 sticky inset-0 z-50 border-b backdrop-blur-2xl">
            <div className="page-container flex h-14 items-center justify-between gap-4">
                <HomeLink />

                <nav aria-label="Main" className="hidden flex-1 items-center gap-1 md:flex">
                    {SITE.nav.links.map(link => {
                        const active = isActivePath(link.path, pathname)
                        return (
                            <Link
                                key={link.path}
                                href={link.path}
                                aria-current={active ? 'page' : undefined}
                                className={cn(
                                    'relative rounded-md px-3 py-1.5',
                                    'font-hand text-lg font-bold',
                                    'hover:bg-tint-hover transition-colors',
                                    'after:absolute after:right-3 after:bottom-0.5 after:left-3 after:h-px',
                                    'after:bg-ink/50 after:origin-left after:transition-transform',
                                    active
                                        ? 'text-ink after:scale-x-100'
                                        : 'text-ink-secondary/70 hover:text-ink after:scale-x-0'
                                )}
                            >
                                {link.label}
                            </Link>
                        )
                    })}
                </nav>

                <div className="flex items-center gap-1">
                    <ThemeToggle />
                    <div className="md:hidden">
                        <MobileNav />
                    </div>
                </div>
            </div>
        </header>
    )
}
