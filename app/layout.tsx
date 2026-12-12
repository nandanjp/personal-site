import type { Metadata, Viewport } from 'next'
import { Caveat, JetBrains_Mono } from 'next/font/google'
import { themeInitScript } from '@kujoforall/paper-ui/lib/theme'
import './globals.css'
import { cn } from '@/lib/utils'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import Provider from '@/components/providers/provider'
import { ServiceWorker } from '@/components/ServiceWorker'

const caveat = Caveat({
    subsets: ['latin'],
    variable: '--font-caveat'
})

const jetbrainsMono = JetBrains_Mono({
    subsets: ['latin'],
    variable: '--font-mono'
})

export const metadata: Metadata = {
    title: 'Nandan Patel',
    description: 'Software engineer building fast systems, elegant UIs, and open-source tools.',
    manifest: '/site.webmanifest',
    icons: {
        apple: '/apple-touch-icon.png'
    }
}

export const viewport: Viewport = {
    themeColor: '#38bdf8'
}

// Netlify serves a path with a doubled slash ("//blog", which its Lighthouse
// plugin requests) as the page for "/blog" instead of redirecting, and Next's
// router then throws on the address, leaving a blank error page. This runs
// before the router starts and puts the single-slash address in the bar.
const collapseSlashes = `(function(){var p=location.pathname,c=p.replace(/\\/{2,}/g,'/');if(c!==p)history.replaceState(history.state,'',c+location.search+location.hash)})()`

export default function RootLayout({
    children
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html
            lang="en"
            suppressHydrationWarning
            className={cn(
                'h-full',
                'antialiased',
                caveat.variable,
                jetbrainsMono.variable,
                'font-mono'
            )}
        >
            <head>
                {/* Runs before first paint to apply stored theme — prevents FOUC. Advisory-only warning: this is intentionally server-only. */}
                <script dangerouslySetInnerHTML={{ __html: themeInitScript() }} />
                <script dangerouslySetInnerHTML={{ __html: collapseSlashes }} />
            </head>
            <body className="flex min-h-full flex-col">
                <Provider>
                    <Navbar />
                    <main className="flex flex-1 flex-col">{children}</main>
                    <Footer />
                </Provider>
                <ServiceWorker />
            </body>
        </html>
    )
}
