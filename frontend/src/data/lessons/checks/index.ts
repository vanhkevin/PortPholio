import type { ChoiceQuestion } from '../types'
import { CYBER_CHECKS } from './cyber'
import { SYSTEM_DESIGN_CHECKS } from './systemDesign'

// Lesson id → its quick checks, one per "## " section. A lesson with checks can be studied step by step.
export const LESSON_CHECKS: Record<string, ChoiceQuestion[]> = Object.fromEntries(
  Object.entries({ ...SYSTEM_DESIGN_CHECKS, ...CYBER_CHECKS }).map(([lessonId, rows]) => [
    lessonId,
    rows.map(([question, right, wrong, otherWrong, why], i) => ({ id: `check-${i}`, question, options: [right, wrong, otherWrong], answer: 0, explain: why })),
  ])
)
