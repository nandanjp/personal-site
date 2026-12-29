export const SITE = {
    // ── Identity ────────────────────────────────────────────────────────────
    identity: {
        name: 'Nandan Patel',
        email: 'nandan.jp17@gmail.com',
        github: 'nandanjp',
        githubUrl: 'https://github.com/nandanjp',
        twitterUrl: null as string | null,
        profileImageUrl:
            'https://personal-api.nandan-hl.dev/photos/1f9d6f7683799bbdc7b0b70585dfef1f.jpg' as
                | string
                | null
    },

    // ── Navigation ──────────────────────────────────────────────────────────
    nav: {
        links: [
            { path: '/blog', label: 'Blog' },
            { path: '/projects', label: 'Projects' },
            { path: '/photos', label: 'Photos' },
            { path: '/music', label: 'Music' },
            { path: '/work', label: 'Work' }
        ] as { path: string; label: string }[]
    },

    // ── Homepage ─────────────────────────────────────────────────────────────
    home: {
        hero: {
            label: '[01] — intro',
            heading: 'Nandan\nPatel.',
            status: 'available for work',
            tagline:
                'Software engineer looking to build scalable, distributed, and useful systems.',
            building: { project1: 'triptrack', project2: 'medialogue' },
            cta: { primary: 'View Projects', secondary: 'Read Blog' }
        },

        about: {
            label: '[02] — about',
            heading: 'Backend systems\nand infrastructure.',
            body: [
                'I build infrastructure, design distributed systems, write low-level code, and create system tools. Graphics programming is where I want to go, but still a stretch away.',
                'Outside of that, I powerlift, watch shows, learn languages, and travel.'
            ],
            stackLabel: 'tech stack',
            languagesLabel: 'Languages',
            toolsLabel: 'Tools'
        },

        architecture: {
            label: '[03] — architecture',
            heading: 'Homelab Systems Design',
            body: 'A desktop PC running Ubuntu Server with k3s. Every app is delivered by Argo CD and keeps its data on the same machine, in Postgres or on a local volume.',
            filename: 'systems-design.excalidraw',
            clusterLabel: 'k8s cluster · homelab',
            deploymentsLabel: 'live deployments',
            deployedApps: [
                {
                    name: 'Personal Site',
                    url: 'nandan-hl.dev',
                    href: 'https://nandan-hl.dev',
                    blurb: 'This site. Next.js on Netlify, data from personal-api.'
                },
                {
                    name: 'Triptrack',
                    url: 'triptrack.nandan-hl.dev',
                    href: 'https://triptrack.nandan-hl.dev',
                    blurb: 'Itineraries, bookings and group expense settlement.'
                },
                {
                    name: 'Medialogue',
                    url: 'medialogue.nandan-hl.dev',
                    href: 'https://medialogue.nandan-hl.dev',
                    blurb: 'A watchlist with progress and reviews written as documents.'
                },
                {
                    name: 'Vault',
                    url: 'vault.nandan-hl.dev',
                    href: 'https://vault.nandan-hl.dev',
                    blurb: 'A photo library with albums, moods and a public spread.'
                }
            ]
        },

        graphics: {
            label: '[04] — graphics & games',
            heading: 'Graphics, games,\nand the GPU.',
            filename: 'pokemon-player-room.glb',
            body: [
                'I always wanted to become a physicist. Then I realized that physics could be implemented, engineered into a simulated world through math. That realization is what pulled me toward engineering.',
                'Graphics is where that interest lives in code. Shaders, real-time rendering, and GPU programming are as close as you can get to doing real physics in software.'
            ]
        },

        interests: {
            label: '[05] — beyond code',
            heading: 'Life beyond\nthe terminal.',
            sub: 'Engineering is what I do. Curiosity is who I am.',
            filename: 'beyond-code.sh',
            entries: [
                {
                    cmd: 'powerlifting',
                    color: '#f87171',
                    type: 'text' as const,
                    text: 'Competing in powerlifting. Bench · Squat · Deadlift.'
                },
                {
                    cmd: 'sports',
                    color: '#4ade80',
                    type: 'text' as const,
                    text: 'Volleyball, basketball, soccer. Always up for a game.'
                },
                {
                    cmd: 'traveling',
                    color: '#60a5fa',
                    type: 'text' as const,
                    text: 'New cities, new food, new perspectives. Always planning the next trip.'
                },
                {
                    cmd: 'languages',
                    color: '#c084fc',
                    type: 'languages' as const
                },
                {
                    cmd: 'watching',
                    color: '#fbbf24',
                    type: 'text' as const,
                    text: 'Anime, films, and shows. Always mid-series on something good.'
                },
                { cmd: 'music', color: '#f472b6', type: 'music' as const }
            ],
            languages: [
                { label: 'English', level: 'native' },
                { label: '日本語', level: '少し', note: '(a little)' },
                { label: '中文', level: '一点点', note: '(a tiny bit)' }
            ],
            musicLink: 'see /music →'
        },

        cta: {
            label: '[06] — say hello',
            heading: "Glad you're here."
        }
    },

    // ── Work / Resume ────────────────────────────────────────────────────────
    work: {
        label: '[work] — experience & projects',
        heading: "Where I've Been.",
        sub: 'A few places I have worked and things I have built.',
        filename: 'resume.excalidraw',
        resumeName: 'Nandan Patel',
        // Age is worked out from this, so it never needs editing.
        birthYear: 2004,
        resumeSchool: 'University of Waterloo',
        experienceLabel: 'Work Experience',
        projectsLabel: 'Projects',
        entries: [
            {
                company: 'Whatnot',
                role: 'Software Engineer Intern',
                period: 'May 2026 – Aug 2026',
                rotate: -0.6,
                bullets: [
                    'Built ML tooling and infrastructure for the Whatnot platform.'
                ]
            },
            {
                company: 'Shopify',
                role: 'Software Engineer Intern',
                period: 'Jan 2026 – Apr 2026',
                rotate: 0.5,
                bullets: [
                    'Worked on checkout system maintenance and reliability.',
                    'Collaborated with a fast-moving, high-calibre team on high-traffic services.'
                ]
            },
            {
                company: 'Faire',
                role: 'Software Engineer Intern',
                period: 'May 2025 – Aug 2025',
                rotate: -0.3,
                bullets: [
                    'Redesigned the entire brand order fulfillment flow end-to-end.',
                    'First real exposure to building software at production scale with real users.'
                ]
            }
        ],
        projects: [
            {
                name: 'Triptrack',
                url: 'https://triptrack.nandan-hl.dev',
                tech: 'TypeScript · Hono · Drizzle · PostgreSQL · React',
                rotate: 0.6,
                bullets: [
                    'Plans a trip, runs it and logs it: day-by-day itineraries, lodging, transit and event bookings, and photos.',
                    'Splits group expenses per day, booking or entry, then derives balances and a simplified settlement plan.',
                    'Shared with signed invite links that expire and can be revoked.'
                ]
            },
            {
                name: 'Medialogue',
                url: 'https://medialogue.nandan-hl.dev',
                tech: 'TypeScript · Hono · Drizzle · PostgreSQL · React',
                rotate: -0.5,
                bullets: [
                    'A multi-user catalogue of shows and films, with a watchlist that tracks progress.',
                    'Reviews are written as rich documents and can be published.',
                    'Discover, filtered browsing and search over the catalogue, signed in with Google.'
                ]
            },
            {
                name: 'Vault',
                url: 'https://vault.nandan-hl.dev',
                tech: 'TypeScript · Hono · SQLite · sharp · React',
                rotate: 0.4,
                bullets: [
                    'A personal photo library: batch-upload camera JPEGs, browse them fast, and group them into albums and moods.',
                    'Content-addressed storage with a resumable per-photo pipeline for thumbnails, display copies and EXIF.',
                    'All three apps run on my k3s homelab and deploy through Argo CD.'
                ]
            }
        ]
    },

    // ── Projects ─────────────────────────────────────────────────────────────
    projects: {
        label: '[projects] — built & shipped',
        heading: "Things I've Built.",
        sub: 'Open-source work and side projects. Stats synced from GitHub.'
    },

    // ── Photos ───────────────────────────────────────────────────────────────
    photos: {
        label: '[photos] — captured moments',
        heading: 'Through the Lens.',
        sub: 'Scenes and subjects I found worth capturing, mostly candid and always personal.'
    },

    // ── Music ────────────────────────────────────────────────────────────────
    music: {
        label: '[music] — on repeat',
        heading: 'On Rotation.',
        sub: "What I've been listening to lately."
    },

    // ── Footer ───────────────────────────────────────────────────────────────
    footer: {
        tagline: 'Building scalable, distributed, and useful systems.'
    },

    // ── Empty / error states ─────────────────────────────────────────────────
    empty: {
        photos: { heading: 'No photos yet', sub: 'Check back soon.' },
        music: { heading: 'No tracks yet', sub: 'Check back soon.' },
        projects: { heading: 'No repos found', sub: 'Check back soon.' },
        blog: {
            heading: 'Post not found',
            sub: "The post you're looking for doesn't exist."
        }
    }
} as const
