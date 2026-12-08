import { useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import type { RoadmapTab } from '@/components/roadmap/BottomTabBar'
import { getTermMention, getTermPlace } from '@/data/lessons'
import { MAIN_TRACK, getStudyDayByDate, isPlanTrack } from '@/data/roadmap/studyDays'

const STORAGE_KEY = 'roadmap:view'
const TABS: RoadmapTab[] = ['today', 'courses', 'notes']
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/

// Pages of a course. Topics and schedule are Big Tech's only.
export type CourseMode = 'map' | 'topics' | 'schedule' | 'weak'

export interface RoadmapView {
  tab: RoadmapTab
  // Study track shown on Today: the main plan or a private track (see lib/privateTracks.ts).
  track: string
  // Study day open on Today; null = the current day (the first one with work left).
  day: number | null
  // Course open on the Courses tab; null = the list.
  course: string | null
  courseMode: CourseMode
}

const isCourseMode = (value: unknown): value is CourseMode => value === 'map' || value === 'topics' || value === 'schedule' || value === 'weak'

const TRACK_RE = /^[a-z][a-z0-9-]*$/

// The tab, course and page are remembered; Study always reopens on the current day.
function readSaved(): RoadmapView {
  const view: RoadmapView = { tab: 'today', track: MAIN_TRACK, day: null, course: null, courseMode: 'map' }
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : null
    if (typeof parsed !== 'object' || parsed === null) return view
    const { tab, track, courseMode } = parsed as Record<string, unknown>
    if (TABS.includes(tab as RoadmapTab)) view.tab = tab as RoadmapTab
    if (typeof track === 'string' && TRACK_RE.test(track)) view.track = track
    if (isCourseMode(courseMode)) view.courseMode = courseMode
  } catch {
    // Storage can be blocked (private mode); start from today.
  }
  return view
}

const toDayNumber = (value: string | undefined): number | null => {
  const n = Number(value)
  return Number.isInteger(n) && n >= 1 ? n : null
}

export function getViewPath(view: RoadmapView): string {
  switch (view.tab) {
    case 'today': {
      const base = view.track === MAIN_TRACK ? '/roadmap' : `/roadmap/track/${view.track}`
      return view.day === null ? (view.track === MAIN_TRACK ? '/roadmap/today' : base) : `${base}/day/${view.day}`
    }
    case 'courses':
      if (view.course === null) return '/roadmap/courses'
      return view.courseMode === 'weak' || (isPlanTrack(view.course) && view.courseMode !== 'map') ? `/roadmap/courses/${view.course}/${view.courseMode}` : `/roadmap/courses/${view.course}`
    case 'notes':
      return '/roadmap/notes'
  }
}

// `/roadmap` alone or an unknown path falls back to the last view (Today on the current day).
// `/roadmap/today/<date>` is an old link from the calendar plan: it opens the day that date became.
// A private track: `/roadmap/track/<id>` (its current day) and `/roadmap/track/<id>/day/<n>`.
function parseView(pathname: string, last: RoadmapView): RoadmapView {
  const [tab, arg, sub, n] = pathname.split('/').slice(2)
  if (tab === 'track' && arg && TRACK_RE.test(arg)) return { ...last, tab: 'today', track: arg, day: sub === 'day' ? toDayNumber(n) : null }
  if (tab === 'day') return { ...last, tab: 'today', track: MAIN_TRACK, day: toDayNumber(arg) }
  if (tab === 'today') return { ...last, tab, track: MAIN_TRACK, day: arg && DATE_RE.test(arg) ? getStudyDayByDate(arg).number : null }
  // Big Tech became separate courses; its old pages open DSA & Interviews.
  if (tab === 'courses') return { ...last, tab, course: arg === MAIN_TRACK ? 'dsa' : arg && TRACK_RE.test(arg) ? arg : null, courseMode: isCourseMode(sub) ? sub : 'map' }
  // Old tabs: Plan became pages of the Big Tech course, Library became the search.
  if (tab === 'plan') return { ...last, tab: 'courses', course: 'dsa', courseMode: arg === 'schedule' ? 'schedule' : 'topics' }
  if (tab === 'library') return { ...last, tab: 'today', day: null }
  if (tab === 'notes') return { ...last, tab }
  return { ...last, day: null }
}

export const isLessonPath = (pathname: string) => pathname.startsWith('/roadmap/learn/')

// `/roadmap/term/<word>` (a knowledge notification) opens the lesson part that teaches the word, or one that
// mentions it; a word no lesson has yet opens the search on it (state.searchFor, read by RoadmapPage).
function getTermTarget(pathname: string, fallback: string): { path: string; searchFor?: string } | null {
  const match = /^\/roadmap\/term\/([^/]+)/.exec(pathname)
  if (!match) return null
  let term: string
  try {
    term = decodeURIComponent(match[1])
  } catch {
    return { path: fallback }
  }
  const place = getTermPlace(term) ?? getTermMention(term)
  if (!place) return { path: fallback, searchFor: term }
  return { path: `/roadmap/learn/${place.lessonId}${place.anchor ? `#${encodeURIComponent(place.anchor)}` : ''}` }
}

/*
  The URL holds the open view: /roadmap/today (the current study day), /roadmap/day/12,
  /roadmap/track/<id>[/day/<n>] (a private track),
  /roadmap/courses[/<id>[/topics|schedule]], /roadmap/notes. While a lesson (/roadmap/learn/:id) is open, the last view is kept for the side
  panel and for "back". The last view is also saved, so opening /roadmap (the PWA start) returns to it.
*/
export function useRoadmapRoute() {
  const location = useLocation()
  const navigate = useNavigate()
  const lastRef = useRef<RoadmapView | null>(null)
  if (lastRef.current === null) lastRef.current = readSaved()
  const isLesson = isLessonPath(location.pathname)
  const view = isLesson ? lastRef.current : parseView(location.pathname, lastRef.current)
  const path = getViewPath(view)

  useEffect(() => {
    if (isLesson) return
    const termTarget = getTermTarget(location.pathname, path)
    if (termTarget) {
      navigate(termTarget.path, { replace: true, state: termTarget.searchFor ? { searchFor: termTarget.searchFor } : null })
      return
    }
    lastRef.current = view
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...view, day: null, course: null }))
    } catch {
      // Storage can be blocked (private mode); the view just won't be remembered.
    }
    if (location.pathname !== path) navigate(path + location.hash, { replace: true })
    // `path` captures every field of `view`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLesson, path, location.pathname, location.hash, navigate])

  // Same view (another day on Study, another page of a course) replaces the history entry;
  // another tab or course page, or leaving a lesson, adds one so Back returns.
  function goTo(next: Partial<RoadmapView>, options: { hash?: string; replace?: boolean } = {}) {
    const target = { ...view, ...next }
    const replace = options.replace ?? (!isLesson && target.tab === view.tab && target.course === view.course)
    navigate(getViewPath(target) + (options.hash ? `#${options.hash}` : ''), { replace })
  }

  return { ...view, viewPath: path, goTo }
}
