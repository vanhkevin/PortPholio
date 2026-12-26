import { LESSON_BY_ID, LESSON_TESTS, isLessonTestPassed } from '@/data/lessons'
import type { Lesson } from '@/data/lessons/types'
import type { RoadmapTask } from '@/data/roadmap/types'
import { getDayState, isRequiredTask, type StudyDay } from '@/data/roadmap/studyDays'
import { isLessonTask, isTaskLocked } from '@/lib/testGate'

// The one thing to do next on a study day, shown on the big card of the Study page.
export type NextStep =
  | { kind: 'lesson'; task: RoadmapTask; lesson: Lesson; isStarted: boolean }
  | { kind: 'lessonTest'; task: RoadmapTask; lesson: Lesson }
  // Everything the task asks for is done; only the tick is left.
  | { kind: 'tick'; task: RoadmapTask; lesson: Lesson | null }
  | { kind: 'weekTest'; task: RoadmapTask }
  // A problem, a reading, a project step: done outside the app.
  | { kind: 'task'; task: RoadmapTask }
  | { kind: 'cards'; count: number }
  // A day was finished today and the next one is not started.
  | { kind: 'finished' }
  | { kind: 'dayDone'; lessonTask: RoadmapTask | null }

// Saved with the test answers when the reader reaches the end of a lesson.
export const lessonReadKey = (lessonId: string) => `${lessonId}:read`

const hasKeyWithPrefix = (saved: Map<string, string>, prefix: string) => [...saved.keys()].some((key) => key.startsWith(prefix))

const getTaskLesson = (task: RoadmapTask): Lesson | null => (isLessonTask(task) && task.lessonId ? (LESSON_BY_ID.get(task.lessonId) ?? null) : null)

function isLessonRead(lessonId: string, passed: Set<string>, saved: Map<string, string>): boolean {
  return saved.has(lessonReadKey(lessonId)) || hasKeyWithPrefix(saved, `${lessonId}:test:`) || [...passed].some((key) => key.startsWith(`${lessonId}:test:`))
}

interface NextStepOptions {
  day: StudyDay
  doneIds: Set<string>
  passed: Set<string>
  savedCode: Map<string, string>
  // Flashcards due, 0 on days other than the current one.
  dueCards: number
  // The day before was finished today and this one is still untouched.
  isResting: boolean
}

export function getNextStep({ day, doneIds, passed, savedCode, dueCards, isResting }: NextStepOptions): NextStep {
  if (isResting) return dueCards > 0 ? { kind: 'cards', count: dueCards } : { kind: 'finished' }
  const task = day.tasks.find((t) => isRequiredTask(t) && !doneIds.has(t.id))
  if (!task) return dueCards > 0 ? { kind: 'cards', count: dueCards } : { kind: 'dayDone', lessonTask: day.tasks.find((t) => getTaskLesson(t)) ?? null }
  if (task.isWeekTest) return isTaskLocked(task, passed) ? { kind: 'weekTest', task } : { kind: 'tick', task, lesson: null }
  const lesson = getTaskLesson(task)
  if (!lesson) return { kind: 'task', task }
  if (LESSON_TESTS[lesson.id] && isLessonTestPassed(lesson.id, passed)) return { kind: 'tick', task, lesson }
  if (!isLessonRead(lesson.id, passed, savedCode)) return { kind: 'lesson', task, lesson, isStarted: hasKeyWithPrefix(savedCode, `${lesson.id}:`) }
  return LESSON_TESTS[lesson.id] ? { kind: 'lessonTest', task, lesson } : { kind: 'tick', task, lesson }
}

export interface DayStage {
  id: 'learn' | 'practice' | 'test' | 'cards'
  done: number
  total: number
  // Reading time left, for lessons.
  minutes?: number
}

// The parts of a study day, in the order they are done.
export function getDayStages(day: StudyDay, doneIds: Set<string>, passed: Set<string>, savedCode: Map<string, string>, dueCards: number): DayStage[] {
  const tasks = day.tasks.filter(isRequiredTask)
  const lessons = tasks.filter((t) => getTaskLesson(t))
  const isTestPassed = (task: RoadmapTask) =>
    doneIds.has(task.id) || (task.isWeekTest ? !isTaskLocked(task, passed) : Boolean(task.lessonId) && isLessonTestPassed(task.lessonId ?? '', passed))
  const isRead = (task: RoadmapTask) => isTestPassed(task) || isLessonRead(task.lessonId ?? '', passed, savedCode)
  const practice = tasks.filter((t) => !t.isWeekTest && !lessons.includes(t))
  const tests = tasks.filter((t) => t.isWeekTest || (lessons.includes(t) && t.lessonId && LESSON_TESTS[t.lessonId]))
  const practiceStage: DayStage = { id: 'practice', done: practice.filter((t) => doneIds.has(t.id)).length, total: practice.length }
  // A lesson's test comes right after it; a week test closes the day.
  const test: DayStage = { id: 'test', done: tests.filter(isTestPassed).length, total: tests.length }
  const stages: DayStage[] = [
    { id: 'learn', done: lessons.filter(isRead).length, total: lessons.length, minutes: lessons.filter((t) => !isRead(t)).reduce((sum, t) => sum + (getTaskLesson(t)?.minutes ?? 0), 0) },
    ...(lessons.length > 0 ? [test, practiceStage] : [practiceStage, test]),
    { id: 'cards', done: 0, total: dueCards },
  ]
  return stages.filter((stage) => stage.total > 0)
}

// True when the learner ticked the last task of the day before `day` today and has not begun `day`.
export function isRestingBefore(day: StudyDay, trackDays: StudyDay[], doneIds: Set<string>, doneToday: Set<string>): boolean {
  const previous = trackDays[day.number - 2]
  if (!previous || getDayState(day, doneIds) !== 'none') return false
  return getDayState(previous, doneIds) === 'done' && previous.tasks.some((t) => doneToday.has(t.id))
}
