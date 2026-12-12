import { SubLabel } from '@/components/typography'
import { LANGUAGE_COLORS } from './language-colors'
import type { GitHubStats } from '@/lib/api'

const FALLBACK_COLOR = '#8b949e'

// One bar split by language, with its legend. Shares are of bytes of code where
// the API sends them, and of repositories (by main language) where it does not.
export function LanguageMix({ languages: all }: { languages: GitHubStats['languages'] }) {
    const byCode = all.some(language => (language.bytes ?? 0) > 0)
    const languages = all
        .map(language => ({ name: language.name, count: byCode ? (language.bytes ?? 0) : language.count }))
        .filter(language => language.count > 0)
    const total = languages.reduce((sum, language) => sum + language.count, 0)
    if (total === 0) return null

    const share = (count: number) => {
        const percent = (count / total) * 100
        return percent < 1 ? '<1' : String(Math.round(percent))
    }

    return (
        <div className="flex flex-col gap-3">
            <SubLabel>{byCode ? 'languages, by code written' : 'languages, by repository'}</SubLabel>
            <div className="bg-surface-sunken flex h-2 gap-0.5 overflow-hidden rounded-full" aria-hidden="true">
                {languages.map(language => (
                    <span
                        key={language.name}
                        className="h-full origin-left animate-[bar-in_0.7s_cubic-bezier(0.22,1,0.36,1)_both] first:rounded-l-full last:rounded-r-full motion-reduce:animate-none"
                        style={{
                            width: `${(language.count / total) * 100}%`,
                            backgroundColor: LANGUAGE_COLORS[language.name] ?? FALLBACK_COLOR
                        }}
                    />
                ))}
            </div>
            <ul className="text-caption flex flex-wrap gap-x-5 gap-y-1.5 font-mono">
                {languages.map(language => (
                    <li key={language.name} className="flex items-center gap-2">
                        <span
                            aria-hidden="true"
                            className="size-2 rounded-full"
                            style={{ backgroundColor: LANGUAGE_COLORS[language.name] ?? FALLBACK_COLOR }}
                        />
                        <span>{language.name}</span>
                        <span className="text-ink-tertiary tabular-nums">
                            {share(language.count)}%
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    )
}
