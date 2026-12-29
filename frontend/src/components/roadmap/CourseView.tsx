import { ArrowRight, History } from 'lucide-react'
import { COURSE, COURSE_PARTS, JOURNEY_COURSES, MOCK_TEST_DAYS, SCHEDULED_LESSONS, type CourseItem } from '@/data/course'
import { LESSON_BY_ID, LESSON_ANCHORS, LESSON_TESTS, TICKET_ITEM, isLessonTestPassed } from '@/data/lessons'
import { LESSON_TICKETS } from '@/data/lessons/tickets'
import { CourseGraph, type GraphBranch, type GraphItem, type GraphStatus } from '@/components/roadmap/CourseGraph'
import { CourseJourney } from '@/components/roadmap/CourseJourney'
import { CourseRoadmap, type RoadmapPart } from '@/components/roadmap/CourseRoadmap'
import { getStepCount, stepsKey } from '@/lib/lessonSteps'
import { getDayMockTest, isMockPassed } from '@/lib/testGate'
import { formatPlanDay, getModuleTitle, getPlanDay, getStudyDayByDate, getTrackModules, type StudyDay } from '@/data/roadmap/studyDays'
import type { Lesson } from '@/data/lessons/types'
import type { RoadmapTask } from '@/data/roadmap/types'
import { tr } from '@/lib/i18n'

interface CourseViewProps {
  // One course as a roadmap; missing = every course as one map.
  courseId?: string
  currentDay: StudyDay
  // "lessonId:itemId" keys of passed exercises and test parts.
  passed: Set<string>
  savedCode: Map<string, string>
  onOpenLesson: (lessonId: string, anchor?: string) => void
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
  // A ticket can be played before its lesson is begun.
  const isWork = (key: string) => key.startsWith(prefix) && key !== `${prefix}${TICKET_ITEM}`
  for (const key of passed) if (isWork(key)) return true
  for (const key of savedCode.keys()) if (isWork(key)) return true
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

// A private track: its modules and the lessons of their days.
function getPrivateParts(courseId: string, toLesson: (lesson: Lesson, detail: string) => GraphItem): { parts: RoadmapPart[]; lessons: Lesson[] } {
  const lessons: Lesson[] = []
  const modules = getTrackModules(courseId).map((module) => {
    const items: GraphItem[] = []
    for (const day of module.days) {
      for (const task of day.tasks) {
        const lesson = task.lessonId ? LESSON_BY_ID.get(task.lessonId) : undefined
        if (!lesson || lessons.includes(lesson)) continue
        lessons.push(lesson)
        items.push(toLesson(lesson, [tr('Day {0}', day.number), tr('{0} min', lesson.minutes)].join(' · ')))
      }
    }
    return { title: tr(getModuleTitle(module.week.label)), items }
  })
  return { parts: [{ id: courseId, title: '', modules: modules.filter((m) => m.items.length > 0) }], lessons }
}

export function CourseView({ courseId, currentDay, passed, savedCode, onOpenLesson, onOpenDay }: CourseViewProps) {
  const lessonStatus = (lessonId: string) => getLessonStatus(lessonId, passed, savedCode)
  const partIds = courseId ? COURSE_PARTS[courseId] : undefined
  const tracks = partIds ? COURSE.filter((t) => partIds.includes(t.id)) : COURSE
  const privateCourse = courseId && !partIds ? getPrivateParts(courseId, (lesson, detail) => ({ id: lesson.id, title: tr(lesson.title), detail, status: lessonStatus(lesson.id), onOpen: () => onOpenLesson(lesson.id) })) : undefined
  const courseLessonIds = new Set(tracks.flatMap((t) => t.modules.flatMap((m) => m.items.flatMap((i) => (i.lesson ? [i.lesson.id] : [])))))
  const scheduled = privateCourse ? privateCourse.lessons.map((lesson) => ({ lesson, date: undefined })) : SCHEDULED_LESSONS.filter((s) => courseLessonIds.has(s.lesson.id))
  const notDone = scheduled.filter((s) => lessonStatus(s.lesson.id) !== 'done')
  const next = notDone.find((s) => lessonStatus(s.lesson.id) === 'started') ?? notDone[0]
  const behind = notDone.filter((s) => s.date && dayOf(s.date) < currentDay.number)
  const doneCount = scheduled.length - notDone.length

  const toItem = (item: CourseItem): GraphItem => {
    const status = getStatus(item, passed, savedCode)
    const lesson = item.lesson
    if (lesson) {
      const detail = [item.date && labelOf(item.date, isLessonOf(lesson.id)), tr('{0} min', lesson.minutes)].filter(Boolean).join(' · ')
      return { id: item.key, title: tr(item.title), detail, status, progress: getStepCount(lesson, savedCode.get(stepsKey(lesson.id))) ?? undefined, onOpen: () => onOpenLesson(lesson.id) }
    }
    const date = item.date
    const pick = (task: RoadmapTask) => task.id === item.taskId
    return {
      id: item.key,
      title: tr(item.title),
      detail: date ? tr('Coming · {0}', labelOf(date, pick)) : tr('Coming later'),
      status,
      onOpen: date ? () => onOpenDay(courseDayOf(date, pick)) : undefined,
    }
  }

  const branches: GraphBranch[] = tracks.map((track) => {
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
  const hasMocks = !partIds || partIds.includes(MOCK_ID)
  if (hasMocks) branches.push({
    id: MOCK_ID,
    title: tr('Mock interviews'),
    count: [mockItems.filter((i) => i.status === 'done').length, mockItems.length],
    isNext: false,
    modules: [{ title: tr('Mock interviews'), items: mockItems }],
  })

  const tickets = scheduled.flatMap(({ lesson }) => {
    const ticket = LESSON_TICKETS[lesson.id]
    if (!ticket) return []
    return [{ id: ticket.id, title: ticket.title, detail: `${tr('{0} min', ticket.minutes)} · ${tr(lesson.title)}`, isSolved: passed.has(`${lesson.id}:${TICKET_ITEM}`), onOpen: () => onOpenLesson(lesson.id, LESSON_ANCHORS.ticket) }]
  })
  const parts = privateCourse?.parts ?? toParts(branches, partIds ?? [])

  return (
    <div>
      <section className="rounded-2xl border border-border p-4">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">{tr('Your course')}</p>
        <p className="mt-1 text-sm text-muted-foreground">
          {scheduled.length === 0 ? tr('No lessons are written yet. The roadmap below shows everything this course will teach.') : tr('{0} of {1} written lessons passed. Learn in any order, go ahead of the plan, or open a finished lesson again — its test is at the end of every lesson and can be retaken any time.', doneCount, scheduled.length)}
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
        {!courseId ? <CourseGraph branches={branches} /> : JOURNEY_COURSES.has(courseId) ? <CourseJourney parts={parts} nextId={next?.lesson.id} tickets={tickets} /> : <CourseRoadmap parts={parts} nextId={next?.lesson.id} />}
      </div>
    </div>
  )
}

// The course plan's parts in the order of the course.
function toParts(branches: GraphBranch[], order: string[]): RoadmapPart[] {
  return order.flatMap((id) => {
    const branch = branches.find((b) => b.id === id)
    return branch ? [{ id: branch.id, title: branch.title, modules: branch.modules }] : []
  })
}

