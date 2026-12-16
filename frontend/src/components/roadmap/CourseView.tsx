import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CalendarClock, Check, ChevronDown, ChevronRight, Circle, CircleCheck, CircleDot, ClipboardCheck, Clock, History } from 'lucide-react'
import { COURSE, MOCK_TEST_DAYS, SCHEDULED_LESSONS, type CourseItem } from '@/data/course'
import { LESSON_TESTS, isLessonTestPassed } from '@/data/lessons'
import { EASE_OUT } from '@/lib/motion'
import { getDayMockTest, isMockPassed } from '@/lib/testGate'
import { cn } from '@/lib/utils'
import { formatPlanDay, getPlanDay, getStudyDayByDate, type StudyDay } from '@/data/roadmap/studyDays'
import type { RoadmapTask } from '@/data/roadmap/types'
import { tr } from '@/lib/i18n'

interface CourseViewProps {
  currentDay: StudyDay
  // "lessonId:itemId" keys of passed exercises and test parts.
  passed: Set<string>
  savedCode: Map<string, string>
  onOpenLesson: (lessonId: string) => void
  onOpenDay: (day: StudyDay) => void
}

type Status = 'done' | 'started' | 'new' | 'planned'

// Course items and mock tests carry the calendar date of the plan; show the course day it became.
const dayOf = (date: string) => getStudyDayByDate(date).number
const isLessonOf = (lessonId: string) => (task: RoadmapTask) => task.lessonId === lessonId
const isTest = (task: RoadmapTask) => Boolean(task.isWeekTest)
const labelOf = (date: string, pick?: (task: RoadmapTask) => boolean) => formatPlanDay(getStudyDayByDate(date), pick)
const courseDayOf = (date: string, pick?: (task: RoadmapTask) => boolean) => getPlanDay(getStudyDayByDate(date), pick)

function hasKeyFor(prefix: string, passed: Set<string>, savedCode: Map<string, string>): boolean {
  for (const key of passed) if (key.startsWith(prefix)) return true
  for (const key of savedCode.keys()) if (key.startsWith(prefix)) return true
  return false
}

// Done = the lesson's test is passed; started = an exercise, a test part or saved code exists.
function getLessonStatus(lessonId: string, passed: Set<string>, savedCode: Map<string, string>): Status {
  if (LESSON_TESTS[lessonId] && isLessonTestPassed(lessonId, passed)) return 'done'
  return hasKeyFor(`${lessonId}:`, passed, savedCode) ? 'started' : 'new'
}

function getStatus(item: CourseItem, passed: Set<string>, savedCode: Map<string, string>): Status {
  return item.lesson ? getLessonStatus(item.lesson.id, passed, savedCode) : 'planned'
}

// Open branches survive leaving the page (opening a lesson and coming back) until the app reloads.
let savedOpenIds: Set<string> | null = null

// The course and module that hold a lesson: the only branches open on a first visit.
function getBranchIdsOf(lessonId: string | undefined): Set<string> {
  for (const track of COURSE) {
    const index = track.modules.findIndex((m) => m.items.some((i) => i.lesson?.id === lessonId))
    if (index >= 0) return new Set([track.id, `${track.id}/${index}`])
  }
  return new Set()
}

const ROW_CLASS = 'group flex w-full items-center gap-3 rounded-lg px-2 py-2.5 text-left hover:bg-foreground/[0.04] transition-colors'

interface TreeBranchProps {
  id: string
  title: string
  subtitle?: string
  // [done, total] lessons below this branch.
  count?: [number, number]
  isOpen: boolean
  onToggle: (id: string) => void
  level: 'track' | 'module'
  children: ReactNode
}

function TreeBranch({ id, title, subtitle, count, isOpen, onToggle, level, children }: TreeBranchProps) {
  const isTrack = level === 'track'
  const isComplete = count !== undefined && count[1] > 0 && count[0] === count[1]
  const panelId = `course-branch-${id.replace('/', '-')}`
  return (
    <li className={cn(isTrack && 'rounded-2xl border border-border')}>
      <button
        type="button"
        onClick={() => onToggle(id)}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className={cn(
          'group flex w-full gap-3 text-left transition-colors hover:bg-foreground/[0.04]',
          isTrack ? 'items-start rounded-2xl px-4 py-3.5' : 'items-center rounded-lg px-2 py-2'
        )}
      >
        <ChevronDown className={cn('h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200', isTrack && 'mt-1', !isOpen && '-rotate-90')} />
        <span className="min-w-0 flex-1">
          <span
            className={cn(
              'block leading-snug',
              isTrack ? 'font-display text-lg font-bold uppercase tracking-tight' : 'text-[11px] font-semibold uppercase tracking-widest text-muted-foreground'
            )}
          >
            {title}
          </span>
          {subtitle && <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground line-clamp-2">{subtitle}</span>}
        </span>
        {count && (
          <span
            className={cn(
              'flex shrink-0 items-center gap-1 rounded-full px-1.5 py-0.5 font-mono text-[10px]',
              isTrack && 'mt-1',
              isComplete ? 'bg-emerald-500/10 text-emerald-500' : 'text-muted-foreground'
            )}
          >
            {isComplete && <Check className="h-3 w-3" />}
            {count[0]}/{count[1]}
          </span>
        )}
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="overflow-hidden"
          >
            <ul className={cn('ml-[1.375rem] border-l border-border/70 pl-2', isTrack ? 'mb-3 mr-3' : 'mb-1')}>{children}</ul>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}

const STATUS_ICON = {
  done: <CircleCheck className="h-5 w-5 text-emerald-500" />,
  started: <CircleDot className="h-5 w-5 text-violet-500" />,
  new: <Circle className="h-5 w-5 text-muted-foreground/60" />,
  planned: <CalendarClock className="h-5 w-5 text-muted-foreground/50" />,
} satisfies Record<Status, ReactNode>

export function CourseView({ currentDay, passed, savedCode, onOpenLesson, onOpenDay }: CourseViewProps) {
  const lessonStatus = (lessonId: string) => getLessonStatus(lessonId, passed, savedCode)
  const notDone = SCHEDULED_LESSONS.filter((s) => lessonStatus(s.lesson.id) !== 'done')
  const next = notDone.find((s) => lessonStatus(s.lesson.id) === 'started') ?? notDone[0]
  const behind = notDone.filter((s) => s.date && dayOf(s.date) < currentDay.number)
  const doneCount = SCHEDULED_LESSONS.length - notDone.length
  const mockPassed = new Set(
    MOCK_TEST_DAYS.filter((m) => {
      const day = getDayMockTest(m.date)
      return day ? isMockPassed(day, passed) : false
    }).map((m) => m.date)
  )
  const mockDone = mockPassed.size
  const [openIds, setOpenIds] = useState<Set<string>>(() => savedOpenIds ?? getBranchIdsOf(next?.lesson.id))

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const nextIds = new Set(prev)
      if (nextIds.has(id)) nextIds.delete(id)
      else nextIds.add(id)
      savedOpenIds = nextIds
      return nextIds
    })
  }

  return (
    <div>
      <section className="rounded-2xl border border-border p-4">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">{tr('Your course')}</p>
        <p className="mt-1 text-sm text-muted-foreground">
          {tr('{0} of {1} written lessons passed. Learn in any order, go ahead of the plan, or open a finished lesson again — its test is at the end of every lesson and can be retaken any time.', doneCount, SCHEDULED_LESSONS.length)}
        </p>
        {next && (
          <button
            type="button"
            onClick={() => onOpenLesson(next.lesson.id)}
            className="group mt-4 flex w-full items-center gap-3 rounded-2xl bg-foreground px-4 py-3.5 text-left text-background hover:bg-foreground/85 transition-colors"
          >
            <span className="min-w-0 flex-1">
              <span className="block text-[11px] font-semibold uppercase tracking-widest opacity-70">
                {lessonStatus(next.lesson.id) === 'started' ? tr('Continue') : tr('Next lesson')}
                {next.date && ` · ${labelOf(next.date, isLessonOf(next.lesson.id))}`}
              </span>
              <span className="mt-0.5 block font-semibold leading-snug">{tr(next.lesson.title)}</span>
            </span>
            <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5" />
          </button>
        )}
        {behind.length > 0 && (
          <div className="mt-3 rounded-xl border border-amber-500/30 bg-amber-500/[0.06] px-3.5 py-3">
            <p className="flex items-center gap-1.5 text-sm font-semibold">
              <History className="h-4 w-4 text-amber-500" /> {behind.length > 1 ? tr('Catch up · {0} lessons behind the plan, not passed yet', behind.length) : tr('Catch up · {0} lesson behind the plan, not passed yet', 1)}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">{tr('No penalty — do them when you can.')}</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {behind.slice(0, 6).map((s) => (
                <li key={s.lesson.id}>
                  <button
                    type="button"
                    onClick={() => onOpenLesson(s.lesson.id)}
                    className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium hover:border-foreground/40 transition-colors"
                  >
                    {tr(s.lesson.title)}
                  </button>
                </li>
              ))}
              {behind.length > 6 && <li className="self-center text-xs text-muted-foreground">{tr('+{0} more below', behind.length - 6)}</li>}
            </ul>
          </div>
        )}
      </section>

      <ul className="mt-6 flex flex-col gap-2">
        {COURSE.map((track) => {
          const lessons = track.modules.flatMap((m) => m.items).filter((i) => i.lesson)
          const done = lessons.filter((i) => getStatus(i, passed, savedCode) === 'done').length
          return (
            <TreeBranch
              key={track.id}
              id={track.id}
              title={tr(track.title)}
              subtitle={tr(track.about)}
              count={lessons.length > 0 ? [done, lessons.length] : undefined}
              isOpen={openIds.has(track.id)}
              onToggle={toggle}
              level="track"
            >
              {track.modules.map((module, index) => {
                const id = `${track.id}/${index}`
                const moduleLessons = module.items.filter((i) => i.lesson)
                const moduleDone = moduleLessons.filter((i) => getStatus(i, passed, savedCode) === 'done').length
                return (
                  <TreeBranch
                    key={id}
                    id={id}
                    title={tr(module.title)}
                    count={moduleLessons.length > 0 ? [moduleDone, moduleLessons.length] : undefined}
                    isOpen={openIds.has(id)}
                    onToggle={toggle}
                    level="module"
                  >
                    {module.items.map((item) => (
                      <CourseRow key={item.key} item={item} status={getStatus(item, passed, savedCode)} onOpenLesson={onOpenLesson} onOpenDay={onOpenDay} />
                    ))}
                  </TreeBranch>
                )
              })}
            </TreeBranch>
          )
        })}
        <TreeBranch
          id="mock"
          title={tr('Mock interviews')}
          subtitle={tr('A short one every week, a longer timed one at the end of each month. Open its day to take it — early or late is fine.')}
          count={[mockDone, MOCK_TEST_DAYS.length]}
          isOpen={openIds.has('mock')}
          onToggle={toggle}
          level="track"
        >
          {MOCK_TEST_DAYS.map((m) => {
            const isDone = mockPassed.has(m.date)
            return (
              <li key={m.date}>
                <button type="button" onClick={() => onOpenDay(courseDayOf(m.date, isTest))} className={ROW_CLASS}>
                  {isDone ? <CircleCheck className="h-5 w-5 shrink-0 text-emerald-500" /> : <ClipboardCheck className={cn('h-5 w-5 shrink-0', m.kind === 'month' ? 'text-violet-500' : 'text-muted-foreground/70')} />}
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px] font-semibold leading-snug">{tr(m.title)}</span>
                    <span className="block text-xs text-muted-foreground">
                      {labelOf(m.date, isTest)} · {tr('{0} min', m.minutes)}{m.kind === 'month' ? tr(' · month test') : ''}
                    </span>
                  </span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                </button>
              </li>
            )
          })}
        </TreeBranch>
      </ul>
    </div>
  )
}

interface CourseRowProps {
  item: CourseItem
  status: Status
  onOpenLesson: (lessonId: string) => void
  onOpenDay: (day: StudyDay) => void
}

function CourseRow({ item, status, onOpenLesson, onOpenDay }: CourseRowProps) {
  const lesson = item.lesson
  const detail = lesson
    ? [item.date && labelOf(item.date, isLessonOf(lesson.id)), tr('{0} min', lesson.minutes), status === 'done' ? tr('test passed') : status === 'started' ? tr('in progress') : null]
    : [item.date ? tr('Coming · {0}', labelOf(item.date)) : tr('Coming later'), item.category && tr('problems in the plan')]
  const content = (
    <>
      <span className="shrink-0">{STATUS_ICON[status]}</span>
      <span className="min-w-0 flex-1">
        <span className={cn('block text-[15px] leading-snug', lesson ? 'font-semibold' : 'text-muted-foreground')}>{tr(item.title)}</span>
        <span className="flex items-center gap-1 text-xs text-muted-foreground">
          {lesson && <Clock className="h-3 w-3" />}
          {detail.filter(Boolean).join(' · ')}
        </span>
      </span>
      {(lesson || item.date) && <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />}
    </>
  )
  const rowClass = ROW_CLASS
  if (lesson) {
    return (
      <li>
        <button type="button" onClick={() => onOpenLesson(lesson.id)} className={rowClass}>
          {content}
        </button>
      </li>
    )
  }
  if (item.date) {
    const date = item.date
    return (
      <li>
        <button type="button" onClick={() => onOpenDay(courseDayOf(date))} className={rowClass} aria-label={`${tr(item.title)}: open ${labelOf(date)}`}>
          {content}
        </button>
      </li>
    )
  }
  return <li className="flex items-center gap-3 px-2 py-2.5">{content}</li>
}
