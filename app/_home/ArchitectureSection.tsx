'use client'

import { useRef, type CSSProperties } from 'react'
import { motion, useInView } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { SITE } from '@/content/site'
import { SectionLabel, SectionHeading, SubLabel } from '@/components/typography'
import { MacCard } from '@kujoforall/paper-ui'
const HAND_FONT = 'var(--font-hand)'

interface ArchNode {
    id: string
    label: string
    sub: string
    cx: number
    cy: number
    w: number
    h: number
    glow: string
}

// personal-api and vault keep their data on a local volume; triptrack and
// medialogue share the cluster's Postgres.
const NODES: ArchNode[] = [
    { id: 'client', label: 'Browser', sub: 'client', cx: 200, cy: 42, w: 120, h: 40, glow: '0 0 8px rgba(147,197,253,0.45)' },
    { id: 'ingress', label: 'Ingress', sub: 'k3s', cx: 200, cy: 126, w: 120, h: 40, glow: '0 0 8px rgba(134,239,172,0.45)' },
    { id: 'api', label: 'personal-api', sub: 'Go', cx: 62, cy: 222, w: 100, h: 48, glow: '0 0 8px rgba(94,234,212,0.45)' },
    { id: 'triptrack', label: 'triptrack', sub: 'Hono', cx: 164, cy: 222, w: 84, h: 48, glow: '0 0 8px rgba(125,211,252,0.45)' },
    { id: 'medialogue', label: 'medialogue', sub: 'Hono', cx: 262, cy: 222, w: 92, h: 48, glow: '0 0 8px rgba(196,181,253,0.45)' },
    { id: 'vault', label: 'vault', sub: 'Hono', cx: 351, cy: 222, w: 70, h: 48, glow: '0 0 8px rgba(253,164,175,0.45)' },
    { id: 'api-volume', label: 'Volume', sub: 'photos · music', cx: 62, cy: 342, w: 100, h: 40, glow: '0 0 8px rgba(253,186,116,0.45)' },
    { id: 'postgres', label: 'PostgreSQL', sub: 'db', cx: 213, cy: 342, w: 120, h: 40, glow: '0 0 8px rgba(125,211,252,0.45)' },
    { id: 'vault-volume', label: 'Volume', sub: 'SQLite · photos', cx: 343, cy: 342, w: 90, h: 40, glow: '0 0 8px rgba(253,186,116,0.45)' }
]

const ARROWS: { d: string }[] = [
    { d: 'M 200,62 L 200,106' },
    { d: 'M 200,146 C 200,176 62,168 62,198' },
    { d: 'M 200,146 C 200,174 164,172 164,198' },
    { d: 'M 200,146 C 200,174 262,172 262,198' },
    { d: 'M 200,146 C 200,176 351,168 351,198' },
    { d: 'M 62,246 L 62,322' },
    { d: 'M 164,246 C 164,292 196,284 196,322' },
    { d: 'M 262,246 C 262,292 230,284 230,322' },
    { d: 'M 351,246 L 345,322' }
]

function DeployedApps() {
    return (
        <div className="flex flex-col gap-2.5">
            <SubLabel>{SITE.home.architecture.deploymentsLabel}</SubLabel>
            <div className="flex flex-col gap-2">
                {SITE.home.architecture.deployedApps.map(app => (
                    <a
                        key={app.name}
                        href={app.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group bg-surface-raised hover:bg-tint-hover rounded-surface block border px-3 py-2.5 transition-colors"
                    >
                        <div className="flex items-center gap-2">
                            <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-emerald-400" />
                            <span className="text-sm font-medium">{app.name}</span>
                            <span className="text-accent-text text-caption ml-auto truncate">{app.url}</span>
                            <ExternalLink className="text-ink-tertiary group-hover:text-ink size-3 shrink-0 transition-colors" />
                        </div>
                        <p className="text-ink-secondary text-caption mt-1 pl-3.5">{app.blurb}</p>
                    </a>
                ))}
            </div>
        </div>
    )
}

function ArchitectureDiagram() {
    return (
        <svg
            viewBox="0 0 400 400"
            width="100%"
            aria-label="Systems architecture diagram"
            style={{ fontFamily: HAND_FONT }}
        >
            <defs>
                <pattern id="arch-dots" width="20" height="20" patternUnits="userSpaceOnUse">
                    <circle cx="1" cy="1" r="1" className="fill-ink" opacity="0.08" />
                </pattern>
                <filter id="rough" x="-8%" y="-8%" width="116%" height="116%">
                    <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="4" seed="5" result="noise" />
                    <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.4" xChannelSelector="R" yChannelSelector="G" />
                </filter>
                <marker id="arrow" markerWidth="9" markerHeight="7" refX="8" refY="3.5" orient="auto">
                    <path d="M 0 0 L 9 3.5 L 0 7 Z" className="fill-ink" opacity="0.5" />
                </marker>
            </defs>

            <rect width="400" height="400" fill="url(#arch-dots)" />

            <rect
                x="8" y="108" width="384" height="288" rx="10" ry="10"
                className="fill-accent/5 stroke-accent/25"
                strokeWidth="1.5" strokeDasharray="8 4" filter="url(#rough)"
            />
            <text x="20" y="124" className="fill-accent/50" fontSize="12" style={{ fontFamily: HAND_FONT }}>
                {SITE.home.architecture.clusterLabel}
            </text>

            {ARROWS.map((arrow, arrowIndex) => (
                <path
                    key={arrowIndex}
                    d={arrow.d}
                    className="stroke-ink/40"
                    strokeWidth="1.8"
                    fill="none"
                    markerEnd="url(#arrow)"
                    filter="url(#rough)"
                />
            ))}

            {NODES.map(node => (
                <g
                    key={node.id}
                    style={{ transformOrigin: `${node.cx}px ${node.cy}px`, '--node-glow': node.glow } as CSSProperties}
                    className="cursor-pointer transition-[scale,filter] duration-200 ease-out hover:scale-[1.07] hover:[filter:drop-shadow(var(--node-glow))]"
                >
                    <rect
                        x={node.cx - node.w / 2} y={node.cy - node.h / 2}
                        width={node.w} height={node.h} rx="7" ry="7"
                        className="fill-surface-raised stroke-ink/30"
                        strokeWidth="1.6" filter="url(#rough)"
                    />
                    <text
                        x={node.cx} y={node.cy - 4}
                        textAnchor="middle" dominantBaseline="middle"
                        fontSize="14" fontWeight="700" className="fill-ink"
                        style={{ fontFamily: HAND_FONT }}
                    >
                        {node.label}
                    </text>
                    <text
                        x={node.cx} y={node.cy + 12}
                        textAnchor="middle" dominantBaseline="middle"
                        fontSize="12" className="fill-ink-secondary"
                        style={{ fontFamily: HAND_FONT }}
                    >
                        {node.sub}
                    </text>
                </g>
            ))}
        </svg>
    )
}

export function ArchitectureSection() {
    const ref = useRef<HTMLDivElement>(null)
    const inView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <section ref={ref} className="py-16 lg:py-20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="page-container grid grid-cols-1 items-start gap-6 md:grid-cols-[1fr_1.4fr] md:gap-10"
            >
                <div className="flex flex-col gap-5">
                    <SectionLabel>{SITE.home.architecture.label}</SectionLabel>
                    <SectionHeading>{SITE.home.architecture.heading}</SectionHeading>
                    <p className="text-ink-secondary text-sm sm:text-base">{SITE.home.architecture.body}</p>
                    <DeployedApps />
                </div>

                <MacCard title={SITE.home.architecture.filename} className="bg-surface-raised/40 rounded-xl border shadow-sm">
                    <div className="p-4 sm:p-6">
                        <ArchitectureDiagram />
                    </div>
                </MacCard>
            </motion.div>
        </section>
    )
}
