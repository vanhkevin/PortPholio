import { LESSON_BY_ID, LESSON_TESTS } from '../lessons'
import { WEEKS } from './plan'
import type { RoadmapTask, RoadmapWeek } from './types'
import { tr } from '@/lib/i18n'

// The plan as numbered study days (Day 1, Day 2, …) instead of calendar dates. The learner goes at
// their own pace: "Today" is the first day with something left to do.
//
// Each day holds about 1–3 hours. Calendar days of the plan (still the source of the order, the
// task ids and the week tests) are packed in order within each week: a day keeps one topic when it
// can, and light days (a few problems, a review) are joined with their neighbours. A calendar day is
// never split, so task ids, notes and saved answers keep working.

export const DAY_MAX_MINUTES = 180
const DAY_MIN_MINUTES = 60

export interface StudyDay {
  // 'bigtech' for the main plan, or the id of a private track.
  track: string
  number: number
  // Stable key: the first calendar date packed into this day (notes and resources are saved under it).
  key: string
  // Every calendar date packed into this day, in order.
  dates: string[]
  // What is learned: lesson titles, NeetCode categories, the test… joined with " · ".
  title: string
  topics: string[]
  minutes: number
  tasks: RoadmapTask[]
  week: RoadmapWeek
}

// Optional tasks ("Optional: …", "HPBN: Optional: …") add no time and never hold a day open.
export const isRequiredTask = (task: RoadmapTask) => !/(^|: )Optional[: ]/.test(task.title)

const PROBLEM_MINUTES = { easy: 20, medium: 35, hard: 50 } as const

// Rough study time of one task, used only to pack days.
export function estimateMinutes(task: RoadmapTask): number {
  if (!isRequiredTask(task)) return 0
  if (task.title.startsWith('Lesson:')) {
    const lesson = task.lessonId ? LESSON_BY_ID.get(task.lessonId) : undefined
    return lesson ? lesson.minutes + (LESSON_TESTS[lesson.id] ? 30 : 0) : 75
  }
  if (task.difficulty) return PROBLEM_MINUTES[task.difficulty]
  if (task.isWeekTest) return task.title.startsWith('Month') ? 75 : 45
  return 30
}

function getTopic(task: RoadmapTask): string {
  if (task.title.startsWith('Lesson:')) return task.title.slice('Lesson:'.length).trim()
  if (task.category) return task.category
  if (task.isWeekTest) return task.title.startsWith('Month') ? 'Month test' : 'Week test'
  if (task.kind === 'review' || /^(redo|timed) /i.test(task.title)) return 'Review'
  if (task.reference) return task.reference.title
  return task.title.replace(/^(Read|Optional|HPBN|Watch|Build|Write):\s*/i, '')
}

function getTopics(tasks: RoadmapTask[]): string[] {
  const required = tasks.filter(isRequiredTask)
  return [...new Set((required.length > 0 ? required : tasks).map(getTopic))]
}

interface Chunk {
  dates: string[]
  tasks: RoadmapTask[]
  minutes: number
  topics: string[]
}

function packWeek(week: RoadmapWeek): Chunk[] {
  const chunks: Chunk[] = []
  for (const day of week.days) {
    if (day.tasks.length === 0) continue
    const minutes = day.tasks.reduce((sum, t) => sum + estimateMinutes(t), 0)
    const topics = getTopics(day.tasks)
    const last = chunks[chunks.length - 1]
    const isSameTopic = Boolean(last) && topics.every((t) => last.topics.includes(t))
    if (last && last.minutes + minutes <= DAY_MAX_MINUTES && (isSameTopic || last.minutes < DAY_MIN_MINUTES || minutes === 0)) {
      last.dates.push(day.date)
      last.tasks.push(...day.tasks)
      last.minutes += minutes
      last.topics = [...new Set([...last.topics, ...topics])]
    } else {
      chunks.push({ dates: [day.date], tasks: [...day.tasks], minutes, topics })
    }
  }
  return chunks
}

function buildStudyDays(): StudyDay[] {
  const days: StudyDay[] = []
  for (const week of WEEKS) {
    for (const chunk of packWeek(week)) {
      const last = days[days.length - 1]
      // Only optional tasks (a holiday catch-up): they join the day before instead of making a day.
      if (chunk.minutes === 0 && last) {
        last.dates.push(...chunk.dates)
        last.tasks.push(...chunk.tasks)
        continue
      }
      days.push({ track: MAIN_TRACK, number: days.length + 1, key: chunk.dates[0], dates: chunk.dates, title: chunk.topics.map((topic) => tr(topic)).join(' · '), topics: chunk.topics, minutes: chunk.minutes, tasks: chunk.tasks, week })
    }
  }
  return days
}

export const MAIN_TRACK = 'bigtech'
export const STUDY_DAYS: StudyDay[] = buildStudyDays()

// Days of every track: the main plan, plus private tracks once they are loaded.
const TRACK_DAYS = new Map<string, StudyDay[]>([[MAIN_TRACK, STUDY_DAYS]])

export const getTrackDays = (track: string): StudyDay[] => TRACK_DAYS.get(track) ?? STUDY_DAYS

export const STUDY_DAY_COUNT = STUDY_DAYS.length
const BY_DATE = new Map(STUDY_DAYS.flatMap((d) => d.dates.map((date) => [date, d] as const)))
const BY_TASK = new Map(STUDY_DAYS.flatMap((d) => d.tasks.map((t) => [t.id, d] as const)))

// A private track (loaded for the owner at run time) joins the lookups above.
export function registerTrackDays(track: string, days: StudyDay[]) {
  TRACK_DAYS.set(track, days)
  for (const day of days) for (const task of day.tasks) BY_TASK.set(task.id, day)
}

export const getStudyDay = (number: number, days: StudyDay[] = STUDY_DAYS): StudyDay | undefined => days.find((d) => d.number === number)

// The study day a calendar date of the plan was packed into (old links, notes, search results). A
// date before or after the plan maps to the first or last day; a date with no tasks, to the next day.
export function getStudyDayByDate(date: string): StudyDay {
  const exact = BY_DATE.get(date)
  if (exact) return exact
  return STUDY_DAYS.find((d) => d.key > date) ?? STUDY_DAYS[STUDY_DAYS.length - 1]
}

export const getStudyDayOfTask = (taskId: string): StudyDay | undefined => BY_TASK.get(taskId)

// Days of the whole plan in a week (the Progress page).
export const getWeekDays = (week: RoadmapWeek): StudyDay[] => STUDY_DAYS.filter((d) => d.week.id === week.id)

/*
  Big Tech is studied as four courses. The whole plan (STUDY_DAYS, MAIN_TRACK) stays underneath: its
  calendar dates, task ids, notes and the Topics and Progress pages. Each course takes its own tasks
  from every day of the plan, in order, and numbers its days from 1. A day of the plan can so become
  Day 3 of Python and Day 1 of DSA; notes stay on the plan's dates and show on both.
*/
export const PLAN_TRACKS = ['python', 'dsa', 'systems', 'ai', 'cyber'] as const
export type PlanTrack = (typeof PLAN_TRACKS)[number]
export const PLAN_TRACK_NAMES: Record<PlanTrack, string> = { python: 'Python', dsa: 'DSA', systems: 'Systems', ai: 'AI', cyber: 'Cyber' }
export const isPlanTrack = (track: string): track is PlanTrack => (PLAN_TRACKS as readonly string[]).includes(track)

// Reviews and checkpoints about systems go with System Design; other reviews, mock interviews and career
// tasks with DSA & Interviews. A week quiz (questions from the week's lessons) goes with the course that
// has most of those lessons.
const SYSTEMS_REVIEW = /system design|URL|thread|load balancer|\bCS\b/i

function getKindTrack(task: RoadmapTask): PlanTrack {
  if (task.kind === 'python') return 'python'
  if (task.kind === 'ai') return 'ai'
  if (task.kind === 'security') return 'cyber'
  if (task.kind === 'sd' || task.kind === 'cs') return 'systems'
  if (task.kind === 'review' && !task.isWeekTest && SYSTEMS_REVIEW.test(task.title)) return 'systems'
  return 'dsa'
}

function getQuizTrack(week: RoadmapWeek): PlanTrack {
  const count = new Map<PlanTrack, number>()
  for (const day of week.days) {
    for (const task of day.tasks) if (task.title.startsWith('Lesson:')) count.set(getKindTrack(task), (count.get(getKindTrack(task)) ?? 0) + 1)
  }
  return [...count].sort((x, y) => y[1] - x[1])[0]?.[0] ?? 'dsa'
}

const getPlanTrack = (task: RoadmapTask, week: RoadmapWeek): PlanTrack =>
  task.isWeekTest && !/mock/i.test(task.title) ? getQuizTrack(week) : getKindTrack(task)

function buildPlanDays(track: PlanTrack): StudyDay[] {
  const days: StudyDay[] = []
  for (const day of STUDY_DAYS) {
    const tasks = day.tasks.filter((t) => getPlanTrack(t, day.week) === track)
    // Only optional tasks: they join the course's day before instead of making a day.
    if (!tasks.some(isRequiredTask)) {
      if (tasks.length > 0 && days.length > 0) days[days.length - 1].tasks.push(...tasks)
      continue
    }
    const topics = getTopics(tasks)
    days.push({ ...day, track, number: days.length + 1, tasks, topics, title: topics.map((topic) => tr(topic)).join(' · '), minutes: tasks.reduce((sum, t) => sum + estimateMinutes(t), 0) })
  }
  return days
}

const PLAN_BY_TASK = new Map<string, StudyDay>()
for (const track of PLAN_TRACKS) {
  const days = buildPlanDays(track)
  TRACK_DAYS.set(track, days)
  for (const day of days) for (const task of day.tasks) PLAN_BY_TASK.set(task.id, day)
}

export const getPlanDayOfTask = (taskId: string): StudyDay | undefined => PLAN_BY_TASK.get(taskId)

// A day of the whole plan (Topics, Progress, notes, old links) as a course day: the day its first
// required task (or the first task that `pick` wants) went to.
export function getPlanDay(planDay: StudyDay, pick?: (task: RoadmapTask) => boolean): StudyDay {
  const task = (pick && planDay.tasks.find(pick)) ?? planDay.tasks.find(isRequiredTask) ?? planDay.tasks[0]
  return (task && PLAN_BY_TASK.get(task.id)) ?? planDay
}

// "DSA Day 5".
export function formatPlanDay(planDay: StudyDay, pick?: (task: RoadmapTask) => boolean): string {
  const day = getPlanDay(planDay, pick)
  return isPlanTrack(day.track) ? tr('{0} Day {1}', PLAN_TRACK_NAMES[day.track], day.number) : tr('Day {0}', day.number)
}

export interface TrackModule {
  week: RoadmapWeek
  // 1-based position in the track.
  number: number
  days: StudyDay[]
}

// Private track modules are titled "Module 3 · Tax"; the map already shows the number.
export const getModuleTitle = (label: string): string => label.replace(/^Module \d+ · /, '')

// The weeks (main plan) or modules (private tracks) of a track, in order, with their days.
export function getTrackModules(track: string): TrackModule[] {
  const modules: TrackModule[] = []
  for (const day of getTrackDays(track)) {
    const last = modules[modules.length - 1]
    if (last && last.week.id === day.week.id) last.days.push(day)
    else modules.push({ week: day.week, number: modules.length + 1, days: [day] })
  }
  return modules
}

// The first day with a required task not done yet; the last day once everything is done.
export function getCurrentDay(doneIds: Set<string>, days: StudyDay[] = STUDY_DAYS): StudyDay {
  return days.find((d) => d.tasks.some((t) => isRequiredTask(t) && !doneIds.has(t.id))) ?? days[days.length - 1]
}

// "Day 12" or "Days 12–15".
export function formatDayRange(from: number, to: number): string {
  return from === to ? tr('Day {0}', from) : tr('Days {0}–{1}', from, to)
}

export function formatStudyTime(minutes: number): string {
  if (minutes < 60) return tr('~{0} min', Math.max(minutes, 15))
  const hours = Math.round((minutes / 60) * 2) / 2
  return tr('~{0} h', hours % 1 === 0 ? hours : hours.toFixed(1))
}

export type DayState = 'none' | 'partial' | 'done'

export function getDayState(day: StudyDay, doneIds: Set<string>): DayState {
  const required = day.tasks.filter(isRequiredTask)
  if (required.length > 0 && required.every((t) => doneIds.has(t.id))) return 'done'
  return day.tasks.some((t) => doneIds.has(t.id)) ? 'partial' : 'none'
}

// Share of the track's required tasks that are done, 0–100.
export function getTrackPercent(track: string, doneIds: Set<string>): number {
  const required = getTrackModules(track).flatMap((m) => m.days.flatMap((d) => d.tasks.filter(isRequiredTask)))
  if (required.length === 0) return 0
  return Math.round((required.filter((t) => doneIds.has(t.id)).length / required.length) * 100)
}
