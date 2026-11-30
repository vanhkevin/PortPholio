import { z } from 'zod'
import { LESSON_ANCHORS, LESSON_BY_ID, LESSON_TESTS, getPrimerLink, toPlainText } from '@/data/lessons'
import { MOCK_TESTS } from '@/data/lessons/mockTests'
import type { ChoiceQuestion, Primer } from '@/data/lessons/types'
import type { StudyDay } from '@/data/roadmap/studyDays'
import type { Deck, DeckCard } from '@/lib/reviewDeck'

// Ideas of a course the learner got wrong and has not won back yet, from the flashcards and from the
// last attempt of each lesson test. An idea leaves the list after two good reviews in a row.

const WON_BACK_LEVEL = 2
// Wrong in a test, without a flashcard (saved before private courses had flashcards).
const TEST_ONLY_WEIGHT = 2

export interface WeakIdea {
  key: string
  kind: 'choice' | 'code' | 'explain'
  label: string
  // Questions that test the idea (quiz ideas only).
  questions: ChoiceQuestion[]
  // When its flashcard comes back; null without one.
  due: string | null
  weight: number
}

export interface WeakGroup {
  id: string
  lessonId: string
  lessonTitle: string
  day: number | null
  // The part of the lesson that teaches these ideas.
  label: string
  anchor?: string
  ideas: WeakIdea[]
  weight: number
}

const savedAnswersSchema = z.object({ ids: z.array(z.string()), answers: z.array(z.number().int().nullable()) })

function getWrongConcepts(saved: string | undefined, questions: ChoiceQuestion[]): Set<string> {
  if (!saved) return new Set()
  try {
    const { ids, answers } = savedAnswersSchema.parse(JSON.parse(saved))
    const byId = new Map(questions.map((q) => [q.id, q]))
    return new Set(
      ids.flatMap((id, i) => {
        const q = byId.get(id)
        return q && typeof answers[i] === 'number' && answers[i] !== q.answer ? [q.concept ?? q.id] : []
      })
    )
  } catch {
    return new Set()
  }
}

export function getWeakGroups(days: StudyDay[], savedCode: Map<string, string>, deck: Deck): WeakGroup[] {
  const dayOfLesson = new Map<string, number>()
  for (const day of days) {
    for (const task of day.tasks) {
      if (task.lessonId && task.title.startsWith('Lesson:') && !dayOfLesson.has(task.lessonId)) dayOfLesson.set(task.lessonId, day.number)
    }
  }
  const groups = new Map<string, WeakGroup>()
  const add = (lessonId: string, primer: Primer | undefined, idea: WeakIdea) => {
    const lesson = LESSON_BY_ID.get(lessonId)
    if (!lesson) return
    const link = primer ? getPrimerLink(primer) : null
    const place = link && link.lessonId === lessonId ? link : null
    const id = `${lessonId}#${place?.anchor ?? ''}`
    const group = groups.get(id) ?? {
      id,
      lessonId,
      lessonTitle: lesson.title,
      day: dayOfLesson.get(lessonId) ?? null,
      label: place?.label ?? lesson.title,
      anchor: place?.anchor ?? (idea.kind === 'choice' ? undefined : LESSON_ANCHORS.finish),
      ideas: [],
      weight: 0,
    }
    group.ideas.push(idea)
    group.weight += idea.weight
    groups.set(id, group)
  }

  const cards = Object.values(deck)
  for (const lessonId of dayOfLesson.keys()) {
    const test = LESSON_TESTS[lessonId]
    if (!test) continue
    const byId = new Map(test.choice.map((q) => [q.id, q]))
    // The weakest card of each concept.
    const cardOf = new Map<string, DeckCard>()
    for (const card of cards) {
      if (card.kind !== 'choice') continue
      const [cardLesson, questionId] = card.ref.split('/')
      const q = cardLesson === lessonId ? byId.get(questionId) : undefined
      if (!q) continue
      const concept = q.concept ?? q.id
      const other = cardOf.get(concept)
      if (!other || card.level < other.level) cardOf.set(concept, card)
    }
    const wrong = getWrongConcepts(savedCode.get(`${lessonId}:test:choice-state`), test.choice)
    for (const concept of new Set([...cardOf.keys(), ...wrong])) {
      const card = cardOf.get(concept)
      if (card && card.level >= WON_BACK_LEVEL) continue
      const questions = test.choice.filter((q) => (q.concept ?? q.id) === concept)
      add(lessonId, questions.find((q) => q.primer)?.primer, {
        key: `${lessonId}/${concept}`,
        kind: 'choice',
        label: toPlainText(questions[0].question),
        questions,
        due: card?.due ?? null,
        weight: card ? 3 - card.level : TEST_ONLY_WEIGHT,
      })
    }
  }

  for (const card of cards) {
    if ((card.kind !== 'code' && card.kind !== 'explain') || card.level >= WON_BACK_LEVEL) continue
    const [testId, itemId] = card.ref.split('/')
    const source = testId.startsWith('mock-') ? MOCK_TESTS[testId.slice(5)] : LESSON_TESTS[testId]
    const code = card.kind === 'code' ? source?.code.find((q) => q.id === itemId) : undefined
    const explain = card.kind === 'explain' ? source?.explain.find((q) => q.id === itemId) : undefined
    const primer = code?.primer ?? explain?.primer
    const lessonId = testId.startsWith('mock-') ? primer?.lessonId : testId
    if (!lessonId || !dayOfLesson.has(lessonId) || (!code && !explain)) continue
    const label = code?.title ?? toPlainText(explain?.question ?? '')
    add(lessonId, primer, { key: `${card.kind}:${card.ref}`, kind: card.kind, label, questions: [], due: card.due, weight: 3 - card.level })
  }
  return [...groups.values()].sort((a, b) => b.weight - a.weight || (a.day ?? Infinity) - (b.day ?? Infinity))
}

export const countIdeas = (groups: WeakGroup[]) => groups.reduce((n, g) => n + g.ideas.length, 0)
