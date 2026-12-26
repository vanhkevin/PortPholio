import { motion } from 'framer-motion'
import { BookOpen, LayoutGrid, NotebookPen, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SPRING } from '@/lib/motion'
import { CourseList } from '@/components/roadmap/CourseList'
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
  activeCourse: string
  doneIds: Set<string>
  onChangeTab: (tab: RoadmapTab) => void
  onSelectCourse: (id: string) => void
}

export function DesktopSidebar({ tab, courses, activeCourse, doneIds, onChangeTab, onSelectCourse }: DesktopSidebarProps) {
  return (
    <nav className="flex max-h-[calc(100dvh-7rem)] flex-col gap-6 overflow-y-auto overflow-x-hidden overscroll-contain no-scrollbar" aria-label={tr('Roadmap')}>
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
          <h2 className="mb-1 px-3 text-xs font-medium text-muted-foreground">{tr('Your courses')}</h2>
          <CourseList courses={courses} activeId={activeCourse} doneIds={doneIds} onSelect={onSelectCourse} />
        </section>
      )}
    </nav>
  )
}
