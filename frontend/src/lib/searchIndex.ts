import {
  LESSONS,
  LESSON_ANCHORS,
  LESSON_BY_ID,
  LESSON_TESTS,
  VISUAL_TITLES,
  blockAnchor,
  getSectionHeading,
  getTermPlace,
  sectionAnchor,
  splitTextSections,
  toPlainText,
} from '@/data/lessons'
import { GLOSSARY } from '@/data/lessons/glossary'
import type { Lesson, LessonTest } from '@/data/lessons/types'
import { PYTHON_REFERENCE, type ReferenceItem } from '@/data/reference/python'
import { CATEGORY_REFERENCES, CS_REFERENCES, PYTHON_REFERENCES, SD_REFERENCES } from '@/data/roadmap/references'
import { AI_REFERENCES, CAREER_REFERENCES } from '@/data/roadmap/practicalReferences'
import { MAIN_TRACK, formatPlanDay, getStudyDayByDate, getTrackDays, isPlanTrack, type PlanTrack } from '@/data/roadmap/studyDays'
import type { TaskReference } from '@/data/roadmap/types'
import { getQueryTokens, normalize } from '@/lib/normalize'
import { tr } from '@/lib/i18n'

// Search over every study day of every course: lessons and their parts, tests (questions only, never
// answers or flags), tasks and problems. Words, Python functions and theory cards are shown as answers.

export type SearchKind = 'day' | 'lesson' | 'section' | 'exercise' | 'mission' | 'spot' | 'visual' | 'test' | 'problem' | 'task' | 'note' | 'word' | 'ref' | 'theory'

export type SearchAction =
  | { type: 'lesson'; lessonId: string; anchor?: string }
  | { type: 'day'; track: string; day: number }
  // Notes are saved under a calendar date of the main plan.
  | { type: 'date'; date: string }

export type SearchCard =
  | { kind: 'word'; title: string; en: string; example: string }
  | { kind: 'ref'; item: ReferenceItem }
  | { kind: 'theory'; reference: TaskReference }

export interface SearchCourse {
  id: string
  title: string
}

export interface SearchEntry {
  id: string
  kind: SearchKind
  // Course (track) id; null for notes and for cards of no single course.
  course: string | null
  day: number | null
  title: string
  subtitle: string
  action: SearchAction | null
  card?: SearchCard
  // Plain text, for the snippet.
  text: string
  titleKey: string
  textKey: string
}

export interface SearchNote {
  id: string
  day: string
  title: string | null
  content: string
}

export interface SearchHit {
  entry: SearchEntry
  snippet: string | null
}

export interface DayHits {
  day: number | null
  title: string
  hits: SearchHit[]
}

export interface SearchResults {
  cards: SearchHit[]
  courses: Array<{ course: SearchCourse; days: DayHits[]; dayCount: number }>
  notes: SearchHit[]
}

type EntryInput = Omit<SearchEntry, 'titleKey' | 'textKey'> & { aliases?: string }

function toEntry({ aliases, ...input }: EntryInput): SearchEntry {
  const titleKey = normalize(`${input.title} ${aliases ?? ''}`)
  return { ...input, titleKey, textKey: normalize(`${input.title} ${aliases ?? ''} ${input.text}`) }
}

function referenceText(ref: TaskReference): string {
  return [
    ref.summary ?? '',
    ...(ref.recognize ?? []),
    ...(ref.inWork ?? []),
    ...ref.points,
    ...(ref.complexity ?? []).map((c) => `${c.op} ${c.cost} ${c.note ?? ''}`),
    ref.example ?? '',
    ...(ref.pitfalls ?? []).flatMap((p) => [p.title, p.fix]),
    ref.interview?.when ?? '',
    ...(ref.quiz ?? []).flatMap((q) => [q.question, q.answer]),
  ]
    .join('\n')
    .replace(/`/g, '')
}

// Questions only: the options, explanations, solutions, hints and flags stay out.
function testText(test: LessonTest): string {
  return toPlainText(
    [
      ...test.choice.map((q) => q.question),
      ...test.code.flatMap((q) => [q.title, q.prompt]),
      ...test.explain.map((q) => q.question),
      ...(test.missions ?? []).flatMap((m) => [m.title, m.story, m.objective]),
    ].join('\n')
  )
}

function lessonEntries(lesson: Lesson, course: string, day: number | null): SearchEntry[] {
  const place = { course, day }
  const entries: EntryInput[] = []
  const add = (kind: SearchKind, key: string, title: string, subtitle: string, anchor: string | undefined, text: string) =>
    entries.push({ ...place, id: `${kind}:${lesson.id}:${key}`, kind, title, subtitle, action: { type: 'lesson', lessonId: lesson.id, anchor }, text })
  add('lesson', '', lesson.title, tr('Lesson'), undefined, lesson.summary)
  // Callouts, examples and diagrams belong to the section they follow.
  let section: EntryInput | null = null
  const append = (text: string) => {
    const target = section ?? entries[0]
    target.text += `\n${text}`
  }
  lesson.blocks.forEach((block, i) => {
    const anchor = blockAnchor(i)
    switch (block.type) {
      case 'text':
        splitTextSections(block.md).forEach((part, j) => {
          const heading = getSectionHeading(part)
          if (!heading) return append(toPlainText(part))
          add('section', `${i}-${j}`, heading, lesson.title, sectionAnchor(i, j), toPlainText(part.replace(/^## .*$/m, '')))
          section = entries[entries.length - 1]
        })
        break
      case 'callout':
        append(toPlainText(block.md))
        break
      case 'code':
        append(`${block.code}\n${block.caption ?? ''}`)
        break
      case 'diagram':
        append(block.caption ?? '')
        break
      case 'quiz':
        append(block.items.map((q) => q.question).join('\n'))
        break
      case 'exercise':
        add('exercise', block.id, block.title, tr('Exercise · {0}', lesson.title), anchor, toPlainText(block.prompt))
        break
      case 'visual':
        add('visual', String(i), VISUAL_TITLES[block.visual], tr('Animated diagram · {0}', lesson.title), anchor, block.caption ?? '')
        break
      case 'mission':
        add('mission', block.mission.id, block.mission.title, tr('Mission · {0}', lesson.title), anchor, toPlainText(`${block.mission.story}\n${block.mission.objective}`))
        break
      case 'spot':
        add('spot', block.challenge.id, block.challenge.title, tr('Spot the hole · {0}', lesson.title), anchor, toPlainText(block.challenge.prompt))
        break
    }
  })
  const test = LESSON_TESTS[lesson.id]
  if (test) add('test', '', tr('Test: {0}', lesson.title), tr('Questions of the test'), LESSON_ANCHORS.finish, testText(test))
  return entries.map(toEntry)
}

const PLAN_LESSON_IDS = new Set(getTrackDays(MAIN_TRACK).flatMap((d) => d.tasks.flatMap((t) => (t.lessonId && t.title.startsWith('Lesson:') ? [t.lessonId] : []))))
const EXTRA_REFERENCES: Record<PlanTrack, Array<Record<string, TaskReference>>> = {
  python: [PYTHON_REFERENCES],
  dsa: [CATEGORY_REFERENCES, CAREER_REFERENCES],
  systems: [CS_REFERENCES, SD_REFERENCES],
  ai: [AI_REFERENCES],
  cyber: [],
}

function courseEntries(course: string): SearchEntry[] {
  const entries: SearchEntry[] = []
  const lessonIds = new Set<string>()
  const seen = new Set<string>()
  const isNew = (key: string) => !seen.has(key) && Boolean(seen.add(key))
  let weekId = ''
  for (const day of getTrackDays(course)) {
    const action: SearchAction = { type: 'day', track: course, day: day.number }
    const place = { course, day: day.number, action }
    // The week's name and goal are searched with its first day.
    const weekText = day.week.id === weekId ? '' : `${day.week.label} ${day.week.goal}`
    weekId = day.week.id
    entries.push(toEntry({ ...place, id: `day:${course}:${day.number}`, kind: 'day', title: day.title, subtitle: day.week.label, text: weekText }))
    for (const task of day.tasks) {
      const lesson = task.lessonId ? LESSON_BY_ID.get(task.lessonId) : undefined
      const isLessonTask = task.title.startsWith('Lesson:')
      if (lesson && isLessonTask && !lessonIds.has(lesson.id)) {
        lessonIds.add(lesson.id)
        entries.push(...lessonEntries(lesson, course, day.number))
      }
      if (!isLessonTask && isNew(`task:${task.title}`)) {
        const [name, category] = task.title.split(' · ')
        entries.push(
          toEntry(
            task.difficulty
              ? { ...place, id: `problem:${task.id}`, kind: 'problem', title: name, subtitle: `${category ?? ''} · ${task.difficulty}`, text: category ?? '' }
              : { ...place, id: `task:${task.id}`, kind: 'task', title: task.title, subtitle: tr('Task'), text: '' }
          )
        )
      }
      if (task.reference && isNew(`theory:${task.reference.title}`)) {
        entries.push(theoryEntry(task.reference, course, day.number))
      }
    }
  }
  if (!isPlanTrack(course)) return entries
  // Lessons in no day of the plan, theory cards and the Python reference: each with its own course.
  if (course === 'dsa') for (const lesson of LESSONS) if (!PLAN_LESSON_IDS.has(lesson.id)) entries.push(...lessonEntries(lesson, course, null))
  for (const references of EXTRA_REFERENCES[course]) {
    for (const reference of Object.values(references)) if (isNew(`theory:${reference.title}`)) entries.push(theoryEntry(reference, course, null))
  }
  if (course === 'python') for (const item of PYTHON_REFERENCE) {
    const text = [item.what, item.signature, item.gotcha ?? '', item.other ?? '', item.example].join('\n').replace(/`/g, '')
    entries.push(toEntry({ id: `ref:${item.id}`, kind: 'ref', course, day: null, title: item.name, subtitle: item.module, action: null, card: { kind: 'ref', item }, text, aliases: item.aliases }))
  }
  return entries
}

function theoryEntry(reference: TaskReference, course: string, day: number | null): SearchEntry {
  return toEntry({
    id: `theory:${course}:${reference.title}`,
    kind: 'theory',
    course,
    day,
    title: reference.title,
    subtitle: tr('Theory card'),
    action: day === null ? null : { type: 'day', track: course, day },
    card: { kind: 'theory', reference },
    text: referenceText(reference),
  })
}

// A word opens the first lesson part that explains it. Words of a course the reader cannot see are left out.
function wordEntries(entries: SearchEntry[]): SearchEntry[] {
  const dayOfLesson = new Map(entries.flatMap((e) => (e.kind === 'lesson' && e.action?.type === 'lesson' ? [[e.action.lessonId, e] as const] : [])))
  return Object.entries(GLOSSARY).flatMap(([key, value]) => {
    const place = getTermPlace(key)
    const lesson = place ? dayOfLesson.get(place.lessonId) : undefined
    if (place && !lesson) return []
    return [
      toEntry({
        id: `word:${key}`,
        kind: 'word',
        course: lesson?.course ?? null,
        day: lesson?.day ?? null,
        title: key,
        subtitle: place ? place.lessonTitle : tr('Word'),
        action: place ? { type: 'lesson', lessonId: place.lessonId, anchor: place.anchor } : null,
        card: { kind: 'word', title: key, en: value.en, example: value.example },
        text: `${value.en} ${value.example}`.replace(/`/g, ''),
      }),
    ]
  })
}

let cache: { courses: SearchCourse[]; entries: SearchEntry[] } | null = null

// Built once per list of courses (a new list is passed when private courses have loaded).
export function getSearchEntries(courses: SearchCourse[]): SearchEntry[] {
  if (cache?.courses !== courses) {
    const entries = courses.flatMap((c) => courseEntries(c.id))
    cache = { courses, entries: [...entries, ...wordEntries(entries)] }
  }
  return cache.entries
}

export function getNoteEntries(notes: SearchNote[]): SearchEntry[] {
  return notes.map((n) =>
    toEntry({
      id: `note:${n.id}`,
      kind: 'note',
      course: null,
      day: null,
      title: n.title?.trim() || tr('Untitled note'),
      subtitle: tr('Note · {0}', formatPlanDay(getStudyDayByDate(n.day))),
      action: { type: 'date', date: n.day },
      text: n.content.slice(0, 2000),
    })
  )
}

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// A short piece of the text around the first match.
function getSnippet(text: string, tokens: string[]): string | null {
  const flat = text.replace(/\s+/g, ' ')
  for (const token of tokens) {
    const match = new RegExp(`(^|[^a-z0-9])${escape(token)}`, 'i').exec(flat)
    if (!match) continue
    const at = match.index + match[1].length
    let start = Math.max(0, at - 50)
    if (start > 0) start = flat.indexOf(' ', start) + 1
    const end = Math.min(flat.length, at + 110)
    return `${start > 0 ? '…' : ''}${flat.slice(start, end).trim()}${end < flat.length ? '…' : ''}`
  }
  return null
}

const CARD_LIMIT = 4
const MENTION_LIMIT = 2
const HITS_PER_DAY = 4
const DAYS_PER_COURSE = 4
const NOTE_LIMIT = 6

const isCard = (entry: SearchEntry) => entry.card !== undefined

interface Scored {
  entry: SearchEntry
  score: number
  matched: number
  titleMatches: number
  isTitleInQuery: boolean
}

// Question words are ignored ("what is", "how does"). A word must start a word of the text; a one-letter
// word must be a whole word ("o" in "big o"). When nothing has every word, entries with the most of
// them are shown.
function score(entries: SearchEntry[], tokens: string[]): Scored[] {
  const phrase = tokens.join(' ')
  const patterns = tokens.map((t) => ({
    start: new RegExp(`(^|[^a-z0-9])${escape(t)}${t.length === 1 ? '($|[^a-z0-9])' : ''}`),
    whole: new RegExp(`(^|[^a-z0-9])${escape(t)}(s|es)?($|[^a-z0-9])`),
  }))
  const phraseRe = tokens.length > 1 ? new RegExp(`(^|[^a-z0-9])${escape(phrase)}($|[^a-z0-9])`) : null
  const scored: Scored[] = []
  for (const entry of entries) {
    let points = 0
    let matched = 0
    let titleMatches = 0
    for (const { start, whole } of patterns) {
      if (start.test(entry.titleKey)) {
        points += whole.test(entry.titleKey) ? 10 : 6
        matched++
        titleMatches++
      } else if (start.test(entry.textKey)) {
        points += whole.test(entry.textKey) ? 2.5 : 1
        matched++
      }
    }
    if (matched === 0) continue
    if (entry.titleKey === phrase) points += 8
    if (phraseRe?.test(entry.titleKey)) points += 10
    else if (phraseRe?.test(entry.textKey)) points += 8
    // The whole title is in the question: "what is big o notation" → the word "big o".
    const isTitleInQuery = tokens.length > 1 && entry.titleKey.length > 1 && ` ${phrase} `.includes(` ${entry.titleKey} `)
    if (isTitleInQuery) points += 10
    if (entry.kind === 'lesson' || entry.kind === 'section') points += 1
    scored.push({ entry, score: points, matched, titleMatches, isTitleInQuery })
  }
  const best = Math.max(0, ...scored.map((s) => s.matched))
  return scored
    .filter((s) => s.isTitleInQuery || (s.matched === best && (best === tokens.length || best >= 2 || tokens.length <= 2)))
    .sort((a, b) => b.score - a.score)
}

interface SearchOptions {
  courses: SearchCourse[]
  // Shown first.
  activeCourse: string
  // Only this course; null = everything.
  course: string | null
}

export function search(entries: SearchEntry[], query: string, { courses, activeCourse, course }: SearchOptions): SearchResults {
  const tokens = getQueryTokens(query)
  if (tokens.length === 0) return { cards: [], courses: [], notes: [] }
  const toHit = ({ entry }: Scored): SearchHit => ({ entry, snippet: getSnippet(entry.text, tokens) })
  const found = score(
    entries.filter((e) => course === null || e.course === course),
    tokens
  )
  // A word, function or theory card is an answer when it is named; otherwise theory cards that mention it.
  const named = found.filter((s) => isCard(s.entry) && s.titleMatches > 0)
  const cards = named.length > 0 ? named.slice(0, CARD_LIMIT) : found.filter((s) => s.entry.kind === 'theory').slice(0, MENTION_LIMIT)

  const ordered = [...courses].sort((a, b) => Number(b.id === activeCourse) - Number(a.id === activeCourse))
  const results = ordered.flatMap((c) => {
    const byDay = new Map<number | null, Scored[]>()
    for (const s of found) {
      if (s.entry.course !== c.id || isCard(s.entry)) continue
      byDay.set(s.entry.day, [...(byDay.get(s.entry.day) ?? []), s])
    }
    if (byDay.size === 0) return []
    const days = [...byDay.entries()].sort(([, a], [, b]) => b[0].score - a[0].score)
    const titles = new Map(getTrackDays(c.id).map((d) => [d.number, d.title]))
    const shown = course === null ? days.slice(0, DAYS_PER_COURSE) : days
    return [
      {
        course: c,
        dayCount: days.length,
        days: shown.map(([day, hits]) => ({
          day,
          title: day === null ? tr('Not in a day yet') : tr(titles.get(day) ?? ''),
          // The day itself is the header; list it only when nothing inside it matched.
          hits: (hits.length > 1 ? hits.filter((h) => h.entry.kind !== 'day') : hits).slice(0, HITS_PER_DAY).map(toHit),
        })),
      },
    ]
  })
  const notes = found.filter((s) => s.entry.kind === 'note').slice(0, NOTE_LIMIT).map(toHit)
  return { cards: cards.map(toHit), courses: results, notes }
}
