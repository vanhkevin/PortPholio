import { useState } from 'react'
import { NEW_PROGRESS, getLessonSteps, getMissedSteps, parseStepProgress, stepsKey, type LessonStep, type StepProgress } from '@/lib/lessonSteps'
import type { Lesson } from '@/data/lessons/types'

const VIEW_KEY = 'roadmap-lesson-view'

export interface LessonSteps {
  steps: LessonStep[]
  current: number
  // Index of the furthest step that can be opened.
  reached: number
  progress: StepProgress
  missed: LessonStep[]
  goTo: (index: number) => void
  goNext: () => void
  pick: (stepId: string, option: number) => void
  fix: (stepId: string) => void
  restart: () => void
}

export interface LessonStepsView {
  // The lesson can be studied step by step.
  isAvailable: boolean
  // Null: the lesson shows as one page.
  active: LessonSteps | null
  showSteps: () => void
  // `isKept`: also for the next lessons on this device.
  showPage: (isKept: boolean) => void
}

interface LessonStepsOptions {
  lesson: Lesson | undefined
  savedCode: Map<string, string>
  // The lesson was read to the end or its test is passed: every step is open.
  isRead: boolean
  // Changes when a link or a search points at a place inside the lesson; that place is shown on the full page.
  target: string | null
  onSave: ((key: string, value: string) => void) | undefined
}

function readIsPage(): boolean {
  try {
    return localStorage.getItem(VIEW_KEY) === 'page'
  } catch {
    return false
  }
}

function saveIsPage(isPage: boolean) {
  try {
    localStorage.setItem(VIEW_KEY, isPage ? 'page' : 'steps')
  } catch {
    // Private mode: the choice lasts until the page is reloaded.
  }
}

export function useLessonSteps({ lesson, savedCode, isRead, target, onSave }: LessonStepsOptions): LessonStepsView {
  const [isPage, setIsPage] = useState(readIsPage)
  const [pageLesson, setPageLesson] = useState<string | null>(null)
  const [seenTarget, setSeenTarget] = useState<string | null>(null)
  // Progress made here, ahead of what has been saved.
  const [local, setLocal] = useState<Record<string, StepProgress>>({})
  if (target !== seenTarget) {
    setSeenTarget(target)
    if (target && lesson) setPageLesson(lesson.id)
  }

  const progress = (lesson && (local[lesson.id] ?? parseStepProgress(savedCode.get(stepsKey(lesson.id))))) || NEW_PROGRESS
  const steps = lesson ? getLessonSteps(lesson, progress.picks) : null
  const showSteps = () => {
    setPageLesson(null)
    setIsPage(false)
    saveIsPage(false)
  }
  const showPage = (isKept: boolean) => {
    if (lesson) setPageLesson(lesson.id)
    if (!isKept) return
    setIsPage(true)
    saveIsPage(true)
  }
  if (!lesson || !steps) return { isAvailable: false, active: null, showSteps, showPage }
  if (isPage || pageLesson === lesson.id) return { isAvailable: true, active: null, showSteps, showPage }

  const indexOf = (id: string) => Math.max(0, steps.findIndex((step) => step.id === id))
  const current = indexOf(progress.at)
  const reached = isRead ? steps.length - 1 : Math.max(current, indexOf(progress.max))

  function commit(next: StepProgress) {
    if (!lesson) return
    setLocal((prev) => ({ ...prev, [lesson.id]: next }))
    onSave?.(stepsKey(lesson.id), JSON.stringify(next))
  }

  function goTo(index: number) {
    if (!steps?.[index]) return
    commit({ ...progress, at: steps[index].id, max: steps[Math.max(index, indexOf(progress.max))].id })
  }

  return {
    isAvailable: true,
    showSteps,
    showPage,
    active: {
      steps,
      current,
      reached,
      progress,
      missed: getMissedSteps(steps, progress.picks),
      goTo,
      goNext: () => goTo(current + 1),
      pick: (stepId, option) => commit({ ...progress, picks: { ...progress.picks, [stepId]: option } }),
      fix: (stepId) => commit({ ...progress, fixed: [...new Set([...progress.fixed, stepId])] }),
      restart: () => commit(NEW_PROGRESS),
    },
  }
}
