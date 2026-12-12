import Link from 'next/link'
import { MDXRemote } from 'next-mdx-remote/rsc'
import rehypePrettyCode from 'rehype-pretty-code'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import { ArrowLeft } from 'lucide-react'
import { Badge, Button } from '@kujoforall/paper-ui'
import { BodyText, MonoText } from '@/components/typography'
import { formatDate } from '@/lib/utils'
import { mdxComponents } from './mdx-components'
import type { BlogMeta } from '@/lib/blog'

interface BlogPostProps {
    source: string
    meta: BlogMeta
}

export function BlogPost({ source, meta }: BlogPostProps) {
    return (
        <div className="mx-auto w-full max-w-2xl">
            <Button asChild variant="ghost" size="sm" className="text-ink-secondary mb-8 -ml-2 w-fit">
                <Link href="/blog">
                    <ArrowLeft className="size-4" />
                    All posts
                </Link>
            </Button>

            <header className="mb-8 flex flex-col gap-3">
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                    {meta.title}
                </h1>
                <div className="flex flex-wrap items-center gap-2">
                    <MonoText className="text-sm">{formatDate(meta.date)}</MonoText>
                    {meta.tags?.map(tag => (
                        <Badge key={tag} color="gray" size="sm">
                            {tag}
                        </Badge>
                    ))}
                </div>
                {meta.summary && <BodyText className="text-base">{meta.summary}</BodyText>}
            </header>

            <hr className="border-hairline mb-8" />

            <article className="prose prose-neutral dark:prose-invert prose-headings:font-mono prose-a:no-underline prose-pre:my-0 prose-pre:p-0 prose-pre:bg-transparent prose-pre:border-0 prose-pre:rounded-none prose-code:before:content-none prose-code:after:content-none prose-code:font-mono prose-img:rounded-xl prose-img:my-0 [&_.not-prose]:not-prose max-w-none">
                <MDXRemote
                    source={source}
                    components={mdxComponents}
                    options={{
                        mdxOptions: {
                            remarkPlugins: [remarkGfm],
                            rehypePlugins: [
                                rehypeSlug,
                                [
                                    rehypePrettyCode,
                                    {
                                        theme: {
                                            dark: 'github-dark',
                                            light: 'github-light'
                                        },
                                        keepBackground: false
                                    }
                                ]
                            ]
                        }
                    }}
                />
            </article>
        </div>
    )
}
