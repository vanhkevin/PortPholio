import { cn } from '@/lib/utils'
import { getCurrentDay, getTrackPercent } from '@/data/roadmap/studyDays'
import type { Course } from '@/data/courses'
import { tr } from '@/lib/i18n'

const RING_LENGTH = 2 * Math.PI * 11

interface CourseListProps {
  courses: Course[]
  activeId: string
  doneIds: Set<string>
  onSelect: (id: string) => void
}

// The courses with a progress ring in each course's colour.
export function CourseList({ courses, activeId, doneIds, onSelect }: CourseListProps) {
  return (
    <ul className="flex flex-col gap-0.5">
      {courses.map((course) => {
        const isActive = course.id === activeId
        const percent = getTrackPercent(course.id, doneIds)
        const hasStarted = course.days.some((d) => d.tasks.some((t) => doneIds.has(t.id)))
        const status =
          percent === 100 ? tr('Course complete') : hasStarted ? tr('Day {0} of {1}', getCurrentDay(doneIds, course.days).number, course.days.length) : tr('Not started')
        return (
          <li key={course.id}>
            <button
              type="button"
              data-course={course.id}
              onClick={() => onSelect(course.id)}
              aria-current={isActive ? 'true' : undefined}
              className={cn('flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition-colors', isActive ? 'bg-foreground/[0.08]' : 'hover:bg-foreground/[0.05]')}
            >
              <svg viewBox="0 0 28 28" aria-hidden className="h-7 w-7 shrink-0 -rotate-90 fill-none stroke-[3.5]">
                <circle cx="14" cy="14" r="11" className="stroke-foreground/12" />
                {percent > 0 && <circle cx="14" cy="14" r="11" className="stroke-[var(--course)]" strokeDasharray={`${(percent / 100) * RING_LENGTH} ${RING_LENGTH}`} />}
              </svg>
              <span className="min-w-0 flex-1">
                <span className={cn('block truncate text-sm', isActive ? 'font-semibold' : 'font-medium')}>{tr(course.title)}</span>
                <span className="block truncate text-xs tabular-nums text-muted-foreground">{status}</span>
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
