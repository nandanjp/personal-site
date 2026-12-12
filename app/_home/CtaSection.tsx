'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { SITE } from '@/content/site'
import { SectionLabel, SectionHeading } from '@/components/typography'
export function CtaSection() {
    const ref = useRef<HTMLDivElement>(null)
    const inView = useInView(ref, { once: true, margin: '-60px' })

    return (
        <section ref={ref} className="py-12 lg:py-16">
            <div className="page-container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
                >
                    <div>
                        <SectionLabel className="mb-4">{SITE.home.cta.label}</SectionLabel>
                        <SectionHeading>{SITE.home.cta.heading}</SectionHeading>
                    </div>

                    <div className="grid shrink-0 grid-cols-1 gap-3 min-[30rem]:grid-cols-2">
                        <a
                            href={`mailto:${SITE.identity.email}`}
                            className="font-hand border-ink/25 bg-surface-raised/60 hover:bg-surface-raised inline-flex h-12 items-center justify-center rounded-lg border-2 border-dashed px-5 text-lg font-bold rotate-[-1deg] transition-[rotate,translate,background-color] duration-200 ease-out hover:rotate-0 hover:-translate-y-[3px]"
                        >
                            {SITE.identity.email}
                        </a>
                        <a
                            href={SITE.identity.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="border-ink/20 text-ink-secondary hover:text-ink inline-flex h-12 items-center justify-center rounded-lg border-2 border-dashed px-5 font-mono text-sm rotate-[0.8deg] transition-[rotate,translate,color] duration-200 ease-out hover:rotate-0 hover:-translate-y-[3px]"
                        >
                            github/{SITE.identity.github}
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
