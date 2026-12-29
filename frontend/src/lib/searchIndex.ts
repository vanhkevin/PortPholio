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
import { LESSON_TICKETS } from '@/data/lessons/tickets'
import { GLOSSARY } from '@/data/lessons/glossary'
import type { Lesson, LessonTest } from '@/data/lessons/types'
import { PYTHON_REFERENCE, type ReferenceItem } from '@/data/reference/python'
import { CATEGORY_REFERENCES, CS_REFERENCES, PYTHON_REFERENCES, SD_REFERENCES } from '@/data/roadmap/references'
import { AI_REFERENCES, CAREER_REFERENCES } from '@/data/roadmap/practicalReferences'
import { MAIN_TRACK, formatPlanDay, getStudyDayByDate, getTrackDays, isPlanTrack, type PlanTrack } from '@/data/roadmap/studyDays'
import type { TaskReference } from '@/data/roadmap/types'
import { removeAccents, toKey } from '@/lib/normalize'
import { findInKey, findInText, parseQuery, type SearchQuery, type SearchTerm } from '@/lib/searchQuery'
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
  // `toKey` of the title and of title + text, and the same without accents.
  titleKey: string
  titlePlain: string
  textKey: string
  textPlain: string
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
  // The words as they stand in the entry, to look for on the page it opens ('' = go to its anchor).
  find: string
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
  // What to mark in titles and snippets.
  terms: SearchTerm[]
  // The query with its typing mistakes corrected; null when nothing was corrected.
  corrected: string | null
}

type EntryInput = Omit<SearchEntry, 'titleKey' | 'titlePlain' | 'textKey' | 'textPlain'> & { aliases?: string }

function toEntry({ aliases, ...input }: EntryInput): SearchEntry {
  const titleKey = toKey(`${input.title} ${aliases ?? ''}`)
  const textKey = toKey(`${input.title} ${aliases ?? ''} ${input.text}`)
  return { ...input, titleKey, titlePlain: removeAccents(titleKey), textKey, textPlain: removeAccents(textKey) }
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
    ...(ref.quiz ?? []).map((q) => q.question),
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
  const ticket = LESSON_TICKETS[lesson.id]
  if (ticket) add('mission', ticket.id, ticket.title, tr('Ticket · {0}', lesson.title), LESSON_ANCHORS.ticket, toPlainText(ticket.story))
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

// A short piece of the text around the first match.
function getSnippet(text: string, at: number): string {
  let start = Math.max(0, at - 50)
  if (start > 0) start = text.indexOf(' ', start) + 1
  const end = Math.min(text.length, at + 110)
  return `${start > 0 ? '…' : ''}${text.slice(start, end).trim()}${end < text.length ? '…' : ''}`
}

const CARD_LIMIT = 4
const MENTION_LIMIT = 2
const HITS_PER_DAY = 4
const DAYS_PER_COURSE = 4
const TOPIC_DAYS_PER_COURSE = 8
const NOTE_LIMIT = 6
// Entries far below the best one are left out.
const MIN_SHARE_OF_BEST = 0.2
const MIN_CARD_SHARE = 0.4
const MIN_COVERAGE = 0.6
// How much of the query a card must have in its name to be shown as the answer.
const MIN_CARD_COVERAGE = 0.4
// How much the best day, the second and the third say about how well a course fits.
const DAY_WEIGHTS = [1, 0.3, 0.3]
// Another course goes above the one being studied only when it fits the query clearly better.
const ACTIVE_COURSE_BONUS = 1.1

const KIND_BONUS: Partial<Record<SearchKind, number>> = { word: 2, lesson: 1.5, section: 1, test: -1 }

interface Scored {
  entry: SearchEntry
  score: number
  // The part of the query found in the entry, and in its title (0 to 1; rare words count more).
  coverage: number
  titleCoverage: number
  isTitleInQuery: boolean
  // Best matching term, for the snippet.
  terms: SearchTerm[]
}

// Every part of the query is looked for in the title and the text. Rare words weigh more than common
// ones, and words that stand next to each other in the query should do so in the text too.
function score(entries: SearchEntry[], query: SearchQuery): Scored[] {
  const { units } = query
  const matches = units.map((unit) =>
    entries.map((entry) => {
      let points = 0
      let isInTitle = false
      let best: SearchTerm | null = null
      for (const term of unit.terms) {
        const title = findInKey(entry.titleKey, entry.titlePlain, term)
        // A subject is looked for in names only: its parts are mentioned everywhere.
        if (term.isTopic) {
          if (title.count > 0 && 10 * term.factor > points) {
            points = 10 * term.factor
            best = term
          }
          continue
        }
        const text = title.count > 0 ? title : findInKey(entry.textKey, entry.textPlain, term)
        if (text.count === 0) continue
        const value =
          title.count > 0
            ? (title.isWhole ? 10 : 6) * (0.8 + (0.2 * term.key.length) / Math.max(term.key.length, entry.titleKey.length)) + (entry.titleKey === term.key ? 6 : 0)
            : (text.isWhole ? 2.5 : 1) + Math.min(text.count - 1, 4) * 0.25
        if (value * term.factor > points) {
          points = value * term.factor
          best = term
        }
        if (title.count > 0) isInTitle = true
      }
      return { points, isInTitle, best }
    })
  )
  const weights = matches.map((m) => {
    const found = m.filter((x) => x.points > 0).length
    return found === 0 ? 0 : Math.log(1 + entries.length / found)
  })
  const total = weights.reduce((a, b) => a + b, 0)
  if (total === 0) return []

  const scored: Scored[] = []
  entries.forEach((entry, e) => {
    let points = 0
    let found = 0
    let inTitle = 0
    const terms: SearchTerm[] = []
    units.forEach((_, u) => {
      const match = matches[u][e]
      if (!match.best) return
      points += weights[u] * match.points
      found += weights[u]
      if (match.isInTitle) inTitle += weights[u]
      terms.push(match.best)
    })
    // The whole title is in the question: "what is big o notation" → the word "big o".
    const isTitleInQuery = entry.kind === 'word' && query.key.includes(' ') && entry.titleKey.length > 1 && ` ${query.key} `.includes(` ${entry.titleKey} `)
    if (terms.length === 0 && !isTitleInQuery) return
    const coverage = found / total
    let value = (points / total) * coverage
    if (units.length > 1) {
      const pairs = query.pairs.filter((pair) => findInKey(entry.textKey, entry.textPlain, pair).count > 0)
      if (pairs.length > 0) {
        terms.unshift(...pairs)
        value *= 1 + (0.6 * pairs.length) / query.pairs.length
      } else if (terms.length > 1) value *= query.isAccented ? 0.35 : 0.6
    }
    if (isTitleInQuery) value += 10
    // Weak matches do not get the bonus: a lesson must not win by being a lesson.
    if (value > 1) value += KIND_BONUS[entry.kind] ?? 0
    scored.push({ entry, score: value, coverage, titleCoverage: inTitle / total, isTitleInQuery, terms })
  })
  const bestCoverage = Math.max(0, ...scored.map((s) => s.coverage))
  const kept = scored.filter((s) => s.isTitleInQuery || s.coverage >= bestCoverage * MIN_COVERAGE)
  // Cards have their own limit: a word named in the query must not push out the lessons about it.
  const bestScore = Math.max(0, ...kept.filter((s) => s.entry.card === undefined).map((s) => s.score))
  return kept.filter((s) => s.score >= bestScore * MIN_SHARE_OF_BEST).sort((a, b) => b.score - a.score)
}

function toHit({ entry, terms }: Scored): SearchHit {
  const flat = entry.text.normalize('NFC').replace(/\s+/g, ' ')
  const title = entry.title.normalize('NFC')
  for (const term of terms) {
    const [range] = findInText(flat, [term])
    if (range) return { entry, snippet: getSnippet(flat, range[0]), find: flat.slice(range[0], range[1]) }
  }
  const [inTitle] = findInText(title, terms)
  return { entry, snippet: null, find: inTitle ? title.slice(inTitle[0], inTitle[1]) : '' }
}

function toCard(scored: Scored): SearchHit {
  // A word opens at the place that explains it; a theory card is found by its name on the day's page.
  return { entry: scored.entry, snippet: null, find: scored.entry.kind === 'theory' ? scored.entry.title : '' }
}

function getUniqueCards(found: Scored[], limit: number): Scored[] {
  const titles = new Set<string>()
  return found.filter((s) => !titles.has(s.entry.titleKey) && Boolean(titles.add(s.entry.titleKey))).slice(0, limit)
}

interface SearchOptions {
  courses: SearchCourse[]
  // Shown first, unless another course fits much better.
  activeCourse: string
  // Only this course; null = everything.
  course: string | null
}

export function search(entries: SearchEntry[], input: string, { courses, activeCourse, course }: SearchOptions): SearchResults {
  const query = parseQuery(input, entries)
  const empty: SearchResults = { cards: [], courses: [], notes: [], terms: query.terms, corrected: query.corrected }
  if (query.units.length === 0) return empty
  const found = score(course === null ? entries : entries.filter((e) => e.course === course), query)

  // A word, function or theory card is an answer when it is named in the query.
  const named = found.filter((s) => s.entry.card !== undefined && (s.isTitleInQuery || s.titleCoverage >= MIN_CARD_COVERAGE))
  const cards = getUniqueCards(
    named.filter((s) => s.score >= named[0].score * MIN_CARD_SHARE),
    CARD_LIMIT
  )
  const cardEntries = new Set(cards.map((s) => s.entry))
  const cardTitles = new Set(cards.map((s) => s.entry.titleKey))
  // Theory cards that only mention the words are listed under their day.
  const isListed = ({ entry }: Scored) => entry.card === undefined || (entry.kind === 'theory' && entry.day !== null && !cardEntries.has(entry) && !cardTitles.has(entry.titleKey))

  const dayLimit = course !== null ? Infinity : query.isTopic ? TOPIC_DAYS_PER_COURSE : DAYS_PER_COURSE
  const results = courses
    .flatMap((c) => {
      const byDay = new Map<number | null, Scored[]>()
      for (const s of found) {
        if (s.entry.course !== c.id || !isListed(s)) continue
        byDay.set(s.entry.day, [...(byDay.get(s.entry.day) ?? []), s])
      }
      if (byDay.size === 0) return []
      const days = [...byDay.entries()].sort(([, a], [, b]) => b[0].score - a[0].score)
      const titles = new Map(getTrackDays(c.id).map((d) => [d.number, d.title]))
      return [
        {
          course: c,
          best: DAY_WEIGHTS.reduce((sum, weight, i) => sum + weight * (days[i]?.[1][0].score ?? 0), 0) * (c.id === activeCourse ? ACTIVE_COURSE_BONUS : 1),
          dayCount: days.length,
          days: days.slice(0, dayLimit).map(([day, hits]) => ({
            day,
            title: day === null ? tr('Not in a day yet') : tr(titles.get(day) ?? ''),
            // The day itself is the header; list it only when nothing inside it matched.
            hits: (hits.length > 1 ? hits.filter((h) => h.entry.kind !== 'day') : hits).slice(0, HITS_PER_DAY).map(toHit),
          })),
        },
      ]
    })
    .sort((a, b) => b.best - a.best)
    .map(({ course: c, days, dayCount }) => ({ course: c, days, dayCount }))
  const notes = found.filter((s) => s.entry.kind === 'note').slice(0, NOTE_LIMIT).map(toHit)
  // Nothing to open: show the cards that mention the words instead of an empty page.
  const isEmpty = cards.length === 0 && results.length === 0 && notes.length === 0
  const shownCards = isEmpty ? getUniqueCards(found, MENTION_LIMIT) : cards
  return { ...empty, cards: shownCards.map(toCard), courses: results, notes }
}
