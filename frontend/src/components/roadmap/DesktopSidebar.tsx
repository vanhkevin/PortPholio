import { motion } from 'framer-motion'
import { BookOpen, LayoutGrid, NotebookPen, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SPRING } from '@/lib/motion'
import { getTrackPercent, type StudyDay } from '@/data/roadmap/studyDays'
import { CourseMap } from '@/components/roadmap/CourseMap'
import type { Course } from '@/data/courses'
import type { RoadmapTab } from '@/components/roadmap/BottomTabBar'
import { tr } from '@/lib/i18n'

const NAV: Array<{ id: RoadmapTab; label: string; icon: LucideIcon }> = [
  { id: 'today', label: 'Study', icon: BookOpen },
  { id: 'courses', label: 'Courses', icon: LayoutGrid },
  { id: 'notes', label: 'Notes', icon: NotebookPen },
]

interface DesktopSidebarProps {
  tab: RoadmapTab
  courses: Course[]
  selectedDay: StudyDay
  currentDay: StudyDay
  doneIds: Set<string>
  onChangeTab: (tab: RoadmapTab) => void
  onOpenDay: (day: number) => void
  onSelectCourse: (id: string) => void
  passed: Set<string>
  onOpenTest: (day: number) => void
}

export function DesktopSidebar({ tab, courses, selectedDay, currentDay, doneIds, onChangeTab, onOpenDay, onSelectCourse, passed, onOpenTest }: DesktopSidebarProps) {
  return (
    <nav className="flex max-h-[calc(100dvh-9rem)] flex-col gap-6 overflow-y-auto overflow-x-hidden overscroll-contain no-scrollbar" aria-label={tr('Roadmap')}>
      <ul className="flex flex-col gap-1">
        {NAV.map(({ id, label, icon: Icon }) => (
          <li key={id}>
            <button
              type="button"
              onClick={() => onChangeTab(id)}
              aria-current={tab === id ? 'page' : undefined}
              className={cn(
                'relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors',
                tab === id ? 'text-background' : 'text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground'
              )}
            >
              {tab === id && <motion.span layoutId="sidebar-nav" transition={SPRING} className="absolute inset-0 rounded-xl bg-foreground" />}
              <Icon className="relative h-4 w-4" />
              <span className="relative">{tr(label)}</span>
            </button>
          </li>
        ))}
      </ul>

      {courses.length > 1 && (
        <section>
          <p className="mb-1 px-3 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">{tr('Courses')}</p>
          <ul className="flex flex-col gap-0.5">
            {courses.map((course) => {
              const isActive = course.id === selectedDay.track
              return (
                <li key={course.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCourse(course.id)}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm transition-colors',
                      isActive ? 'bg-foreground/[0.08] font-semibold' : 'text-muted-foreground hover:bg-foreground/[0.05] hover:text-foreground'
                    )}
                  >
                    <course.icon className={cn('h-4 w-4 shrink-0', isActive && 'text-emerald-600 dark:text-emerald-400')} />
                    <span className="min-w-0 flex-1 truncate">{tr(course.title)}</span>
                    <span className="shrink-0 font-mono text-[11px] tabular-nums text-muted-foreground">{`${getTrackPercent(course.id, doneIds)}%`}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </section>
      )}

      {/* With many courses the list above pushed the map down to a sliver; it keeps a usable height
          and the whole sidebar scrolls on short screens instead. */}
      <section className="flex max-h-[min(28rem,70dvh)] shrink-0 flex-col">
        <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">{tr('Course map')}</p>
        <div data-course-map-scroll className="-mx-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain px-1 no-scrollbar">
          <CourseMap key={selectedDay.track} selectedDay={selectedDay} currentDay={currentDay} doneIds={doneIds} isSelectionShown={tab === 'today'} onSelect={onOpenDay} passed={passed} onOpenTest={onOpenTest} />
        </div>
      </section>
    </nav>
  )
}
