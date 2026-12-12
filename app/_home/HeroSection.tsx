'use client'

import Link from 'next/link'
import { Image } from '@kujoforall/paper-ui'
import { netlifyImageSrc, netlifyThumbnailSrc } from '@/lib/netlify-image-loader'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Icon } from '@/components/Icon'
import { buttonVariants } from '@kujoforall/paper-ui'
import { SITE } from '@/content/site'
import { cn } from '@/lib/utils'

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.09, delayChildren: 0.15 }
    }
}

const item = {
    hidden: { opacity: 0, y: 18 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const }
    }
}

export function HeroSection() {
    const profileImageUrl = SITE.identity.profileImageUrl

    return (
        <section className="relative flex items-center">
            <div className="page-container grid max-md:max-w-xl grid-cols-1 items-center gap-4 py-10 md:grid-cols-2 md:gap-6 lg:py-14">
                {/* Content */}
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="flex flex-col gap-3"
                >
                    <motion.p
                        aria-hidden="true"
                        variants={item}
                        className="text-ink-secondary font-mono text-xs tracking-[0.22em] uppercase"
                    >
                        {SITE.home.hero.label}
                    </motion.p>

                    <motion.div variants={item}>
                        <h1 className="font-hand text-5xl leading-[1.05] font-bold tracking-tight sm:text-6xl md:text-5xl lg:text-7xl">
                            {SITE.home.hero.heading.split('\n').map((line, lineIndex, lines) => (
                                <span key={lineIndex}>
                                    {line}
                                    {lineIndex < lines.length - 1 && <br />}
                                </span>
                            ))}
                        </h1>
                    </motion.div>

                    <motion.div variants={item} className="flex items-center gap-2">
                        <span className="size-1.5 shrink-0 animate-pulse rounded-full bg-emerald-400" />
                        <span className="text-ink-secondary font-mono text-xs tracking-[0.18em] uppercase">
                            {SITE.home.hero.status}
                        </span>
                    </motion.div>

                    <motion.p
                        variants={item}
                        className="text-ink-secondary text-base leading-relaxed sm:text-lg"
                    >
                        {SITE.home.hero.tagline}
                    </motion.p>

                    <motion.div
                        variants={item}
                        className="bg-surface-sunken/60 flex w-fit items-center gap-2 rounded-md border px-3 py-2 font-mono text-xs"
                    >
                        <span className="text-accent/60">~/</span>
                        <span className="text-ink-secondary">building</span>
                        <span className="text-accent font-medium">{SITE.home.hero.building.project1}</span>
                        <span className="text-ink-secondary/30">+</span>
                        <span className="text-accent font-medium">{SITE.home.hero.building.project2}</span>
                    </motion.div>

                    <motion.div variants={item} className="flex flex-wrap gap-3">
                        <Link href="/projects" className={buttonVariants({ variant: 'primary' })}>
                            {SITE.home.hero.cta.primary}
                            <ArrowRight className="ml-1.5 size-3.5" />
                        </Link>
                        <Link href="/blog" className={buttonVariants({ variant: 'secondary' })}>
                            {SITE.home.hero.cta.secondary}
                        </Link>
                    </motion.div>

                    <motion.div variants={item} className="flex items-center gap-3">
                        <a
                            href={SITE.identity.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={cn(
                                'text-ink-secondary flex items-center gap-1.5 font-mono text-xs',
                                'hover:text-ink transition-colors'
                            )}
                        >
                            <Icon.GitHub className="size-3.5 shrink-0" />
                            {SITE.identity.github}
                        </a>
                        <span className="text-hairline text-xs">·</span>
                        <a
                            href={`mailto:${SITE.identity.email}`}
                            className="text-ink-secondary hover:text-ink font-mono text-xs transition-colors"
                        >
                            {SITE.identity.email}
                        </a>
                    </motion.div>
                </motion.div>

                {/* Profile image */}
                {profileImageUrl && (
                    <Image
                        src={netlifyImageSrc(profileImageUrl, 600, 75)}
                        placeholder={netlifyThumbnailSrc(profileImageUrl)}
                        alt="Nandan Patel"
                        ratio="square"
                        loading="eager"
                        fetchPriority="high"
                        className="rounded-surface mx-auto w-full max-w-md"
                    />
                )}
            </div>
        </section>
    )
}
