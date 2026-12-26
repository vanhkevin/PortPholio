import { useLayoutEffect, useRef } from 'react'
import { Check, ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { CourseMapSheet } from '@/components/roadmap/CourseMapSheet'
import { getDayState, getTrackDays, type StudyDay } from '@/data/roadmap/studyDays'
import { tr } from '@/lib/i18n'

const GAP = 132
const EDGE = 66
const HEIGHT = 172
const LINE = 'fill-none stroke-[5] [stroke-linecap:round]'

const getX = (index: number) => EDGE + index * GAP
const getY = (index: number) => 58 + Math.sin(index * 1.05) * 16

function getPath(count: number): string {
  let path = `M${getX(0)} ${getY(0)}`
  for (let i = 1; i < count; i++) {
    const middle = (getX(i - 1) + getX(i)) / 2
    path += ` C${middle} ${getY(i - 1)} ${middle} ${getY(i)} ${getX(i)} ${getY(i)}`
  }
  return path
}

interface DayPathProps {
  day: StudyDay
  currentDay: StudyDay
  doneIds: Set<string>
  passed: Set<string>
  // Shown after the number of days done, e.g. the NeetCode count.
  extra?: string
  isDesktop: boolean
  onSelect: (day: number) => void
  onOpenTest: (day: number) => void
}

// Every day of the course as a stop on one road; the road is filled up to the current day.
export function DayPath({ day, currentDay, doneIds, passed, extra, isDesktop, onSelect, onOpenTest }: DayPathProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const days = getTrackDays(day.track)
  const doneCount = days.filter((d) => getDayState(d, doneIds) === 'done').length

  // Instant: the page has smooth scrolling, and a long course would slide past dozens of days.
  useLayoutEffect(() => {
    const road = scrollRef.current
    road?.scrollTo({ left: getX(day.number - 1) - road.clientWidth / 2, behavior: 'instant' })
  }, [day.track, day.number])

  const scrollByPage = (direction: number) => {
    const road = scrollRef.current
    road?.scrollBy({ left: direction * (road.clientWidth - GAP), behavior: 'smooth' })
  }
  const arrow = 'flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground transition-colors'

  return (
    <section aria-label={tr('Your path')} className="mt-7">
      <div className="flex flex-wrap items-center gap-x-3">
        <h2 className="text-xl font-bold tracking-tight">{tr('Your path')}</h2>
        <p className="order-last basis-full text-sm text-muted-foreground sm:order-none sm:basis-auto">
          {tr('{0} of {1} days done', doneCount, days.length)}
          {extra && ` · ${extra}`}
        </p>
        <div className="-mr-3 ml-auto flex items-center">
          <CourseMapSheet day={day} currentDay={currentDay} doneIds={doneIds} onSelect={onSelect} passed={passed} onOpenTest={onOpenTest} />
          {isDesktop && (
            <>
              <button type="button" onClick={() => scrollByPage(-1)} aria-label={tr('Earlier days')} className={arrow}>
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => scrollByPage(1)} aria-label={tr('Later days')} className={arrow}>
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>
      </div>

      <div ref={scrollRef} className="-mx-4 overflow-x-auto overflow-y-hidden px-4 no-scrollbar lg:mx-0 lg:px-0">
        <ol className="relative" style={{ width: getX(days.length - 1) + EDGE, height: HEIGHT }}>
          <svg aria-hidden className="absolute inset-0 h-full w-full">
            <path d={getPath(days.length)} className={cn(LINE, 'stroke-border')} />
            {currentDay.number > 1 && <path d={getPath(currentDay.number)} className={cn(LINE, 'stroke-[var(--course)]')} />}
          </svg>
          {days.map((d, i) => {
            const state = getDayState(d, doneIds)
            const isCurrent = d.number === currentDay.number && state !== 'done'
            const isSelected = d.number === day.number
            const status = state === 'done' ? tr('Done') : isCurrent ? tr('Today') : null
            return (
              <li key={d.number} className="absolute w-[124px] -translate-x-1/2" style={{ left: getX(i), top: getY(i) - 28 }}>
                <button
                  type="button"
                  onClick={() => onSelect(d.number)}
                  aria-current={isSelected ? 'true' : undefined}
                  aria-label={`${tr('Day {0}', d.number)}: ${d.title}${status ? `, ${status}` : ''}`}
                  className="group flex w-full flex-col items-center gap-2 rounded-xl text-center -outline-offset-2"
                >
                  <span className="flex h-14 w-14 items-center justify-center">
                    <span
                      className={cn(
                        'flex items-center justify-center font-semibold tabular-nums transition-transform group-hover:scale-105',
                        d.tasks.some((t) => t.isWeekTest) ? 'rounded-[13px]' : 'rounded-full',
                        isCurrent
                          ? 'course-glow h-[52px] w-[52px] border-[3px] border-[var(--course)] bg-background text-lg text-[var(--course)]'
                          : state === 'done'
                            ? 'h-11 w-11 bg-[var(--course)] text-[var(--on-course)]'
                            : state === 'partial'
                              ? 'h-11 w-11 border-2 border-[var(--course)] bg-background text-[15px] text-muted-foreground'
                              : 'h-11 w-11 border-2 border-border bg-background text-[15px] text-muted-foreground',
                        isSelected && !isCurrent && 'outline-2 outline-offset-[3px] outline-[var(--course)]'
                      )}
                    >
                      {state === 'done' ? <Check className="h-5 w-5" strokeWidth={3} /> : d.number}
                    </span>
                  </span>
                  <span className={cn('line-clamp-3 px-1 text-[13px] leading-[1.3]', isSelected || isCurrent ? 'font-semibold text-foreground' : 'text-muted-foreground group-hover:text-foreground')}>
                    {d.title}
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
