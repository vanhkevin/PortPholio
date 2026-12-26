import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Flame } from 'lucide-react'
import { addMonths, format, getDaysInMonth, parseISO, startOfMonth } from 'date-fns'
import { cn } from '@/lib/utils'
import { EASE_OUT } from '@/lib/motion'
import { formatStudySeconds, type DaySeconds } from '@/lib/studyTime'
import { getLang, tr } from '@/lib/i18n'

interface StudyTimeCardProps {
  days: DaySeconds
  today: string
  dueCards: number
  streak: number
  isSignedIn: boolean
  onReviewCards: () => void
  onRequestSignIn: () => void
}

const MONTHS_SHOWN = 6
const cellClass = 'min-w-0 px-3 py-2 text-left transition-colors hover:bg-foreground/[0.03] sm:px-6'
const valueClass = 'block text-2xl font-bold leading-tight tracking-tight tabular-nums sm:text-3xl'
const labelClass = 'mt-0.5 block text-[13px] leading-snug text-muted-foreground sm:text-sm'

const sumMonth = (days: DaySeconds, month: string) =>
  Object.entries(days).reduce((sum, [day, seconds]) => (day.startsWith(month) ? sum + seconds : sum), 0)

function formatMonth(month: string, style: 'long' | 'short') {
  return new Intl.DateTimeFormat(getLang() === 'vi' ? 'vi-VN' : 'en-GB', { month: style, ...(style === 'long' && { year: 'numeric' }) }).format(
    parseISO(`${month}-01`)
  )
}

// Cards due, time studied today and the streak. Tap the time for every day of the month and the last six months.
export function StudyTimeCard({ days, today, dueCards, streak, isSignedIn, onReviewCards, onRequestSignIn }: StudyTimeCardProps) {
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
    <section aria-label={tr('Your numbers')} className="mt-6 border-t border-border">
      <div className="grid grid-cols-3 divide-x divide-border py-3">
        <button type="button" onClick={onReviewCards} disabled={dueCards === 0} className={cn(cellClass, 'pl-0 sm:pl-0 disabled:hover:bg-transparent')}>
          <span className={valueClass}>{dueCards}</span>
          <span className={labelClass}>{dueCards === 1 ? tr('card to review') : tr('cards to review')}</span>
        </button>
        <button type="button" onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen} className={cellClass}>
          <span className={valueClass}>{formatStudySeconds(todaySeconds)}</span>
          <span className={cn(labelClass, 'flex items-center gap-1')}>
            {tr('studied today')} <ChevronDown className={cn('h-4 w-4 shrink-0 transition-transform duration-200', isOpen && 'rotate-180')} />
          </span>
        </button>
        <p className={cn(cellClass, 'hover:bg-transparent')}>
          <span className={cn(valueClass, 'flex items-center gap-1.5')}>
            {streak} {streak > 0 && <Flame className="h-5 w-5 text-orange-500" aria-hidden />}
          </span>
          <span className={labelClass}>{tr('streak')}</span>
        </p>
      </div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="overflow-hidden"
          >
            <div className="mb-2 rounded-2xl border border-border bg-foreground/[0.02] px-4 pb-4 pt-3">
              <p className="mb-3 text-sm">
                <span className="font-semibold">{formatMonth(thisMonth, 'long')}: {formatStudySeconds(monthSeconds)}</span>
                {lastMonthSeconds > 0 && (
                  <span className={cn('ml-2', diff >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-muted-foreground')}>
                    {diff >= 0 ? tr('+{0} vs last month', formatStudySeconds(diff)) : tr('−{0} vs last month', formatStudySeconds(-diff))}
                  </span>
                )}
              </p>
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
