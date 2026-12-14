import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Clock } from 'lucide-react'
import { addMonths, format, getDaysInMonth, parseISO, startOfMonth } from 'date-fns'
import { cn } from '@/lib/utils'
import { EASE_OUT } from '@/lib/motion'
import { formatStudySeconds, type DaySeconds } from '@/lib/studyTime'
import { getLang, tr } from '@/lib/i18n'

interface StudyTimeCardProps {
  days: DaySeconds
  today: string
  isSignedIn: boolean
  onRequestSignIn: () => void
}

const MONTHS_SHOWN = 6

const sumMonth = (days: DaySeconds, month: string) =>
  Object.entries(days).reduce((sum, [day, seconds]) => (day.startsWith(month) ? sum + seconds : sum), 0)

function formatMonth(month: string, style: 'long' | 'short') {
  return new Intl.DateTimeFormat(getLang() === 'vi' ? 'vi-VN' : 'en-GB', { month: style, ...(style === 'long' && { year: 'numeric' }) }).format(
    parseISO(`${month}-01`)
  )
}

// Study time of this month, first on the Study page. Tap for every day of the month and the last six months.
export function StudyTimeCard({ days, today, isSignedIn, onRequestSignIn }: StudyTimeCardProps) {
  const [isOpen, setIsOpen] = useState(false)
  const thisMonth = today.slice(0, 7)
  const monthStart = startOfMonth(parseISO(today))
  const lastMonth = format(addMonths(monthStart, -1), 'yyyy-MM')
  const monthSeconds = sumMonth(days, thisMonth)
  const lastMonthSeconds = sumMonth(days, lastMonth)
  const todaySeconds = days[today] ?? 0
  const totalSeconds = Object.values(days).reduce((a, b) => a + b, 0)
  const studyDays = Object.entries(days).filter(([day, seconds]) => day.startsWith(thisMonth) && seconds >= 60).length
  const diff = monthSeconds - lastMonthSeconds

  const dayCount = getDaysInMonth(monthStart)
  const monthDays = Array.from({ length: dayCount }, (_, i) => `${thisMonth}-${String(i + 1).padStart(2, '0')}`)
  const dayMax = Math.max(...monthDays.map((d) => days[d] ?? 0), 1)
  const months = Array.from({ length: MONTHS_SHOWN }, (_, i) => format(addMonths(monthStart, -i), 'yyyy-MM'))
  const monthTotals = months.map((m) => ({ month: m, seconds: sumMonth(days, m) }))
  const monthMax = Math.max(...monthTotals.map((m) => m.seconds), 1)

  return (
    <section className="mb-5 rounded-2xl border border-border bg-foreground/[0.02]">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left hover:bg-foreground/[0.03] transition-colors"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
          <Clock className="h-4.5 w-4.5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            {tr('Study time')} · {formatMonth(thisMonth, 'long')}
          </span>
          <span className="flex flex-wrap items-baseline gap-x-2">
            <span className="font-display text-xl font-bold tabular-nums">{formatStudySeconds(monthSeconds)}</span>
            <span className="text-xs text-muted-foreground">
              {tr('Today {0}', formatStudySeconds(todaySeconds))}
              {lastMonthSeconds > 0 && (
                <span className={cn('ml-2', diff >= 0 ? 'text-emerald-500' : 'text-muted-foreground')}>
                  {diff >= 0 ? tr('+{0} vs last month', formatStudySeconds(diff)) : tr('−{0} vs last month', formatStudySeconds(-diff))}
                </span>
              )}
            </span>
          </span>
        </span>
        <span className="hidden h-8 shrink-0 items-end gap-[2px] sm:flex" aria-hidden>
          {monthDays.map((d) => (
            <span
              key={d}
              className={cn('w-[3px] rounded-full', d > today ? 'bg-foreground/[0.06]' : (days[d] ?? 0) > 0 ? 'bg-emerald-500' : 'bg-foreground/15')}
              style={{ height: `${Math.max(8, ((days[d] ?? 0) / dayMax) * 100)}%` }}
            />
          ))}
        </span>
        <ChevronDown className={cn('h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200', isOpen && 'rotate-180')} />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="overflow-hidden"
          >
            <div className="border-t border-border px-4 pb-4 pt-3">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">{tr('Every day this month')}</p>
              <div className="mt-2 flex h-20 items-end gap-[2px]">
                {monthDays.map((d, i) => {
                  const seconds = days[d] ?? 0
                  const label = `${i + 1}: ${formatStudySeconds(seconds)}`
                  return (
                    <span
                      key={d}
                      title={label}
                      aria-label={label}
                      className={cn(
                        'min-w-0 flex-1 rounded-t-sm',
                        d > today ? 'bg-foreground/[0.04]' : seconds > 0 ? 'bg-emerald-500' : 'bg-foreground/10',
                        d === today && 'ring-1 ring-foreground/60'
                      )}
                      style={{ height: `${Math.max(4, (seconds / dayMax) * 100)}%` }}
                    />
                  )
                })}
              </div>
              <div className="mt-1 flex justify-between text-[10px] tabular-nums text-muted-foreground">
                <span>1</span>
                <span>15</span>
                <span>{dayCount}</span>
              </div>

              <p className="mt-4 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">{tr('Last 6 months')}</p>
              <ul className="mt-2 flex flex-col gap-1.5">
                {monthTotals.map(({ month, seconds }) => (
                  <li key={month} className="flex items-center gap-3 text-xs">
                    <span className={cn('w-14 shrink-0', month === thisMonth ? 'font-semibold text-foreground' : 'text-muted-foreground')}>
                      {formatMonth(month, 'short')}
                    </span>
                    <span className="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-foreground/[0.06]">
                      <span className="block h-full rounded-full bg-emerald-500" style={{ width: `${(seconds / monthMax) * 100}%` }} />
                    </span>
                    <span className="w-16 shrink-0 text-right tabular-nums">{formatStudySeconds(seconds)}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-4 text-xs text-muted-foreground">
                {tr('{0} study days this month · All time {1}', studyDays, formatStudySeconds(totalSeconds))}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">{tr('Counted while this app is open and you are active. Idle time after 2 minutes is not counted.')}</p>
              {!isSignedIn && (
                <button type="button" onClick={onRequestSignIn} className="mt-3 text-xs font-semibold text-emerald-500 hover:underline">
                  {tr('Sign in to keep your study time on every device')}
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
