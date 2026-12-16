import { ArrowRight, History } from 'lucide-react'
import { COURSE, MOCK_TEST_DAYS, SCHEDULED_LESSONS, type CourseItem } from '@/data/course'
import { LESSON_TESTS, isLessonTestPassed } from '@/data/lessons'
import { CourseGraph, type GraphBranch, type GraphItem, type GraphStatus } from '@/components/roadmap/CourseGraph'
import { getDayMockTest, isMockPassed } from '@/lib/testGate'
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

type Status = GraphStatus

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

const MOCK_ID = 'mock'

export function CourseView({ currentDay, passed, savedCode, onOpenLesson, onOpenDay }: CourseViewProps) {
  const lessonStatus = (lessonId: string) => getLessonStatus(lessonId, passed, savedCode)
  const notDone = SCHEDULED_LESSONS.filter((s) => lessonStatus(s.lesson.id) !== 'done')
  const next = notDone.find((s) => lessonStatus(s.lesson.id) === 'started') ?? notDone[0]
  const behind = notDone.filter((s) => s.date && dayOf(s.date) < currentDay.number)
  const doneCount = SCHEDULED_LESSONS.length - notDone.length

  const toItem = (item: CourseItem): GraphItem => {
    const status = getStatus(item, passed, savedCode)
    const lesson = item.lesson
    if (lesson) {
      const detail = [item.date && labelOf(item.date, isLessonOf(lesson.id)), tr('{0} min', lesson.minutes)].filter(Boolean).join(' · ')
      return { id: item.key, title: tr(item.title), detail, status, onOpen: () => onOpenLesson(lesson.id) }
    }
    const date = item.date
    return {
      id: item.key,
      title: tr(item.title),
      detail: date ? tr('Coming · {0}', labelOf(date)) : tr('Coming later'),
      status,
      onOpen: date ? () => onOpenDay(courseDayOf(date)) : undefined,
    }
  }

  const branches: GraphBranch[] = COURSE.map((track) => {
    const items = track.modules.flatMap((m) => m.items)
    const lessons = items.filter((i) => i.lesson)
    return {
      id: track.id,
      title: tr(track.title),
      count: lessons.length > 0 ? [lessons.filter((i) => getStatus(i, passed, savedCode) === 'done').length, lessons.length] : undefined,
      isNext: Boolean(next && items.some((i) => i.lesson?.id === next.lesson.id)),
      modules: track.modules.map((module) => ({ title: tr(module.title), items: module.items.map(toItem) })),
    }
  })
  const mockItems: GraphItem[] = MOCK_TEST_DAYS.map((m) => {
    const day = getDayMockTest(m.date)
    const isDone = day ? isMockPassed(day, passed) : false
    return {
      id: `mock-${m.date}`,
      title: tr(m.title),
      detail: `${labelOf(m.date, isTest)} · ${tr('{0} min', m.minutes)}`,
      status: isDone ? 'done' : 'new',
      onOpen: () => onOpenDay(courseDayOf(m.date, isTest)),
    }
  })
  branches.push({
    id: MOCK_ID,
    title: tr('Mock interviews'),
    count: [mockItems.filter((i) => i.status === 'done').length, mockItems.length],
    isNext: false,
    modules: [{ title: tr('Mock interviews'), items: mockItems }],
  })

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

      <div className="mt-6">
        <CourseGraph branches={branches} />
      </div>
    </div>
  )
}
