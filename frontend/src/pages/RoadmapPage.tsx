import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { Search, Timer, UserRound } from 'lucide-react'
import { format, parseISO } from 'date-fns'
import { cn } from '@/lib/utils'
import { FocusSheet } from '@/components/roadmap/FocusSheet'
import { DesktopSidebar } from '@/components/roadmap/DesktopSidebar'
import { Sheet } from '@/components/roadmap/Sheet'
import { SidePanel, type SideTool } from '@/components/roadmap/SidePanel'
import { JOURNEY_COURSES } from '@/data/course'
import { LessonStepsPanel } from '@/components/learn/LessonStepper'
import { LessonView } from '@/components/learn/LessonView'
import type { LessonFindRequest } from '@/components/learn/LessonFind'
import { flashFirstMatch } from '@/lib/textHighlight'
import { ReviewDeckProvider } from '@/components/learn/ReviewDeckContext'
import { SelectionTranslator } from '@/components/learn/SelectionTranslator'
import { LessonOutlinePanel, scrollToAnchor } from '@/components/learn/LessonOutline'
import { SearchDialog } from '@/components/roadmap/SearchDialog'
import type { SearchEntry } from '@/lib/searchIndex'
import { LESSON_BY_ID, LESSON_TESTS, TICKET_ITEM, isLessonTestPassed } from '@/data/lessons'
import { isModuleTestId } from '@/lib/moduleTests'
import { WEEK_TEST_LESSON, getDayMockTest, isMockPassed, isTaskLocked } from '@/lib/testGate'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { useLessonProgress, useMarkExercisePassed, useSaveCode, useSavedCode } from '@/hooks/useLessonData'
import { formatClock, useFocusTimer } from '@/hooks/useFocusTimer'
import { useCompleteReview, useRoadmapReviews, useScheduleReviews, useUnscheduleReviews, type RoadmapReview } from '@/hooks/useRoadmapReviews'
import { useAddSession, useStudySessions } from '@/hooks/useStudySessions'
import type { RoadmapTask } from '@/data/roadmap/types'
import { AccountSheet } from '@/components/roadmap/AccountSheet'
import { LangToggle } from '@/components/roadmap/LangToggle'
import { BottomTabBar, type RoadmapTab } from '@/components/roadmap/BottomTabBar'
import { CoursesView } from '@/components/roadmap/CoursesView'
import { NotesView } from '@/components/roadmap/NotesView'
import { PlanView } from '@/components/roadmap/PlanView'
import { TodayView } from '@/components/roadmap/TodayView'
import { NEETCODE_150_TOTAL } from '@/data/roadmap/neetcode'
import { useOwnerSession } from '@/hooks/useOwnerSession'
import { useChallengeGate } from '@/hooks/useChallengeGate'
import { useLessonSteps } from '@/hooks/useLessonSteps'
import { useStudyTime, useStudyTimeTracking } from '@/hooks/useStudyTime'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useRoadmapRoute } from '@/hooks/useSavedView'
import { useScrollMemory } from '@/hooks/useScrollMemory'
import { getCourses } from '@/data/courses'
import { useRoadmapNotes } from '@/hooks/useRoadmapNotes'
import { useRoadmapProgress, useToggleTask } from '@/hooks/useRoadmapProgress'
import { useRoadmapResources } from '@/hooks/useRoadmapResources'
import { MAIN_TRACK, STUDY_DAYS, getCurrentDay, getPlanDay, getPlanDayOfTask, getStudyDay, getStudyDayByDate, getStudyDayOfTask, getTrackDays, isPlanTrack, type StudyDay } from '@/data/roadmap/studyDays'
import { usePrivateTracks } from '@/lib/privateTracks'
import {
  TASK_BY_ID,
  getActivityDates,
  getNeetCodeSolved,
  getStreak,
  getTodayIso,
} from '@/lib/roadmapStats'
import { isRestingBefore, lessonReadKey } from '@/lib/nextStep'
import { EASE_OUT, SPRING } from '@/lib/motion'
import { tr } from '@/lib/i18n'

// Courses where trying Python next to the lesson helps.
const CODE_COURSES = new Set(['python', 'dsa', 'ai'])

const TOOL_TITLE: Record<SideTool, string> = { notes: 'Notes', resources: 'Resources', scratchpad: 'Scratchpad' }

// Data updated after this moment came from the server in this page session.
const PAGE_LOADED_AT = Date.now()

export default function RoadmapPage() {
  useDocumentTitle(tr('Road to Big Tech · Study plan'))
  const today = getTodayIso()
  const { tab, track: routeTrack, day: routeDay, course: routeCourse, courseMode, viewPath, goTo } = useRoadmapRoute()
  const [isAccountOpen, setIsAccountOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const { session, isReady: isSessionReady, isOwner, signInWithGoogle, signOut } = useOwnerSession()
  // Owner-only tracks, loaded from the database (their content is not in the app's code).
  const privateTracks = usePrivateTracks(isOwner)
  const { data: rows = [], isError } = useRoadmapProgress()
  const isSignedIn = Boolean(session)
  const notesQuery = useRoadmapNotes(isSignedIn)
  const resourcesQuery = useRoadmapResources(isSignedIn)
  const toggle = useToggleTask()
  const reviewsQuery = useRoadmapReviews(isOwner)
  const scheduleReviews = useScheduleReviews()
  const unscheduleReviews = useUnscheduleReviews()
  const completeReview = useCompleteReview()
  const { data: sessions = [] } = useStudySessions()
  const addSession = useAddSession()
  const focus = useFocusTimer()
  const [openTool, setOpenTool] = useState<SideTool | null>(null)
  const closeTool = useCallback(() => setOpenTool(null), [])
  const [isFocusOpen, setIsFocusOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  // Section to scroll to once a lesson opened from search has rendered.
  const [pendingAnchor, setPendingAnchor] = useState<string | null>(null)
  // Opening a search result: where to look for the words that were searched.
  const [lessonFind, setLessonFind] = useState<LessonFindRequest | null>(null)
  const [dayFind, setDayFind] = useState<{ id: number; query: string } | null>(null)
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const location = useLocation()
  // A knowledge notification for a word no lesson teaches yet opens the search on it, once per visit.
  const searchFor = (location.state as { searchFor?: string } | null)?.searchFor ?? ''
  const [searchedKey, setSearchedKey] = useState<string | null>(null)
  if (searchFor && searchedKey !== location.key) {
    setSearchedKey(location.key)
    setIsSearchOpen(true)
  }
  const navigate = useNavigate()
  // Lesson progress and answers are saved per account; tasks, notes and files stay owner-only.
  const userId = session?.user.id
  useStudyTimeTracking(isSessionReady ? userId : undefined)
  const studyTime = useStudyTime(userId)
  const canSaveAnswers = Boolean(userId)
  const lessonProgress = useLessonProgress(userId)
  const savedCodeQuery = useSavedCode(userId)
  const markPassed = useMarkExercisePassed(userId)
  const saveCode = useSaveCode(userId)
  // Tests and flashcards start from this account's latest server copy, not from the copy stored on
  // this device (it may be older than what another device saved). Offline, the stored copy is used.
  // ("Fetched in this page session" = updated after the page loaded; the stored copy has updatedAt 0.)
  const isOffline = typeof navigator !== 'undefined' && !navigator.onLine
  const isFresh = (query: { isSuccess: boolean; dataUpdatedAt: number }) => query.isSuccess && (query.dataUpdatedAt >= PAGE_LOADED_AT || isOffline)
  const isAnswersReady = !canSaveAnswers || (isFresh(lessonProgress) && isFresh(savedCodeQuery))
  // Loading failed (and is not retrying): show a message with a retry button instead of a skeleton.
  const isAnswersFailed =
    canSaveAnswers && !isAnswersReady && (lessonProgress.isError || savedCodeQuery.isError) && !lessonProgress.isFetching && !savedCodeQuery.isFetching
  const retryAnswers = () => {
    void lessonProgress.refetch()
    void savedCodeQuery.refetch()
  }

  const lessonId = /^\/roadmap\/learn\/([^/]+)/.exec(location.pathname)?.[1]
  const lesson = lessonId ? LESSON_BY_ID.get(lessonId) : undefined
  // Only dedicated lesson tasks can be ticked from the lesson page; a problem or reading task
  // that merely links to a lesson keeps its own checkbox.
  const openedTaskId = (location.state as { taskId?: string } | null)?.taskId
  const lessonTask =
    (openedTaskId ? TASK_BY_ID.get(openedTaskId) : undefined) ?? [...TASK_BY_ID.values()].find((t) => t.lessonId === lessonId && t.title.startsWith('Lesson:'))
  const isFromApp = Boolean((location.state as { isFromApp?: boolean } | null)?.isFromApp)
  const lessonTaskId = lessonTask?.title.startsWith('Lesson:') ? lessonTask.id : null

  const doneIds = useMemo(() => new Set(rows.map((r) => r.task_id)), [rows])
  const passedItems = useMemo(() => lessonProgress.data ?? new Set<string>(), [lessonProgress.data])
  const savedCode = useMemo(() => savedCodeQuery.data ?? new Map<string, string>(), [savedCodeQuery.data])
  const activity = useMemo(() => getActivityDates(rows.map((r) => r.completed_at)), [rows])
  const solved = getNeetCodeSolved(doneIds)
  const streak = getStreak(activity)
  const minutesByDay = useMemo(() => {
    const map = new Map<string, number>()
    for (const s of sessions) map.set(s.day, (map.get(s.day) ?? 0) + s.minutes)
    return map
  }, [sessions])
  // Self-paced: the current day is the first one with work left, whatever the calendar says.
  const mainCurrentDay = useMemo(() => getCurrentDay(doneIds), [doneIds])
  // /roadmap/today (no course in the URL) opens the course of the next thing in the plan; an old link
  // to a day of the whole plan (/roadmap/day/<n>, /roadmap/today/<date>) opens the course day it became.
  const legacyDay = routeTrack === MAIN_TRACK && routeDay !== null ? getPlanDay(STUDY_DAYS[Math.min(routeDay, STUDY_DAYS.length) - 1]) : null
  const track = routeTrack === MAIN_TRACK ? (legacyDay ?? getPlanDay(mainCurrentDay)).track : routeTrack
  const activeTrack = privateTracks.data?.find((t) => t.id === track)
  // A private track in the URL while the session or the track is still loading.
  const isTrackLoading = !isPlanTrack(track) && !activeTrack && (!isSessionReady || (isOwner && privateTracks.isLoading))
  const trackDays = activeTrack?.days ?? getTrackDays(isPlanTrack(track) ? track : 'dsa')
  const currentDay = useMemo(() => getCurrentDay(doneIds, trackDays), [doneIds, trackDays])
  const selectedDay = legacyDay ?? (routeDay !== null ? getStudyDay(Math.min(routeDay, trackDays.length), trackDays) : undefined) ?? currentDay
  // Private courses only for the signed-in owner (the query keeps its data after signing out).
  const courses = useMemo(() => getCourses(isOwner ? (privateTracks.data ?? []) : []), [isOwner, privateTracks.data])
  const isResting = useMemo(() => {
    const doneToday = new Set(rows.filter((r) => format(parseISO(r.completed_at), 'yyyy-MM-dd') === today).map((r) => r.task_id))
    return isRestingBefore(currentDay, trackDays, doneIds, doneToday)
  }, [rows, today, currentDay, trackDays, doneIds])
  // Notes and files are saved under a calendar date of the main plan; private tracks have none.
  const studyTools: SideTool[] = [
    ...(isPlanTrack(selectedDay.track) && isSignedIn ? (['notes', 'resources'] as const) : []),
    ...(isDesktop && CODE_COURSES.has(selectedDay.track) ? (['scratchpad'] as const) : []),
  ]
  // A lesson of a private track opened before the track has loaded.
  const isLessonLoading = Boolean(lessonId) && !lesson && (!isSessionReady || (isOwner && privateTracks.isLoading))
  const scrollToTopNext = useScrollMemory({ lessonId: lesson?.id, viewPath, tab, hasHash: location.hash !== '' })
  const runningTask = focus.timer?.taskId ? TASK_BY_ID.get(focus.timer.taskId) : undefined

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 3500)
    return () => clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    if (isError) setToast(tr('Could not load progress.'))
  }, [isError])

  // A private track that this account cannot read (signed out, another account, removed): main plan.
  useEffect(() => {
    if (routeTrack === MAIN_TRACK || isPlanTrack(routeTrack) || !isSessionReady || activeTrack) return
    if (!isOwner || privateTracks.isSuccess || privateTracks.isError) goTo({ track: MAIN_TRACK, day: null }, { replace: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routeTrack, isSessionReady, isOwner, activeTrack, privateTracks.isSuccess, privateTracks.isError])

  function handleToggle(taskId: string, isDone: boolean) {
    if (!isOwner) {
      setIsAccountOpen(true)
      return
    }
    const task = TASK_BY_ID.get(taskId)
    if (isDone && task && isTaskLocked(task, passedItems)) {
      setToast(task.isWeekTest ? tr('Pass the week test first') : tr('Pass the day test first'))
      goToTest(taskId)
      return
    }
    toggle.mutate({ taskId, isDone }, { onError: (err) => setToast(tr('Save failed: {0}', err.message)) })
  }

  // Opens the study day of a task at its test: the lesson's own test (#test-<lesson id>) or the week test (#test).
  function goToTest(taskId: string) {
    const day = getPlanDayOfTask(taskId) ?? getStudyDayOfTask(taskId)
    const task = TASK_BY_ID.get(taskId)
    const lessonId = task && !task.isWeekTest ? task.lessonId : undefined
    if (day) goTo({ tab: 'today', track: day.track, day: day.number }, { hash: lessonId ? `test-${lessonId}` : 'test' })
  }

  function handleTestPassed(lessonId: string, itemId: string) {
    markPassed.mutate(
      { lessonId, itemId },
      {
        onError: (err) => setToast(tr('Could not save: {0}', err.message)),
        onSuccess: () => {
          if (lessonId === WEEK_TEST_LESSON) {
            setToast(tr('Week test passed. You can tick it now'))
            return
          }
          if (isModuleTestId(lessonId)) {
            setToast(tr('Module test passed'))
            return
          }
          const next = new Set(passedItems).add(`${lessonId}:${itemId}`)
          const mock = lessonId.startsWith('mock-') ? getDayMockTest(lessonId.slice(5)) : null
          if (mock) {
            setToast(isMockPassed(mock, next) ? tr('Test passed. You can tick it now') : tr('Part passed'))
            return
          }
          setToast(isLessonTestPassed(lessonId, next) ? tr('Test passed. You can tick the lesson now') : tr('Part passed'))
        },
      }
    )
  }

  function handleToggleReview(task: RoadmapTask, isScheduled: boolean) {
    const onError = (err: Error) => setToast(tr('Could not update reviews: {0}', err.message))
    if (isScheduled) {
      unscheduleReviews.mutate(task.id, { onError })
      return
    }
    scheduleReviews.mutate(
      { taskId: task.id, taskTitle: task.title, fromDay: today },
      { onError, onSuccess: () => setToast(tr('Review booked in 3, 7 and 30 days')) }
    )
  }

  function handleCompleteReview(review: RoadmapReview, isStillHard: boolean) {
    completeReview.mutate(
      { review, isStillHard, today },
      {
        onError: (err) => setToast(tr('Could not save: {0}', err.message)),
        onSuccess: () => setToast(isStillHard ? tr('Booked again in 3 days') : tr('Nice — review done')),
      }
    )
  }

  function handleFocusStart(minutes: number | null, taskId: string | null) {
    if (!isOwner) {
      setIsFocusOpen(false)
      setIsAccountOpen(true)
      return
    }
    focus.start(minutes, taskId)
  }

  function handleFocusStop() {
    const finished = focus.stop()
    if (!finished) {
      setToast(tr('Under a minute — not saved'))
      return
    }
    addSession.mutate(
      { day: format(parseISO(finished.startedAt), 'yyyy-MM-dd'), ...finished },
      {
        onSuccess: () => {
          setToast(`Saved ${finished.minutes} min of focus`)
          setIsFocusOpen(false)
        },
        onError: (err) => setToast(tr('Could not save session: {0}', err.message)),
      }
    )
  }

  // The tab that is already open goes back to its start: the current day, the list of courses.
  function changeTab(next: RoadmapTab) {
    if (next === tab && !lesson) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      if (next === 'courses') goTo({ course: null })
      return
    }
    goTo({ tab: next, course: null })
  }

  // Ctrl+K / ⌘K opens search from anywhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setIsSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // A section in the URL: /roadmap/learn/<id>#<section>, /roadmap/day/<n>#test or #test-<lesson id>.
  const hash = decodeURIComponent(location.hash.slice(1))
  const isTodayView = tab === 'today' && !lesson
  useEffect(() => {
    if (!hash) return
    if (lesson) {
      setPendingAnchor(hash)
      return
    }
    if (!isTodayView || (hash !== 'test' && hash !== 'module-test' && !hash.startsWith('test-'))) return
    const id = hash === 'test' ? 'day-test' : hash
    const timer = setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 450)
    return () => clearTimeout(timer)
  }, [location.key, hash, lesson, isTodayView])

  useEffect(() => {
    if (!pendingAnchor || !lesson) return
    const first = setTimeout(() => scrollToAnchor(pendingAnchor), 60)
    // Diagrams and editors get their height later; a second try lands exactly.
    const second = setTimeout(() => {
      scrollToAnchor(pendingAnchor)
      setPendingAnchor(null)
    }, 900)
    return () => {
      clearTimeout(first)
      clearTimeout(second)
    }
  }, [pendingAnchor, lesson])

  // With `query`, the lesson opens its find bar on the first match (inside or after `anchor`).
  function openLessonById(id: string, anchor?: string, query?: string) {
    const hasQuery = query !== undefined && query.trim().length >= 2
    // From lesson to lesson the history entry is replaced, so Back still leaves the lessons.
    navigate(`/roadmap/learn/${id}${anchor && !hasQuery ? `#${encodeURIComponent(anchor)}` : ''}`, { state: { isFromApp: true }, replace: Boolean(lesson) && isFromApp })
    if (hasQuery) setLessonFind({ id: Date.now(), lessonId: id, query: query.trim(), anchor })
  }

  function handleSearchSelect(entry: SearchEntry, query: string) {
    const { action } = entry
    if (!action) return
    // A test is closed until it is opened, so there is no text to look for yet.
    if (action.type === 'lesson') openLessonById(action.lessonId, action.anchor, entry.kind === 'test' ? undefined : query)
    else {
      if (action.type === 'date') openDayOfDate(action.date)
      else studyCourse(action.track, action.day)
      if (query.length >= 2) setDayFind({ id: Date.now(), query })
    }
  }

  // A plan task, problem or note opened from search: scroll to where the words appear on Today.
  useEffect(() => {
    if (!dayFind || tab !== 'today' || lesson) return
    return flashFirstMatch(() => document.querySelector('main'), dayFind.query)
  }, [dayFind, tab, lesson])

  function openLesson(task: RoadmapTask) {
    if (!task.lessonId) return
    navigate(`/roadmap/learn/${task.lessonId}`, { state: { taskId: task.id, isFromApp: true } })
  }

  function closeLesson() {
    if (isFromApp) navigate(-1)
    else navigate(viewPath)
  }

  const challengeGate = useChallengeGate({
    lessonId: lesson?.id,
    passed: passedItems,
    savedCode,
    isSettled: isSessionReady && (isAnswersReady || isAnswersFailed),
    hasTarget: Boolean(lesson) && (hash !== '' || pendingAnchor !== null || lessonFind?.lessonId === lesson?.id),
    onSave: canSaveAnswers ? handleSaveCode : undefined,
  })
  const stepsView = useLessonSteps({
    lesson,
    savedCode,
    isRead: Boolean(lesson) && (savedCode.has(lessonReadKey(lesson?.id ?? '')) || isLessonTestPassed(lesson?.id ?? '', passedItems)),
    target: lesson && (hash || pendingAnchor || lessonFind?.lessonId === lesson.id) ? `${lesson.id}#${hash || pendingAnchor}#${lessonFind?.id}` : null,
    onSave: canSaveAnswers ? handleSaveCode : undefined,
  })
  const isLessonClosed = challengeGate.status === 'locked' || challengeGate.status === 'loading'

  function handleSaveCode(key: string, code: string) {
    saveCode.mutate({ key, code }, { onError: (err) => setToast(tr('Could not save code: {0}', err.message)) })
  }

  // A day of a course on Study; null = its current day.
  function studyCourse(track: string, day: number | null) {
    const days = courses.find((c) => c.id === track)?.days ?? getTrackDays(track)
    scrollToTopNext()
    if (selectedDay.track === track && tab === 'today' && !lesson && (day ?? currentDay.number) === selectedDay.number) window.scrollTo({ top: 0 })
    goTo({ tab: 'today', track, day: day === getCurrentDay(doneIds, days).number ? null : day })
  }

  // The quiz over a whole module, on the module's last day.
  const openModuleTest = (track: string, day: number) => goTo({ tab: 'today', track, day }, { hash: 'module-test' })

  // A day of the whole plan (Topics, Progress, notes) opens as the course day it became.
  const openPlanDay = (day: StudyDay) => {
    const target = isPlanTrack(day.track) ? day : getPlanDay(day)
    studyCourse(target.track, target.number)
  }

  // Something saved under a calendar date of the plan (a note, a search result).
  const openDayOfDate = (date: string) => openPlanDay(getStudyDayByDate(date))

  // The course a lesson belongs to (it can be opened from a day of another course).
  const lessonTrack = (lessonTask && (getPlanDayOfTask(lessonTask.id) ?? getStudyDayOfTask(lessonTask.id))?.track) ?? selectedDay.track

  const renderSidePanel = (tools: SideTool[]) => (
    <SidePanel
      tools={tools}
      day={selectedDay}
      hasNotes={isPlanTrack(selectedDay.track)}
      isSignedIn={isSignedIn}
      notes={notesQuery.data ?? []}
      isNotesReady={notesQuery.isSuccess}
      resources={resourcesQuery.data ?? []}
      savedCode={savedCodeQuery.data ?? new Map<string, string>()}
      isCodeReady={savedCodeQuery.isSuccess}
      onSaveCode={handleSaveCode}
      onRequestSignIn={() => setIsAccountOpen(true)}
    />
  )

  const avatarUrl = session?.user.user_metadata.avatar_url as string | undefined
  const showSidePanel = isDesktop && Boolean(lesson)

  return (
    <ReviewDeckProvider
      key={userId ?? 'guest'}
      today={today}
      isReady={isAnswersReady}
      saved={savedCode}
      onSave={canSaveAnswers ? handleSaveCode : () => undefined}
    >
    <MotionConfig reducedMotion="user">
    <SelectionTranslator />
    <div className="min-h-[100dvh] bg-background">
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE_OUT }}
        className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-xl pt-[env(safe-area-inset-top)]">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3 lg:max-w-[1440px] lg:px-8">
          <Link
            to="/"
            className="flex items-center gap-2.5 min-w-0 -ml-2 rounded-full py-1 pl-1 pr-3 hover:bg-foreground/[0.06] transition-colors"
            aria-label={tr('Back to portfolio')}
          >
            <span className="h-8 w-8 shrink-0 rounded-full bg-foreground text-background text-[10px] font-bold flex items-center justify-center">
              HV
            </span>
            <span className="font-display text-sm font-bold uppercase tracking-tight truncate sm:text-base">{tr('Road to Big Tech')}</span>
          </Link>
          <div className="flex shrink-0 items-center gap-2">
          <LangToggle />
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            aria-label={tr('Search')}
            title={tr('Search (Ctrl+K)')}
            className="flex h-9 items-center gap-2 rounded-full border border-border px-2.5 text-sm text-muted-foreground hover:border-foreground/50 hover:bg-foreground/[0.06] hover:text-foreground transition-colors lg:w-56 lg:px-3"
          >
            <Search className="h-4 w-4 shrink-0" />
            <span className="hidden flex-1 text-left lg:inline">{tr('Search…')}</span>
            <kbd className="hidden rounded border border-border px-1.5 font-sans text-[10px] lg:inline">Ctrl K</kbd>
          </button>
          <motion.button
            type="button"
            layout
            whileTap={{ scale: 0.94 }}
            onClick={() => setIsFocusOpen(true)}
            aria-label={tr('Focus timer')}
            className={cn(
              'flex h-9 items-center gap-1.5 rounded-full border px-3 text-sm font-semibold transition-colors',
              focus.timer
                ? focus.isTargetReached
                  ? 'border-emerald-500 bg-emerald-500 text-white'
                  : 'border-foreground bg-foreground text-background'
                : 'border-border text-muted-foreground hover:text-foreground hover:border-foreground/50 hover:bg-foreground/[0.06]'
            )}
          >
            <Timer className="h-4 w-4" />
            {focus.timer && (
              <span className="font-mono tabular-nums">
                {formatClock(
                  focus.targetSeconds !== null && !focus.isTargetReached ? focus.targetSeconds - focus.elapsedSeconds : focus.elapsedSeconds
                )}
              </span>
            )}
          </motion.button>
          <button
            type="button"
            onClick={() => setIsAccountOpen(true)}
            aria-label={session ? tr('Account') : tr('Sign in')}
            className="shrink-0 h-9 w-9 rounded-full overflow-hidden border border-border flex items-center justify-center hover:border-foreground/50 hover:bg-foreground/[0.06] transition-colors"
          >
            {avatarUrl ? (
              <img src={avatarUrl} alt="" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
            ) : (
              <UserRound className="h-4 w-4 text-muted-foreground" />
            )}
          </button>
          </div>
        </div>
      </motion.header>

      <div
        className={cn(
          'mx-auto',
          isDesktop
            ? cn('grid max-w-[1440px] gap-10 px-8 pt-6 pb-16', showSidePanel ? 'grid-cols-[220px_minmax(0,7fr)_minmax(300px,3fr)]' : 'grid-cols-[220px_minmax(0,1fr)]')
            : 'max-w-3xl px-4 pt-4 pb-[calc(env(safe-area-inset-bottom)+6rem)]'
        )}
      >
        {isDesktop && (
          <aside className="sticky top-24 self-start">
            <DesktopSidebar
              tab={tab}
              courses={courses}
              onSelectCourse={(id) => studyCourse(id, null)}
              activeCourse={lesson ? lessonTrack : selectedDay.track}
              doneIds={doneIds}
              onChangeTab={changeTab}
            />
          </aside>
        )}
        <main className="min-w-0">
          {/* A new presence per screen: what is on it appears at once, with no entrance or exit animation. */}
          <AnimatePresence key={lesson ? lesson.id : tab} initial={false}>
            {isLessonLoading ? (
              <motion.div key="lesson-loading" className="h-64 rounded-2xl bg-foreground/[0.04] animate-pulse" />
            ) : lesson ? (
              <motion.div key={`lesson-${lesson.id}`}>
                <LessonView
                  findRequest={lessonFind}
                  onFindMiss={(request) => request.anchor && setPendingAnchor(request.anchor)}
                  lesson={lesson}
                  canSave={canSaveAnswers}
                  passed={passedItems}
                  savedCode={savedCode}
                  isTaskDone={lessonTaskId ? doneIds.has(lessonTaskId) : null}
                  isTestPending={isOwner && Boolean(LESSON_TESTS[lesson.id]) && !isLessonTestPassed(lesson.id, passedItems)}
                  onTestPassed={(itemId) => handleTestPassed(lesson.id, itemId)}
                  onBack={closeLesson}
                  onToggleDone={(isDone) => {
                    if (lessonTaskId) handleToggle(lessonTaskId, isDone)
                  }}
                  onSaveCode={handleSaveCode}
                  isDesktop={isDesktop}
                  isTestPassed={isLessonTestPassed(lesson.id, passedItems)}
                  onOpenLesson={(id) => openLessonById(id)}
                  onReadToEnd={() => {
                    const key = lessonReadKey(lesson.id)
                    if (canSaveAnswers && !savedCode.has(key)) handleSaveCode(key, today)
                  }}
                  gate={challengeGate}
                  stepsView={stepsView}
                  onPassed={(itemId) => {
                    markPassed.mutate({ lessonId: lesson.id, itemId })
                    setToast(itemId === TICKET_ITEM ? tr('Ticket closed') : tr('Exercise passed'))
                  }}
                />
              </motion.div>
            ) : (
              <motion.div key={tab}>
        {tab === 'today' && isTrackLoading && <div className="h-64 rounded-2xl bg-foreground/[0.04] animate-pulse" />}
        {tab === 'today' && !isTrackLoading && (
          <TodayView
            day={selectedDay}
            currentDay={currentDay}
            courses={courses}
            focusTestId={hash.startsWith('test-') ? hash.slice(5) : null}
            onOpenModuleTest={(day) => openModuleTest(selectedDay.track, day)}
            onSelectTrack={(id: string) => studyCourse(id, null)}
            today={today}
            doneIds={doneIds}
            isOwner={isOwner}
            isSignedIn={isSignedIn}
            notes={notesQuery.data ?? []}
            isNotesReady={notesQuery.isSuccess}
            resources={resourcesQuery.data ?? []}
            onSelectDay={(n) => goTo({ track: selectedDay.track, day: n === currentDay.number ? null : n })}
            onToggle={handleToggle}
            onRequestSignIn={() => setIsAccountOpen(true)}
            reviews={reviewsQuery.data ?? []}
            isReviewBusy={completeReview.isPending}
            onToggleReview={handleToggleReview}
            onCompleteReview={handleCompleteReview}
            isResting={isResting}
            studyTimeDays={studyTime.days}
            streak={streak}
            pathExtra={selectedDay.track === 'dsa' ? `${solved}/${NEETCODE_150_TOTAL} NeetCode` : undefined}
            tools={studyTools}
            onOpenTool={setOpenTool}
            onOpenLesson={openLesson}
            isDesktop={isDesktop}
            canSaveAnswers={canSaveAnswers}
            isAnswersReady={isAnswersReady}
            isAnswersFailed={isAnswersFailed}
            onRetryAnswers={retryAnswers}
            passed={passedItems}
            savedCode={savedCode}
            onSaveCode={handleSaveCode}
            onTestPassed={handleTestPassed}
          />
        )}
        {tab === 'courses' && (
          <CoursesView
            courses={courses}
            isLoading={isOwner && privateTracks.isLoading}
            openId={routeCourse}
            activeId={selectedDay.track}
            selectedDay={selectedDay.number}
            mode={courseMode}
            doneIds={doneIds}
            onOpen={(id) => {
              scrollToTopNext()
              goTo({ course: id, courseMode: id && JOURNEY_COURSES.has(id) ? 'topics' : 'map' })
            }}
            onOpenWeak={(id) => {
              scrollToTopNext()
              goTo({ course: id, courseMode: 'weak' })
            }}
            passed={passedItems}
            onOpenTest={openModuleTest}
            savedCode={savedCode}
            isAnswersReady={isAnswersReady}
            onOpenLesson={(id, anchor) => openLessonById(id, anchor)}
            onChangeMode={(mode) => goTo({ courseMode: mode })}
            onStudy={studyCourse}
            topics={(courseId) => (
              <PlanView
                courseId={courseId ?? undefined}
                doneIds={doneIds}
                today={today}
                onToggle={handleToggle}
                onOpenDay={openPlanDay}
                currentDay={mainCurrentDay}
                sessions={sessions}
                passed={passedItems}
                savedCode={savedCode}
                onOpenLesson={(id, anchor) => openLessonById(id, anchor)}
                mode="topics"
              />
            )}
            schedule={
              <PlanView
                doneIds={doneIds}
                today={today}
                onToggle={handleToggle}
                onOpenDay={openPlanDay}
                currentDay={mainCurrentDay}
                sessions={sessions}
                passed={passedItems}
                savedCode={savedCode}
                onOpenLesson={(id, anchor) => openLessonById(id, anchor)}
                mode="schedule"
              />
            }
          />
        )}
        {tab === 'notes' && (
          <NotesView
            isSignedIn={isSignedIn}
            isLoading={notesQuery.isLoading || resourcesQuery.isLoading}
            notes={notesQuery.data ?? []}
            resources={resourcesQuery.data ?? []}
            onOpenDay={openDayOfDate}
            onRequestSignIn={() => setIsAccountOpen(true)}
          />
        )}
              </motion.div>
            )}
          </AnimatePresence>
        </main>
        {showSidePanel && (
          <aside className="sticky top-24 self-start max-h-[calc(100dvh-7rem)] overflow-y-auto overflow-x-hidden pb-8 no-scrollbar">
            {lesson && !isLessonClosed && (stepsView.active ? <LessonStepsPanel steps={stepsView.active} /> : <LessonOutlinePanel lesson={lesson} passed={passedItems} isTestPassed={isLessonTestPassed(lesson.id, passedItems)} />)}
            {renderSidePanel(CODE_COURSES.has(lessonTrack) ? ['notes', 'resources', 'scratchpad'] : ['notes', 'resources'])}
          </aside>
        )}
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast}
            role="status"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={SPRING}
            className="fixed inset-x-4 bottom-[calc(env(safe-area-inset-bottom)+5rem)] lg:bottom-6 z-50 mx-auto max-w-sm rounded-2xl bg-foreground px-4 py-3 text-center text-sm text-background shadow-lg"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <Sheet isOpen={openTool !== null && isDesktop && tab === 'today' && !lesson} title={openTool ? tr(TOOL_TITLE[openTool]) : ''} subtitle={tr('Day {0}', selectedDay.number)} placement="side" onClose={closeTool}>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pb-8 pt-1">{openTool && renderSidePanel([openTool])}</div>
      </Sheet>
      {!isDesktop && <BottomTabBar active={tab} onChange={changeTab} />}
      <SearchDialog
        isOpen={isSearchOpen}
        courses={courses}
        activeCourse={selectedDay.track}
        notes={notesQuery.data ?? []}
        initialQuery={searchFor}
        onClose={() => {
          setIsSearchOpen(false)
          // The word was looked up; the next search starts empty.
          if (searchFor) navigate(location.pathname + location.hash, { replace: true, state: null })
        }}
        onSelect={handleSearchSelect}
      />
      <FocusSheet
        isOpen={isFocusOpen}
        isRunning={focus.timer !== null}
        elapsedSeconds={focus.elapsedSeconds}
        targetSeconds={focus.targetSeconds}
        isTargetReached={focus.isTargetReached}
        runningTaskTitle={runningTask?.title ?? null}
        tasks={currentDay.tasks}
        todayMinutes={minutesByDay.get(today) ?? 0}
        isSaving={addSession.isPending}
        onStart={handleFocusStart}
        onStop={handleFocusStop}
        onDiscard={() => {
          focus.cancel()
          setToast(tr('Session discarded'))
        }}
        onClose={() => setIsFocusOpen(false)}
      />
      <AccountSheet
        isOpen={isAccountOpen}
        session={session}
        isOwner={isOwner}
        onClose={() => setIsAccountOpen(false)}
        onSignIn={signInWithGoogle}
        onSignOut={signOut}
      />
    </div>
    </MotionConfig>
    </ReviewDeckProvider>
  )
}
