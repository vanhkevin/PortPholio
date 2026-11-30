import { CHOICE_LESSON, LESSON_BY_ID, LESSON_TESTS } from '@/data/lessons'
import type { ChoiceQuestion } from '@/data/lessons/types'
import { MAIN_TRACK, getTrackModules } from '@/data/roadmap/studyDays'

// A mixed quiz at the end of each module of a private course (Big Tech has its week and month tests).
// It never locks anything: it shows what stayed from several lessons together.

export const MODULE_TEST_SIZE = 15

export interface ModuleTest {
  // Progress rows and saved answers are stored under this id, like a lesson's.
  id: string
  lessonCount: number
  questions: ChoiceQuestion[]
  // Study day it is shown on: the last one of the module.
  day: number
}

export const isModuleTestId = (id: string) => id.startsWith('module-')

export function getModuleTest(track: string, weekId: string): ModuleTest | null {
  if (track === MAIN_TRACK) return null
  const days = getTrackModules(track).find((m) => m.week.id === weekId)?.days ?? []
  const lessonIds = [...new Set(days.flatMap((d) => d.tasks.flatMap((t) => (t.lessonId && LESSON_TESTS[t.lessonId] && LESSON_BY_ID.has(t.lessonId) ? [t.lessonId] : []))))]
  if (lessonIds.length < 2) return null
  return {
    id: `module-${weekId.replace(':', '-')}`,
    lessonCount: lessonIds.length,
    questions: lessonIds.flatMap((id) => LESSON_TESTS[id].choice),
    day: days[days.length - 1].number,
  }
}

export const isModuleTestPassed = (test: ModuleTest, passed: Set<string>) => passed.has(`${test.id}:test:choice`)

// Question ids are unique in a lesson only, so a mixed test tells them apart by lesson.
export const getMixedKey = (question: ChoiceQuestion) => `${CHOICE_LESSON.get(question) ?? ''}/${question.id}`
