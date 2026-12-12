import { cn } from '@/lib/utils'

// Stands between sections in place of a ruled line: a shell prompt clearing
// the screen before the next section prints.
export function SectionBreak({ className }: { className?: string }) {
    return (
        <div
            aria-hidden="true"
            className={cn(
                'text-ink-tertiary flex items-center justify-center gap-2 font-mono text-xs select-none',
                className
            )}
        >
            <span>~</span>
            <span className="text-accent-text">$</span>
            <span>clear</span>
        </div>
    )
}
