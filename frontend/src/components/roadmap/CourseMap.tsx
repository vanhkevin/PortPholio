import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronDown, ClipboardCheck } from 'lucide-react'
import { cn } from '@/lib/utils'
import { EASE_OUT } from '@/lib/motion'
import { getModuleTest, isModuleTestPassed } from '@/lib/moduleTests'
import { PHASES } from '@/data/roadmap/plan'
import { formatDayRange, isPlanTrack, getDayState, getModuleTitle, getTrackModules, type DayState, type StudyDay } from '@/data/roadmap/studyDays'
import { tr } from '@/lib/i18n'

function StateDot({ state, className }: { state: DayState; className?: string }) {
  return (
    <span
      className={cn(
        'h-1.5 w-1.5 shrink-0 rounded-full transition-colors',
        state === 'done' ? 'bg-emerald-500' : state === 'partial' ? 'bg-emerald-500/40' : 'bg-foreground/15',
        className
      )}
    />
  )
}

interface CourseMapProps {
  selectedDay: StudyDay
  currentDay: StudyDay
  doneIds: Set<string>
  // Mark the selected day (off while another tab is on screen).
  isSelectionShown: boolean
  onSelect: (day: number) => void
  // Progress keys, for the module tests.
  passed: Set<string>
  onOpenTest: (day: number) => void
}

// Every week (main plan) or module (private track) with its days, all open; each one folds on tap.
export function CourseMap({ selectedDay, currentDay, doneIds, isSelectionShown, onSelect, passed, onOpenTest }: CourseMapProps) {
  const track = selectedDay.track
  const modules = getTrackModules(track)
  const isMain = isPlanTrack(track)
  const [closedIds, setClosedIds] = useState<Set<string>>(() => new Set())
  const [lastWeekId, setLastWeekId] = useState(selectedDay.week.id)
  if (selectedDay.week.id !== lastWeekId) {
    setLastWeekId(selectedDay.week.id)
    if (closedIds.has(selectedDay.week.id)) {
      const next = new Set(closedIds)
      next.delete(selectedDay.week.id)
      setClosedIds(next)
    }
  }
  const selectedRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    // Only the map's own scroll box moves (scrollIntoView would scroll the page as well).
    const item = selectedRef.current
    const box = item?.closest<HTMLElement>('[data-course-map-scroll]')
    if (!item || !box) return
    const top = item.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop
    if (top < box.scrollTop || top + item.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = top - box.clientHeight / 3
  }, [selectedDay.number])

  const toggle = (id: string) =>
    setClosedIds((ids) => {
      const next = new Set(ids)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  return (
    <ol className="flex flex-col gap-1">
      {modules.map((module, index) => {
        const { week, days } = module
        const isOpen = !closedIds.has(week.id)
        const doneDays = days.filter((d) => getDayState(d, doneIds) === 'done').length
        const isComplete = doneDays === days.length
        const hasCurrent = days.some((d) => d.number === currentDay.number)
        const test = getModuleTest(track, week.id)
        const isTestPassed = test !== null && isModuleTestPassed(test, passed)
        const phase = isMain && week.phaseId !== modules[index - 1]?.week.phaseId ? PHASES.find((p) => p.id === week.phaseId) : undefined
        return (
          <li key={week.id}>
            {phase && (
              <p className={cn('px-3 pb-1 text-[10px] font-mono uppercase tracking-widest text-muted-foreground', index > 0 && 'mt-3 border-t border-border/60 pt-4')}>
                {phase.label ? tr(phase.label) : tr('Phase {0}', phase.number)} · {tr(phase.title)}
              </p>
            )}
            <button
              type="button"
              onClick={() => toggle(week.id)}
              aria-expanded={isOpen}
              className="group flex w-full items-center gap-2 rounded-xl px-3 pb-1 pt-2.5 text-left hover:bg-foreground/[0.05] transition-colors"
            >
              <span className="flex min-w-0 flex-1 items-baseline gap-2">
                <span className={cn('truncate text-sm font-semibold', hasCurrent && 'text-emerald-500')}>
                  {!isMain && tr('Module {0} · ', module.number)}
                  {tr(getModuleTitle(week.label))}
                  {hasCurrent && <span className="sr-only"> ({tr('You are here')})</span>}
                </span>
                {isMain && (
                  <span className="shrink-0 text-[11px] tabular-nums text-muted-foreground">
                    {formatDayRange(days[0].number, days[days.length - 1].number)}
                  </span>
                )}
              </span>
              <span
                className={cn(
                  'flex shrink-0 items-center gap-1 rounded-full px-1.5 py-0.5 font-mono text-[10px]',
                  isComplete ? 'bg-emerald-500/10 text-emerald-500' : 'text-muted-foreground'
                )}
              >
                {isComplete && <Check className="h-3 w-3" />}
                {doneDays}/{days.length}
              </span>
              <ChevronDown className={cn('h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200', !isOpen && '-rotate-90')} />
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
                  {week.goal && <p className="mx-3 mb-1.5 text-xs leading-relaxed text-muted-foreground line-clamp-2">{tr(week.goal)}</p>}
                  <ul className="flex flex-col gap-0.5 pb-2">
                    {days.map((day) => {
                      const isSelected = isSelectionShown && day.number === selectedDay.number
                      return (
                        <li key={day.number}>
                          <button
                            ref={isSelected ? selectedRef : undefined}
                            type="button"
                            onClick={() => onSelect(day.number)}
                            aria-current={isSelected ? 'step' : undefined}
                            className={cn(
                              'flex w-full items-start gap-3 rounded-xl px-3 py-2 text-left transition-colors',
                              isSelected ? 'bg-foreground/[0.08]' : 'hover:bg-foreground/[0.05]'
                            )}
                          >
                            <span
                              className={cn(
                                'w-12 shrink-0 pt-px text-[11px] font-semibold uppercase tabular-nums',
                                day.number === currentDay.number ? 'text-emerald-500' : 'text-muted-foreground'
                              )}
                            >
                              {tr('Day')}{' '}{day.number}
                            </span>
                            <span className="min-w-0 flex-1 text-sm leading-snug line-clamp-2">{tr(day.title)}</span>
                            <StateDot state={getDayState(day, doneIds)} className="mt-1.5" />
                          </button>
                        </li>
                      )
                    })}
                    {test && (
                      <li>
                        <button
                          type="button"
                          onClick={() => onOpenTest(test.day)}
                          className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm hover:bg-foreground/[0.05] transition-colors"
                        >
                          <span className="flex w-12 shrink-0">
                            <ClipboardCheck className={cn('h-4 w-4', isTestPassed ? 'text-emerald-500' : 'text-violet-500')} />
                          </span>
                          <span className="min-w-0 flex-1 font-medium">{tr('Module test')}</span>
                          {isTestPassed && <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" aria-label={tr('Passed')} />}
                        </button>
                      </li>
                    )}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ol>
  )
}
