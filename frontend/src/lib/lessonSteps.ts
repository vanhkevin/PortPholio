import { getLessonTerms, getSectionHeading, splitTextSections } from '@/data/lessons'
import { LESSON_CHECKS } from '@/data/lessons/checks'
import { LESSON_TICKETS } from '@/data/lessons/tickets'
import type { ChoiceQuestion, Lesson } from '@/data/lessons/types'

export type StepKind = 'start' | 'section' | 'exercise' | 'practice' | 'quiz' | 'ticket' | 'again' | 'words' | 'test'

export interface LessonStep {
  // Saved with the learner's progress, so it must stay the same when the text of a lesson changes.
  id: string
  kind: StepKind
  // English UI text, except for sections, exercises and tickets (their own title).
  label: string
  // Lesson blocks on this step; `part` = one "## " section of a text block.
  blocks: Array<{ index: number; part?: number }>
  check?: ChoiceQuestion
}

export interface StepProgress {
  // Ids of the step on screen and of the furthest step reached.
  at: string
  max: string
  // Section step id → the option chosen the first time (0 = right).
  picks: Record<string, number>
  // Section step ids answered right in "Once more" after a wrong first answer.
  fixed: string[]
}

export const START_STEP = 'start'
export const NEW_PROGRESS: StepProgress = { at: START_STEP, max: START_STEP, picks: {}, fixed: [] }

export const stepsKey = (lessonId: string) => `${lessonId}:steps`

export const hasLessonSteps = (lessonId: string) => Boolean(LESSON_CHECKS[lessonId])

const isPick = (value: unknown): value is number => typeof value === 'number' && value >= 0 && value <= 2

export function parseStepProgress(json: string | undefined): StepProgress | null {
  if (!json) return null
  try {
    const raw = JSON.parse(json) as Partial<Record<keyof StepProgress, unknown>>
    if (typeof raw.at !== 'string' || typeof raw.max !== 'string') return null
    const picks = Object.fromEntries(Object.entries(raw.picks ?? {}).filter((entry): entry is [string, number] => isPick(entry[1])))
    const fixed = Array.isArray(raw.fixed) ? raw.fixed.filter((id): id is string => typeof id === 'string') : []
    return { at: raw.at, max: raw.max, picks, fixed }
  } catch {
    return null
  }
}

/*
  A lesson as short steps: every "## " section with the diagrams, code and warnings that follow it and its
  quick check, then the interview notes, exercises, open questions, practice ticket, words and the test. Null for a lesson
  without checks, or whose checks no longer match its sections: it stays one page.
*/
export function getLessonSteps(lesson: Lesson, picks: Record<string, number>): LessonStep[] | null {
  const checks = LESSON_CHECKS[lesson.id]
  if (!checks) return null
  const steps: LessonStep[] = [{ id: START_STEP, kind: 'start', label: 'Start', blocks: [] }]
  const lastText = lesson.blocks.reduce((last, b, i) => (b.type === 'text' ? i : last), -1)
  let sections = 0
  lesson.blocks.forEach((block, index) => {
    if (block.type === 'text') {
      splitTextSections(block.md).forEach((md, part) => {
        const heading = getSectionHeading(md)
        if (heading) {
          steps.push({ id: `s${sections}`, kind: 'section', label: heading, blocks: [{ index, part }], check: checks[sections] })
          sections += 1
        } else steps[steps.length - 1].blocks.push({ index, part })
      })
      return
    }
    const last = steps[steps.length - 1]
    if (block.type === 'exercise') steps.push({ id: `exercise-${block.id}`, kind: 'exercise', label: block.title, blocks: [{ index }] })
    else if (block.type === 'quiz') steps.push({ id: 'quiz', kind: 'quiz', label: 'Say it yourself', blocks: [{ index }] })
    else if (block.type === 'callout' && block.tone !== 'warning' && index > lastText && last.kind !== 'practice') {
      steps.push({ id: 'practice', kind: 'practice', label: 'At work and in interviews', blocks: [{ index }] })
    } else last.blocks.push({ index })
  })
  if (sections !== checks.length) return null
  const ticket = LESSON_TICKETS[lesson.id]
  if (ticket) steps.push({ id: 'ticket', kind: 'ticket', label: ticket.title, blocks: [] })
  if (getMissedSteps(steps, picks).length > 0) steps.push({ id: 'again', kind: 'again', label: 'Once more', blocks: [] })
  if (getLessonTerms(lesson).length > 0 || lesson.furtherReading.length > 0) steps.push({ id: 'words', kind: 'words', label: 'Words and links', blocks: [] })
  steps.push({ id: 'test', kind: 'test', label: 'Final test', blocks: [] })
  return steps
}

export function getMissedSteps(steps: LessonStep[], picks: Record<string, number>): LessonStep[] {
  return steps.filter((step) => step.check && picks[step.id] !== undefined && picks[step.id] !== step.check.answer)
}

// Steps finished and in total, for a lesson that was begun step by step; null when it was not.
export function getStepCount(lesson: Lesson, json: string | undefined): [number, number] | null {
  const progress = parseStepProgress(json)
  const steps = progress && getLessonSteps(lesson, progress.picks)
  if (!steps) return null
  return [Math.max(0, steps.findIndex((step) => step.id === progress.max)), steps.length]
}
