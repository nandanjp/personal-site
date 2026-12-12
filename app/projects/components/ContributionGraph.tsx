import type { Contributions } from '@/lib/api'

const CELL = 11
const GAP = 3
const STRIDE = CELL + GAP
const LABEL_H = 16
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

// GitHub's own five shades, none to most, in the site's accent.
const LEVEL_CLASS = ['fill-ink/8', 'fill-accent/30', 'fill-accent/55', 'fill-accent/80', 'fill-accent']

// Dates are plain YYYY-MM-DD and are read as UTC so a viewer's time zone cannot
// shift a day into the next row.
const utc = (date: string) => new Date(`${date}T00:00:00Z`)

const dayFormat = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

// Days arrive oldest first. A new column starts each Sunday, as on GitHub, so
// the first and last columns can be short.
function toWeeks(days: Contributions['days']) {
    const weeks: Contributions['days'][] = []
    for (const day of days) {
        if (weeks.length === 0 || utc(day.date).getUTCDay() === 0) weeks.push([])
        weeks[weeks.length - 1].push(day)
    }
    return weeks
}

// The real contribution calendar: one square per day for the last year.
export function ContributionGraph({ contributions }: { contributions: Contributions }) {
    const weeks = toWeeks(contributions.days)
    const width = weeks.length * STRIDE - GAP
    const height = LABEL_H + 7 * STRIDE - GAP

    // A month is labelled over the first column that begins in it.
    const monthLabels = weeks.flatMap((week, column) => {
        const month = utc(week[0].date).getUTCMonth()
        const previous = column > 0 ? utc(weeks[column - 1][0].date).getUTCMonth() : -1
        return month !== previous ? [{ column, label: MONTHS[month] }] : []
    })

    return (
        // Scrolls sideways on a narrow screen rather than shrinking the squares to
        // dots, and starts at the right, where the recent weeks are.
        <div
            className="overflow-x-auto"
            ref={scroller => {
                if (scroller) scroller.scrollLeft = scroller.scrollWidth
            }}
        >
            <svg
                viewBox={`0 0 ${width} ${height}`}
                className="w-full min-w-[640px]"
                role="img"
                aria-label={`${contributions.total} contributions in the last year`}
            >
                {monthLabels.map(({ column, label }) => (
                    <text key={column} x={column * STRIDE} y={10} className="fill-ink-tertiary font-mono text-[9px]">
                        {label}
                    </text>
                ))}
                {weeks.map((week, column) => (
                    <g
                        key={week[0].date}
                        // Columns sweep in from the oldest week to the newest.
                        style={{ animationDelay: `${column * 12}ms` }}
                        className="animate-[fade-in_0.4s_ease-out_both] motion-reduce:animate-none"
                    >
                        {week.map(day => (
                            <rect
                                key={day.date}
                                x={column * STRIDE}
                                y={LABEL_H + utc(day.date).getUTCDay() * STRIDE}
                                width={CELL}
                                height={CELL}
                                rx={2.5}
                                className={LEVEL_CLASS[day.level] ?? LEVEL_CLASS[0]}
                            >
                                <title>
                                    {`${day.count} ${day.count === 1 ? 'contribution' : 'contributions'} on ${dayFormat.format(utc(day.date))}`}
                                </title>
                            </rect>
                        ))}
                    </g>
                ))}
            </svg>
        </div>
    )
}
